import 'server-only';
import { getTransactionFees } from '@revoke.cash/core/auto-revoke/execution/fees';
import { createViemPublicClientForChain, isTestnetChain } from '@revoke.cash/core/chains';
import { DUMMY_ADDRESS } from '@revoke.cash/core/constants';
import { getDb } from '@revoke.cash/core/db/client';
import { indexerAllowances } from '@revoke.cash/core/db/schema/indexer';
import { labelsSpenders } from '@revoke.cash/core/db/schema/labels';
import { ALL_CHAINS_CHAIN_ID } from '@revoke.cash/core/labels/merge';
import { getNativeTokenPriceUsd } from '@revoke.cash/core/prices';
import { deduplicateArray } from '@revoke.cash/core/utils';
import { formatFiatBalance, formatFixedPointBigInt } from '@revoke.cash/core/utils/formatting';
import { withTimeout } from '@revoke.cash/core/utils/promises';
import { MINUTE, SECOND } from '@revoke.cash/core/utils/time';
import { and, count, desc, eq, inArray, isNotNull, sql } from 'drizzle-orm';
import { type Address, encodeFunctionData, erc20Abi, getAddress } from 'viem';

export interface EstimatedRevokeCost {
  usdFormatted: string;
  nativeFormatted: string;
}

export interface ChainTopSpender {
  address: Address;
  name: string;
}

// Typical ERC-20 approve(spender, 0) gas usage (21k base + calldata + SSTORE zeroing)
const ESTIMATED_REVOKE_GAS = 50_000n;
const NATIVE_TOKEN_DECIMALS = 18;
const RPC_TIMEOUT_MS = 3 * SECOND;
const STATS_CACHE_TTL_MS = 15 * MINUTE;
const MAX_TOP_SPENDERS = 6;

const SAMPLE_REVOKE_CALLDATA = encodeFunctionData({
  abi: erc20Abi,
  functionName: 'approve',
  args: [DUMMY_ADDRESS, 0n],
});

const createChainCache = <T>(ttlMs: number, fetcher: (chainId: number) => Promise<T>, fallback: T) => {
  const entries = new Map<number, { value: T; expiresAt: number }>();

  return async (chainId: number): Promise<T> => {
    if (isTestnetChain(chainId)) return fallback;

    const now = Date.now();
    const cached = entries.get(chainId);
    if (cached && cached.expiresAt > now) return cached.value;

    const value = await fetcher(chainId).catch(() => fallback);
    entries.set(chainId, { value, expiresAt: now + ttlMs });
    return value;
  };
};

export const getEstimatedRevokeCost = createChainCache(STATS_CACHE_TTL_MS, fetchEstimatedRevokeCost, null);

export const getTopSpendersForChain = createChainCache(STATS_CACHE_TTL_MS, fetchTopSpendersForChain, []);

async function fetchEstimatedRevokeCost(chainId: number): Promise<EstimatedRevokeCost | null> {
  const feePromise = withTimeout(
    getTransactionFees({
      chainId,
      isUrgent: false,
      replacementCount: 0,
      transaction: { to: DUMMY_ADDRESS, data: SAMPLE_REVOKE_CALLDATA },
    }).catch(async () => {
      const gasPrice = await createViemPublicClientForChain(chainId).getGasPrice();
      return { expectedFeePerGas: gasPrice, l1DataFeeWei: 0n };
    }),
    RPC_TIMEOUT_MS,
    'RPC timeout',
  );

  const [fees, nativePriceUsd] = await Promise.all([
    feePromise.catch(() => null),
    getNativeTokenPriceUsd(chainId).catch(() => null),
  ]);

  if (!fees || !nativePriceUsd) return null;

  const totalWei = fees.expectedFeePerGas * ESTIMATED_REVOKE_GAS + fees.l1DataFeeWei;
  const usdFormatted = formatFiatBalance(totalWei, nativePriceUsd, NATIVE_TOKEN_DECIMALS);
  if (!usdFormatted) return null;

  return {
    usdFormatted,
    nativeFormatted: formatFixedPointBigInt(totalWei, NATIVE_TOKEN_DECIMALS, 0, 6),
  };
}

async function fetchTopSpendersForChain(chainId: number): Promise<ChainTopSpender[]> {
  const db = getDb();

  const rows = await db
    .select({
      address: indexerAllowances.spenderAddress,
      chainName: sql<
        string | null
      >`MAX(CASE WHEN ${labelsSpenders.chainId} = ${chainId} THEN ${labelsSpenders.name} END)`,
      allChainsName: sql<
        string | null
      >`MAX(CASE WHEN ${labelsSpenders.chainId} = ${ALL_CHAINS_CHAIN_ID} THEN ${labelsSpenders.name} END)`,
      hasUnsafeRisk: sql<boolean>`BOOL_OR(EXISTS (
        SELECT 1 FROM jsonb_array_elements(${labelsSpenders.riskFactors}) AS rf
        WHERE rf->>'type' IN ('blocklist', 'exploit', 'unsafe')
      ))`,
    })
    .from(indexerAllowances)
    .innerJoin(
      labelsSpenders,
      and(
        eq(labelsSpenders.address, indexerAllowances.spenderAddress),
        inArray(labelsSpenders.chainId, [chainId, ALL_CHAINS_CHAIN_ID]),
        isNotNull(labelsSpenders.name),
      ),
    )
    .where(eq(indexerAllowances.chainId, chainId))
    .groupBy(indexerAllowances.spenderAddress)
    .orderBy(desc(count()))
    .limit(24);

  const safeSpenders = rows
    .filter((row) => !row.hasUnsafeRisk)
    .map((row) => ({
      address: getAddress(row.address),
      name: (row.chainName ?? row.allChainsName)?.trim() ?? '',
    }))
    .filter((spender) => Boolean(spender.name));

  return deduplicateArray(safeSpenders, (spender) => spender.name.toLowerCase()).slice(0, MAX_TOP_SPENDERS);
}
