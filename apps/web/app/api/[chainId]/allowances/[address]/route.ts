import type { AddressData } from '@revoke.cash/core/allowances';
import { type DocumentedChainId, getChainName } from '@revoke.cash/core/chains';
import { recomputeAllowances, recordAllowanceFailure } from '@revoke.cash/core/indexer/allowances';
import { getAddressDataFromApprovalEvents, getCachedAddressData } from '@revoke.cash/core/indexer/allowances-read';
import {
  failFastIfAddressHasTooMuchActivity,
  failFastIfAddressIsSmartContract,
  failFastIfAddressIsTokenContract,
  failFastIfAllowanceStateIsTooFarBehind,
  failFastIfEventsStateIsBehind,
  getIndexerEventsState,
  getIndexerReadStates,
} from '@revoke.cash/core/indexer/cache-state';
import { indexApprovalEvents, indexEvents, recordEventsFailure } from '@revoke.cash/core/indexer/events';
import { hasActivePremiumEntitlement } from '@revoke.cash/core/premium/entitlements';
import { addressSchema, supportedChainIdSchema } from '@revoke.cash/core/schemas';
import { isNullish } from '@revoke.cash/core/utils';
import { ApiError, ExportableError, parseErrorMessage } from '@revoke.cash/core/utils/errors';
import { withTimeout } from '@revoke.cash/core/utils/promises';
import { SECOND } from '@revoke.cash/core/utils/time';
import { authorizeRequest, RateLimiters, requirePremiumEntitlement, requireRateLimit } from 'lib/api/auth';
import { handleApiRouteError } from 'lib/api/errors';
import { parseRequest } from 'lib/api/validation';
import { dtoJsonResponse } from 'lib/dto';
import type { NextRequest } from 'next/server';
import type { Address } from 'viem';
import { z } from 'zod';

interface Props {
  params: Promise<{ chainId: string; address: string }>;
}

const schemas = {
  params: z.object({ chainId: supportedChainIdSchema, address: addressSchema }),
  query: z.object({ mode: z.literal('on-demand').optional() }),
  body: z.undefined(),
};

export const maxDuration = 60;

// An on-demand load must end before Vercel stops the function, because only then the response has our own error
const ON_DEMAND_TIME_LIMIT = 55 * SECOND;

// Gets indexed address data for premium users.
export async function GET(req: NextRequest, props: Props) {
  try {
    const { params } = await parseAndAuthorizeRequest(req, props);
    await requirePremiumEntitlement(params.address, 'Premium is required to access indexed allowance data');
    const result = await getCachedAddressData(params.address, params.chainId);
    return dtoJsonResponse(result);
  } catch (error) {
    return handleApiRouteError(error, { errorMessage: 'Error fetching cached address data' });
  }
}

// Refreshes address data. The scheduled indexer keeps premium addresses up to date, so their refresh is small. Other
// addresses (and callers explicitly requesting `mode=on-demand`) are indexed on demand by this request.
export async function POST(req: NextRequest, props: Props) {
  try {
    const { params, query } = await parseAndAuthorizeRequest(req, props);
    const useOnDemand = query.mode === 'on-demand' || !(await hasActivePremiumEntitlement(params.address));
    await requireRateLimit(req, useOnDemand ? RateLimiters.ALLOWANCES_ON_DEMAND : RateLimiters.ALLOWANCES_REFRESH);

    const refreshAddressData = useOnDemand ? refreshAddressDataOnDemand : refreshIndexedAddressData;
    const result = await refreshAddressData(params.address, params.chainId);
    return dtoJsonResponse(result);
  } catch (error) {
    return handleApiRouteError(error, { errorMessage: 'Error refreshing cached address data' });
  }
}

const refreshIndexedAddressData = async (address: Address, chainId: DocumentedChainId): Promise<AddressData> => {
  const { eventsState, allowanceState } = await getIndexerReadStates(address, chainId);
  failFastIfAddressHasTooMuchActivity(eventsState, chainId);
  failFastIfAddressHasTooMuchActivity(allowanceState, chainId);
  failFastIfAddressIsTokenContract(eventsState, chainId);
  failFastIfAddressIsSmartContract(eventsState, chainId);
  failFastIfEventsStateIsBehind(eventsState);
  failFastIfAllowanceStateIsTooFarBehind(eventsState, allowanceState);

  await indexEvents(address, chainId).catch(async (error) => {
    await recordEventsFailure(address, chainId, error);
    throw toRefreshError(error, chainId);
  });

  await recomputeAllowances(address, chainId).catch(async (error) => {
    await recordAllowanceFailure(address, chainId, error);
    throw toRefreshError(error, chainId);
  });

  return getCachedAddressData(address, chainId);
};

// Addresses without Premium are not scanned by the scheduled indexer, so a single request has to bring them up to
// date. If that takes longer than the time limit, the address has too much activity to load it without Premium.
const refreshAddressDataOnDemand = async (address: Address, chainId: DocumentedChainId): Promise<AddressData> => {
  const eventsState = await getIndexerEventsState(address, chainId);
  failFastIfAddressHasTooMuchActivity(eventsState, chainId);
  failFastIfAddressIsTokenContract(eventsState, chainId);
  failFastIfAddressIsSmartContract(eventsState, chainId);

  const timeLimitInSeconds = ON_DEMAND_TIME_LIMIT / SECOND;
  const timeLimitMessage = `Address has too much activity: its approvals could not be loaded within ${timeLimitInSeconds} seconds`;

  return withTimeout(
    indexAndGetAddressDataOnDemand(address, chainId, eventsState?.lastToBlock ?? null),
    ON_DEMAND_TIME_LIMIT,
    timeLimitMessage,
  ).catch((error) => {
    if (!(error instanceof ExportableError)) {
      console.error(
        `Error refreshing ${getChainName(chainId)} data on demand (${address}):`,
        parseErrorMessage(error),
        error,
      );
    }
    throw toRefreshError(error, chainId);
  });
};

const indexAndGetAddressDataOnDemand = async (
  address: Address,
  chainId: DocumentedChainId,
  eventsCursor: number | null,
): Promise<AddressData> => {
  const approvalsToBlock = await indexApprovalEvents(address, chainId, eventsCursor);

  if (isNullish(approvalsToBlock)) {
    return { state: { checkedAt: new Date().toISOString(), computedToBlock: null }, allowances: [], events: [] };
  }

  return getAddressDataFromApprovalEvents(address, chainId, approvalsToBlock);
};

// The real scan error is included so the dashboard can classify it and show it in the error tooltip
const toRefreshError = (error: unknown, chainId: DocumentedChainId): Error => {
  if (error instanceof ExportableError) return error;
  return new ApiError(503, `Could not refresh ${getChainName(chainId)} data: ${parseErrorMessage(error)}`);
};

const parseAndAuthorizeRequest = async (req: NextRequest, props: Props) => {
  await authorizeRequest(req, {
    auth: 'api-session',
    rateLimiter: RateLimiters.PREMIUM_READ,
  });

  return parseRequest(req, props, schemas);
};
