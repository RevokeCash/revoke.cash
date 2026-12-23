import type { AddressData } from '@revoke.cash/core/allowances';
import type { DocumentedChainId } from '@revoke.cash/core/chains';
import { isNullish } from '@revoke.cash/core/utils';
import { withTimeout } from '@revoke.cash/core/utils/promises';
import { SECOND } from '@revoke.cash/core/utils/time';
import type { Address } from 'viem';
import { getAddressDataFromApprovalEvents } from './allowances-read';
import {
  failFastIfAddressHasTooMuchActivity,
  failFastIfAddressIsSmartContract,
  failFastIfAddressIsTokenContract,
  getIndexerEventsState,
} from './cache-state';
import { indexApprovalEvents } from './events';

// Addresses without Premium are not scanned by the scheduled indexer, so a single request has to bring them up to
// date. If that takes longer than the time limit, the address has too much activity to load it without Premium.
export const getAddressDataOnDemand = async (
  address: Address,
  chainId: DocumentedChainId,
  timeLimit: number,
): Promise<AddressData> => {
  const eventsState = await getIndexerEventsState(address, chainId);
  failFastIfAddressHasTooMuchActivity(eventsState, chainId);
  failFastIfAddressIsTokenContract(eventsState, chainId);
  failFastIfAddressIsSmartContract(eventsState, chainId);

  const timeLimitInSeconds = timeLimit / SECOND;
  const timeLimitMessage = `Address has too much activity: its approvals could not be loaded within ${timeLimitInSeconds} seconds`;

  return withTimeout(indexAndGetAddressData(address, chainId), timeLimit, timeLimitMessage);
};

const indexAndGetAddressData = async (address: Address, chainId: DocumentedChainId): Promise<AddressData> => {
  const approvalsToBlock = await indexApprovalEvents(address, chainId);

  if (isNullish(approvalsToBlock)) {
    return { state: { checkedAt: new Date().toISOString(), computedToBlock: null }, allowances: [], events: [] };
  }

  return getAddressDataFromApprovalEvents(address, chainId, approvalsToBlock);
};
