import {
  type AddressData,
  AllowanceType,
  getAllowancesFromEvents,
  type TokenAllowanceData,
} from '@revoke.cash/core/allowances';
import { getHistoryEventSpenderAddress } from '@revoke.cash/core/allowances/history';
import { createViemPublicClientForChain, type DocumentedChainId } from '@revoke.cash/core/chains';
import { getDb } from '@revoke.cash/core/db/client';
import { indexerEvents, indexerTransferDetails } from '@revoke.cash/core/db/schema/indexer';
import {
  type ApprovalTokenEvent,
  type EnrichedTokenEvent,
  ERC721_TRANSFER_TOPIC,
  isApprovalTokenEvent,
  isTransferTokenEvent,
  parseLog,
  type TokenEvent,
  type TransferTokenEvent,
} from '@revoke.cash/core/events';
import { buildTokenEventsFilter } from '@revoke.cash/core/events/filters';
import { processErc721ApprovalEvents, removeLoneRevokeEvents } from '@revoke.cash/core/events/processing';
import { DatabaseLogsProvider } from '@revoke.cash/core/events/providers';
import { formatDatabaseLog } from '@revoke.cash/core/events/providers/DatabaseLogsProvider';
import { addressToTopic, sortTokenEventsChronologically } from '@revoke.cash/core/events/utils';
import type { MergedSpenderMetadata, MergedTokenMetadata } from '@revoke.cash/core/labels/merge';
import { isApprovedTransfersSupportedChain } from '@revoke.cash/core/transfers/config';
import { deduplicateArray, isNullish } from '@revoke.cash/core/utils';
import { SECOND } from '@revoke.cash/core/utils/time';
import { and, eq, isNull, sql } from 'drizzle-orm';
import type { Address } from 'viem';
import { type CachedAllowanceRow, getCachedAllowances, serializeAllowanceFromRow } from './allowances';
import {
  type AllowanceState,
  type EventsState,
  failFastIfAddressHasTooMuchActivity,
  failFastIfAddressIsSmartContract,
  failFastIfAddressIsTokenContract,
  failFastIfAllowanceStateIsBehind,
  failFastIfEventsStateHasNoProgress,
  failFastIfEventsStateIsBehind,
  failFastIfIndexingIsFailing,
  getIndexerReadStates,
} from './cache-state';
import {
  getCompleteSpenderMetadata,
  type SpenderMetadataByAddress,
  serializeSpenderMetadata,
} from './spender-metadata';
import { resolveAndPersistTimestampsForBlocks } from './timestamps';
import {
  getCompleteTokenMetadata,
  isUsableTokenMetadata,
  serializeTokenMetadata,
  type TokenMetadataByAddress,
} from './token-metadata';

export const getCachedAddressData = async (address: Address, chainId: DocumentedChainId): Promise<AddressData> => {
  const { eventsState, allowanceState } = await getIndexerReadStates(address, chainId);
  assertAddressReadStates(eventsState, allowanceState, chainId);

  const computedToBlock = allowanceState?.computedToBlock ?? 0;

  const [{ rows: allowanceRows }, approvals, approvedTransfers] = await Promise.all([
    getCachedAllowances(address, chainId),
    fetchApprovalEventsFromCache(address, chainId, computedToBlock),
    fetchApprovedTransferEvents(address, chainId),
  ]);

  const parsedEvents = [...cleanApprovalEvents(approvals), ...approvedTransfers.events];
  const { allowances, events } = await enrichAllowancesAndEvents(chainId, allowanceRows, parsedEvents);

  const state = {
    checkedAt: eventsState?.lastScanAt?.toISOString() ?? null,
    computedToBlock: allowanceState?.computedToBlock ?? null,
    ...(isApprovedTransfersSupportedChain(chainId)
      ? { pendingTransferClassifications: approvedTransfers.pendingTransferClassifications }
      : {}),
  };

  return { state, allowances, events };
};

// Addresses that are only scanned on demand have no Transfer events and no stored allowances. Their allowances are
// derived from the approval events and read on-chain, like the free dashboard did in the browser.
export const getAddressDataFromApprovalEvents = async (
  address: Address,
  chainId: DocumentedChainId,
  toBlock: number,
): Promise<AddressData> => {
  const approvalEvents = cleanApprovalEvents(await fetchApprovalEventsFromCache(address, chainId, toBlock));
  // Spender data is left out, because the dashboard looks it up itself for events and allowances without it
  const { events } = await enrichAllowancesAndEvents(chainId, [], approvalEvents, { includeSpenders: false });

  const publicClient = createViemPublicClientForChain(chainId);
  const allowances = await getAllowancesFromEvents(address, events, publicClient, chainId, {
    transferEventsAvailable: false,
  });

  const state = { checkedAt: new Date().toISOString(), computedToBlock: toBlock };

  return { state, allowances, events };
};

