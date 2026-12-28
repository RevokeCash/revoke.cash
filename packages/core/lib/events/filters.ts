import {
  ERC721_APPROVAL_FOR_ALL_TOPIC,
  ERC721_APPROVAL_TOPIC,
  ERC721_TRANSFER_TOPIC,
  type Filter,
  PERMIT2_APPROVAL_TOPIC,
  PERMIT2_LOCKDOWN_TOPIC,
  PERMIT2_PERMIT_TOPIC,
} from '@revoke.cash/core/events';
import { addressToTopic } from '@revoke.cash/core/events/utils';
import type { Address } from 'viem';

export interface TokenEventFilterOptions {
  includeTransferFromEvents?: boolean;
}

const APPROVAL_EVENT_TOPICS = [
  ERC721_APPROVAL_TOPIC,
  ERC721_APPROVAL_FOR_ALL_TOPIC,
  PERMIT2_APPROVAL_TOPIC,
  PERMIT2_PERMIT_TOPIC,
  PERMIT2_LOCKDOWN_TOPIC,
];

export const buildTokenEventsFilter = (
  address: Address,
  fromBlock: number,
  toBlock: number,
  options: TokenEventFilterOptions = {},
): Filter => {
  const { includeTransferFromEvents = true } = options;

  const eventTopics = includeTransferFromEvents
    ? [ERC721_TRANSFER_TOPIC, ...APPROVAL_EVENT_TOPICS]
    : APPROVAL_EVENT_TOPICS;

  return { topics: [eventTopics, addressToTopic(address)], fromBlock, toBlock };
};