export const loadEnrichedAddressAllowances = async (
  address: Address,
  chainId: DocumentedChainId,
): Promise<TokenAllowanceData[]> => {
  const { rows } = await getCachedAllowances(address, chainId);
  const { allowances } = await enrichAllowancesAndEvents(chainId, rows, []);
  return allowances;
};

const assertAddressReadStates = (
  eventsState: EventsState | undefined,
  allowanceState: AllowanceState | undefined,
  chainId: DocumentedChainId,
): void => {
  failFastIfAddressHasTooMuchActivity(eventsState, chainId);
  failFastIfAddressHasTooMuchActivity(allowanceState, chainId);
  failFastIfAddressIsTokenContract(eventsState, chainId);
  failFastIfAddressIsSmartContract(eventsState, chainId);

  failFastIfIndexingIsFailing(eventsState, chainId);
  failFastIfIndexingIsFailing(allowanceState, chainId);

  failFastIfEventsStateHasNoProgress(eventsState);
  failFastIfEventsStateIsBehind(eventsState);
  failFastIfAllowanceStateIsBehind(eventsState, allowanceState);
};

const enrichAllowancesAndEvents = async (
  chainId: DocumentedChainId,
  allowanceRows: CachedAllowanceRow[],
  events: TokenEvent[],
  options: { includeSpenders?: boolean } = {},
): Promise<{ allowances: TokenAllowanceData[]; events: EnrichedTokenEvent[] }> => {
  const includeSpenders = options.includeSpenders ?? true;
  const activeAllowances = allowanceRows.filter((row) => isCachedAllowanceActive(row));

  const uniqueTokens = deduplicateArray([
    ...activeAllowances.map((row) => row.tokenAddress),
    ...events.map((event) => event.token),
  ]);
  const tokenMetadataByAddress = await getCompleteTokenMetadata(chainId, uniqueTokens);

  const usableAllowances = activeAllowances.filter((row) =>
    isUsableTokenMetadata(tokenMetadataByAddress.get(row.tokenAddress)),
  );
  const usableEvents = events.filter((event) => isUsableTokenMetadata(tokenMetadataByAddress.get(event.token)));

  const uniqueSpenders = includeSpenders
    ? deduplicateArray([
        ...usableAllowances.map((row) => row.spenderAddress),
        ...usableEvents.map(getHistoryEventSpenderAddress).filter((spender) => !isNullish(spender)),
      ])
    : [];

  const [timestampedEvents, spenderMetadataByAddress] = await Promise.all([
    attachMissingEventTimestamps(chainId, usableEvents),
    includeSpenders ? getCompleteSpenderMetadata(chainId, uniqueSpenders) : new Map(),
  ]);

  const allowances = usableAllowances
    .map((row) => {
      const tokenMetadata = tokenMetadataByAddress.get(row.tokenAddress);
      if (!isUsableTokenMetadata(tokenMetadata)) return null;
      return serializeAllowanceFromRow(row, tokenMetadata, spenderMetadataByAddress.get(row.spenderAddress));
    })
    .filter((allowance) => !isNullish(allowance));

  return {
    allowances,
    events: serializeHistoryEvents(timestampedEvents, tokenMetadataByAddress, spenderMetadataByAddress),
  };
};

// Pull approval events for this user from the events cache up to `toBlock`. Missing timestamps are resolved later,
// after lone revokes and spam tokens have been filtered out.
const fetchApprovalEventsFromCache = async (
  address: Address,
  chainId: DocumentedChainId,
  toBlock: number,
): Promise<TokenEvent[]> => {
  const logsProvider = new DatabaseLogsProvider(chainId);
  const filter = buildTokenEventsFilter(address, 0, toBlock, { includeTransferFromEvents: false });
  const logs = await logsProvider.getLogs(filter);

  return logs.map((log) => parseLog(log, chainId, address)).filter((event) => !isNullish(event));
};

const fetchApprovedTransferEvents = async (
  address: Address,
  chainId: DocumentedChainId,
): Promise<{ events: TransferTokenEvent[]; pendingTransferClassifications: number }> => {
  if (!isApprovedTransfersSupportedChain(chainId)) return { events: [], pendingTransferClassifications: 0 };

  const db = getDb();
  const ownerTopic = addressToTopic(address);
  const outboundTransferConditions = and(
    eq(indexerEvents.chainId, chainId),
    eq(indexerEvents.topic0, ERC721_TRANSFER_TOPIC),
    eq(indexerEvents.topic1, ownerTopic),
    eq(indexerEvents.reorged, false),
  );

  const [rows, pendingRows] = await Promise.all([
    db
      .select({ event: indexerEvents, details: indexerTransferDetails })
      .from(indexerEvents)
      .innerJoin(
        indexerTransferDetails,
        and(
          eq(indexerTransferDetails.chainId, indexerEvents.chainId),
          eq(indexerTransferDetails.transactionHash, indexerEvents.transactionHash),
          eq(indexerTransferDetails.logIndex, indexerEvents.logIndex),
        ),
      )
      .where(and(outboundTransferConditions, eq(indexerTransferDetails.classification, 'approved'))),
    db
      .select({ count: sql<number>`count(*)::int` })
      .from(indexerEvents)
      .where(and(outboundTransferConditions, isNull(indexerEvents.classifiedAt))),
  ]);

  const events = rows
    .map(({ event: rawEvent, details }) => {
      const parsed = parseLog(formatDatabaseLog(rawEvent), chainId, address);
      if (isNullish(parsed) || !isTransferTokenEvent(parsed)) return null;
      parsed.payload.spender = details.spenderAddress ?? undefined;
      parsed.payload.permit2Address = details.permit2Address ?? undefined;
      return parsed;
    })
    .filter((event) => !isNullish(event));

  return { events, pendingTransferClassifications: pendingRows[0]?.count ?? 0 };
};

const attachMissingEventTimestamps = async (
  chainId: DocumentedChainId,
  events: TokenEvent[],
): Promise<TokenEvent[]> => {
  const missingTimestampBlocks = events
    .filter((event) => isNullish(event.time.timestamp))
    .map((event) => event.time.blockNumber);
  if (missingTimestampBlocks.length === 0) return events;

  const timestampsByBlock = await resolveAndPersistTimestampsForBlocks(chainId, missingTimestampBlocks);
  return events.map((event) => {
    if (!isNullish(event.time.timestamp)) return event;
    return { ...event, time: { ...event.time, timestamp: timestampsByBlock.get(event.time.blockNumber) } };
  });
};

// Drop spurious ERC721 transfer-triggered "revokes", annotate genuine revokes with `oldSpender`,
// drop token/spender groups that are pure revokes (spam).
const cleanApprovalEvents = (events: TokenEvent[]): ApprovalTokenEvent[] => {
  return removeLoneRevokeEvents(processErc721ApprovalEvents(events.filter(isApprovalTokenEvent)));
};

const serializeHistoryEvents = (
  events: TokenEvent[],
  metadataByToken: TokenMetadataByAddress,
  spenderMetadataByAddress: SpenderMetadataByAddress,
): EnrichedTokenEvent[] => {
  const sorted = sortTokenEventsChronologically(events).reverse();
  return sorted.map((event) => {
    const tokenMetadata = metadataByToken.get(event.token)!;
    const spenderAddress = getHistoryEventSpenderAddress(event);
    const spenderMetadata = isNullish(spenderAddress) ? undefined : spenderMetadataByAddress.get(spenderAddress);
    return serializeHistoryEvent(event, tokenMetadata, spenderMetadata);
  });
};

const serializeHistoryEvent = (
  event: TokenEvent,
  metadata: MergedTokenMetadata,
  spenderMetadata?: MergedSpenderMetadata,
): EnrichedTokenEvent => {
  return {
    ...event,
    payload: { ...event.payload, spenderData: serializeSpenderMetadata(spenderMetadata) },
    time: { ...event.time, timestamp: event.time.timestamp! },
    metadata: serializeTokenMetadata(metadata),
  } as EnrichedTokenEvent;
};

export const isCachedAllowanceActive = (
  row: Pick<CachedAllowanceRow, 'allowanceType' | 'expiration'>,
  referenceTimestamp = Date.now(),
): boolean => {
  if (row.allowanceType !== AllowanceType.PERMIT2) return true;
  if (isNullish(row.expiration)) return false;

  return row.expiration > Math.floor(referenceTimestamp / SECOND);
};
