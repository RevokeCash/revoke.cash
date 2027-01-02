import blocksCache from '@revoke.cash/core/cache/blocks';
import {
  createViemPublicClientForChain,
  type DocumentedChainId,
  getChainLogsRpcUrl,
  getChainName,
  isBackendSupportedChain,
} from '@revoke.cash/core/chains';
import { ChainId } from '@revoke.cash/core/chains/ids';
import { ADDRESS_ZERO } from '@revoke.cash/core/constants';
import { type DatabaseTransaction, type DatabaseWriter, getDb, getTransactionalDb } from '@revoke.cash/core/db/client';
import { indexerApprovalEventsState, indexerEvents, indexerEventsState } from '@revoke.cash/core/db/schema/indexer';
import { acquireAdvisoryLock, excluded } from '@revoke.cash/core/db/utils';
import { ERC721_TRANSFER_TOPIC, type Filter, isApprovalTokenEvent, type Log, parseLog } from '@revoke.cash/core/events';
import { EventDataSourceOutOfSyncError } from '@revoke.cash/core/events/errors';
import {
  DivideAndConquerLogsProvider,
  getRpcLogsProvider,
  getScriptLogsProvider,
  type LogsProvider,
  ScriptLogsProvider,
  ViemLogsProvider,
  withSingleTopic0Requests,
} from '@revoke.cash/core/events/providers';
import { addressToTopic, getFilterTopic0s } from '@revoke.cash/core/events/utils';
import { disableIndexingForAddress } from '@revoke.cash/core/indexer/register';
import { seedObservedSpenderChecks } from '@revoke.cash/core/indexer/spender-metadata';
import { seedObservedTokenMetadata } from '@revoke.cash/core/indexer/token-metadata';
import { throwIfNotErc20, throwIfNotErc721 } from '@revoke.cash/core/tokens';
import { HOUR, MINUTE, SECOND } from '@revoke.cash/core/utils/time';
import { getAccountType } from '@revoke.cash/core/wallet';
import { and, count, eq, gte, inArray, isNull, lte } from 'drizzle-orm';
import type { Address, Hex, PublicClient } from 'viem';
import { buildTokenEventsFilter } from '../events/filters';
import { chunkArray, deduplicateArray, isNullish } from '../utils';
import {
  isEventGetterTimeoutError,
  isLogRequestSizeError,
  isLogResponseSizeError,
  isTransientError,
  isViemRequestTimeoutError,
  parseErrorMessage,
} from '../utils/errors';
import { mapAsync, withTimeout } from '../utils/promises';
import { advanceCaughtUpAllowanceCursor } from './allowances';
import { TooMuchActivityError } from './errors';

// The busiest subscriber wallet had 82,347 transactions on one chain on 2026-10-02, while the Relay solver that a bug once
// subscribed had over 1 million on 10 chains (17 million on Base)
const MAX_TRANSACTION_COUNT = 1_000_000;

// The busiest subscriber wallet had 103,627 events on one chain on 2026-10-02, while PancakeSwap Router V2 has about
// 356 million on BNB Chain
const MAX_SMART_CONTRACT_EVENT_COUNT = 1_000_000;

// Most chains have RPC limits around 10k blocks, so this should be safe. Some chains might have a lower public RPC
// limit, which gets handled by the DivideAndConquerLogsProvider.
const NARROW_RANGE_THRESHOLD = 10_000;

// Block-rewind depth applied on every scheduled scan and mirrored on every allowance recompute
export const REORG_DEPTH = 12;

// Safety net for wallets that are still catching up; see `computeNextRunAt`
const CATCHUP_FALLBACK_INTERVAL = 5 * MINUTE;

const MIN_BLOCK_RANGE = 1_000;
const MAX_BLOCK_RANGE = 1_000_000_000;
const FALLBACK_MAX_BLOCK_RANGE = 10_000_000;

// If a scan returns more than 50k logs, this is an indication that the scan size is too large,
// and if a scan returns less than 50 logs, this is an indication that the scan size can safely increase.
// A scan uses one filter for all event types, so these limits apply to the total number of logs of a scan.
const MAX_LOGS_PER_SCAN = 50_000;
const MIN_LOGS_PER_SCAN = 50;

// Higher log volumes hammer downstream RPCs during on-demand allowance derivation and bloat indexer.events
const MAX_ON_DEMAND_LOGS = 20_000;

// Postgres caps a single statement at 65_535 bind parameters. indexerEvents rows have 11 columns,
// so a naive `INSERT … VALUES (…), (…), …` blows up around ~5_950 rows — easy to hit on initial
// genesis→head scans of busy wallets. 1_000 leaves comfortable headroom if a column is added later.
const INSERT_CHUNK_SIZE = 1_000;

export interface IndexEventsResult {
  fromBlock: number;
  toBlock: number;
  path: 'narrow' | 'wide';
  logsFetched: number;
  logsWritten: number;
  logsReorgedMarked: number;
  allowancesCursorAdvanced: boolean;
  observedTokens: Address[];
  observedSpenders: Address[];
  nonceZeroSkipped: boolean;
  isCapped: boolean;
  isDisabled: boolean;
  rangeReductions: number;
  durationMs: number;
}

const buildIndexEventsResult = (overrides: Partial<IndexEventsResult> = {}): IndexEventsResult => ({
  fromBlock: 0,
  toBlock: 0,
  path: 'wide',
  logsFetched: 0,
  logsWritten: 0,
  logsReorgedMarked: 0,
  allowancesCursorAdvanced: false,
  observedTokens: [],
  observedSpenders: [],
  nonceZeroSkipped: false,
  isCapped: false,
  isDisabled: false,
  rangeReductions: 0,
  durationMs: 0,
  ...overrides,
});

export const indexEvents = async (address: Address, chainId: DocumentedChainId): Promise<IndexEventsResult> => {
  const start = Date.now();
  const db = getDb();
  const existingState = await db.query.indexerEventsState.findFirst({
    where: and(eq(indexerEventsState.address, address), eq(indexerEventsState.chainId, chainId)),
  });

  // A manually paused address is not scanned, so jobs that were already queued for it finish without doing any work
  if (existingState?.disabledAt) {
    return buildIndexEventsResult({ isDisabled: true, durationMs: Date.now() - start });
  }

  const publicClient = createViemPublicClientForChain(chainId);

  // Most wallets have no activity on most chains, so check activity before everything else
  if (isNullish(existingState?.lastToBlock)) {
    const { hasActivity, transactionCount } = await getChainActivity(chainId, address, publicClient);

    // Before the first scan on a chain, stop addresses that send far more transactions than any personal wallet (bots,
    // solvers, exchange hot wallets)
    if (!isNullish(transactionCount) && transactionCount >= MAX_TRANSACTION_COUNT) {
      const reason = `Address has too much activity: ${transactionCount} transactions on ${getChainName(chainId)}`;
      await disableIndexingForAddress(db, address, reason);
      return buildIndexEventsResult({ isDisabled: true, durationMs: Date.now() - start });
    }

    if (!hasActivity) {
      const headBlock = await getRpcLogsProvider(chainId).getLatestBlock();
      await upsertEventsState(db, address, chainId, {
        nextRunAt: computeNextRunAt(0),
        consecutiveFailures: 0,
        lastError: null,
        lastObservedHeadBlock: headBlock,
      });
      return buildIndexEventsResult({ nonceZeroSkipped: true, durationMs: Date.now() - start });
    }

    // A token contract is never a personal wallet, and indexing one is endless work. Only this chain is paused, since
    // the same address is usually not a token on other chains
    if (await isTokenContract(address, chainId, publicClient)) {
      await upsertEventsState(db, address, chainId, {
        disabledAt: new Date(),
        lastError: `Address is a token contract on ${getChainName(chainId)}`,
      });
      return buildIndexEventsResult({ isDisabled: true, durationMs: Date.now() - start });
    }
  }

  const initialMaxBlockRange = existingState?.maxBlockRange ?? Number.POSITIVE_INFINITY;
  const { fromBlock, toBlock, headBlock, isCapped } = await computeScanRange(
    chainId,
    existingState?.lastToBlock,
    initialMaxBlockRange,
  );

  if (toBlock < fromBlock) {
    throw new Error(
      `Event log source is behind: it is at block ${headBlock}, but this address was already scanned up to block ${existingState?.lastToBlock}`,
    );
  }

  const addressTopic = addressToTopic(address);

  const result = await runWithRangeReduction(fromBlock, toBlock, async (currentToBlock, rangeReductions) => {
    const isNarrow = currentToBlock - fromBlock <= NARROW_RANGE_THRESHOLD;
    const logsProvider = getScanLogsProvider(chainId, isNarrow);
    const filter = buildTokenEventsFilter(address, fromBlock, currentToBlock);
    const fetchedFilterEvents = await fetchFilterEvents(chainId, address, logsProvider, filter);
    const latestEventAt = await resolveLatestEventAt(publicClient, fetchedFilterEvents);

    const committedFilterEvents = await getTransactionalDb().transaction(async (trx) => {
      await acquireEventsIndexingLock(trx, address, chainId);

      const currentState = await trx.query.indexerEventsState.findFirst({
        where: and(eq(indexerEventsState.address, address), eq(indexerEventsState.chainId, chainId)),
        columns: { lastEventAt: true, lastScanAt: true, lastToBlock: true, maxBlockRange: true, disabledAt: true },
      });

      // Paused while this scan was running: committing would still write its events and clear the pause reason
      if (currentState?.disabledAt || eventScanWasSuperseded(start, currentState, currentToBlock)) {
        return null;
      }

      const committed = await commitFetchedFilterEvents(trx, chainId, fetchedFilterEvents, addressTopic);

      await commitEventsState(trx, address, chainId, currentState, {
        fromBlock,
        currentToBlock,
        headBlock,
        isCapped,
        rangeReductions,
        committedFilterEvents: committed,
        latestEventAt,
      });

      // When a scan writes and reorgs zero logs and allowances are already caught up to the previous cursor,
      // advance computed_to_block inline without bumping computed_at so empty scans skip AllowancesWorker and
      // avoid waking AutoRevokeEvaluatorWorker every hour.
      const allowancesCursorAdvanced =
        committed.logsWritten === 0 && committed.logsReorgedMarked === 0 && !isNullish(currentState?.lastToBlock)
          ? await advanceCaughtUpAllowanceCursor(trx, address, chainId, currentState.lastToBlock, currentToBlock)
          : false;

      return { ...committed, allowancesCursorAdvanced };
    });

    return buildIndexEventsResult({
      fromBlock,
      toBlock: currentToBlock,
      path: isNarrow ? 'narrow' : 'wide',
      logsFetched: fetchedFilterEvents.logsFetched,
      logsWritten: committedFilterEvents?.logsWritten ?? 0,
      logsReorgedMarked: committedFilterEvents?.logsReorgedMarked ?? 0,
      allowancesCursorAdvanced: committedFilterEvents?.allowancesCursorAdvanced ?? false,
      observedTokens: committedFilterEvents ? fetchedFilterEvents.observedTokens : [],
      observedSpenders: committedFilterEvents ? fetchedFilterEvents.observedSpenders : [],
      isCapped: isCapped || rangeReductions > 0,
      rangeReductions,
      durationMs: Date.now() - start,
    });
  });

  // Routers and other busy contracts never hit the transaction count check, because a contract's nonce only counts the
  // contracts it deployed. Only this chain is paused, like for token contracts
  if (result.logsWritten > 0 && (await isBusySmartContract(address, chainId, addressTopic, publicClient))) {
    await upsertEventsState(db, address, chainId, {
      disabledAt: new Date(),
      lastError: `Address is a smart contract on ${getChainName(chainId)} with too many events`,
    });
    return { ...result, isDisabled: true };
  }

  return result;
};

// Scans only the approval events of an address, for addresses that the scheduled indexer does not scan (no Premium).
// It has its own scan state, because Transfer events are only complete up to the `lastToBlock` of the scheduled
// indexer. Returns the block that the approval events are complete up to, or null if the address has no activity on
// this chain.
export const indexApprovalEvents = async (
  address: Address,
  chainId: DocumentedChainId,
  eventsCursor?: number | null,
): Promise<number | null> => {
  const approvalsCursor = await getApprovalsCursor(address, chainId, { eventsCursor });

  if (isNullish(approvalsCursor)) {
    const { hasActivity, transactionCount } = await getChainActivity(chainId, address);
    if (!hasActivity) return null;

    if (!isNullish(transactionCount) && transactionCount >= MAX_TRANSACTION_COUNT) {
      throw new TooMuchActivityError(chainId);
    }
  }

  const logsProvider = getScriptLogsProvider(chainId);
  const toBlock = await getApprovalScanToBlock(chainId, logsProvider);

  // The log source can be a few blocks behind the block that an earlier scan reached
  if (!isNullish(approvalsCursor) && toBlock <= approvalsCursor) return approvalsCursor;

  const fromBlock = isNullish(approvalsCursor) ? 0 : Math.max(0, approvalsCursor - REORG_DEPTH + 1);
  const filter = buildTokenEventsFilter(address, fromBlock, toBlock, { includeTransferFromEvents: false });
  const fetchedFilterEvents = await fetchFilterEvents(chainId, address, logsProvider, filter);

  if (fetchedFilterEvents.logsFetched > MAX_ON_DEMAND_LOGS) {
    throw new TooMuchActivityError(chainId, MAX_ON_DEMAND_LOGS);
  }

  return getTransactionalDb().transaction(async (trx) => {
    await acquireEventsIndexingLock(trx, address, chainId);

    const currentCursor = await getApprovalsCursor(address, chainId, { reader: trx });
    if (!isNullish(currentCursor) && currentCursor >= toBlock) {
      return currentCursor;
    }

    await commitFetchedFilterEvents(trx, chainId, fetchedFilterEvents, addressToTopic(address));

    await trx
      .insert(indexerApprovalEventsState)
      .values({ address, chainId, lastToBlock: toBlock })
      .onConflictDoUpdate({
        target: [indexerApprovalEventsState.address, indexerApprovalEventsState.chainId],
        set: { lastToBlock: toBlock },
      });

    return toBlock;
  });
};

// Scheduled scans fetch approval events too, so approval events are complete up to the highest of the two cursors
const getApprovalsCursor = async (
  address: Address,
  chainId: DocumentedChainId,
  options: { reader?: DatabaseWriter; eventsCursor?: number | null } = {},
): Promise<number | null> => {
  const reader = options.reader ?? getDb();
  const [eventsCursor, approvalEventsState] = await Promise.all([
    options.eventsCursor !== undefined
      ? options.eventsCursor
      : reader.query.indexerEventsState
          .findFirst({
            where: and(eq(indexerEventsState.address, address), eq(indexerEventsState.chainId, chainId)),
            columns: { lastToBlock: true },
          })
          .then((row) => row?.lastToBlock ?? null),
    reader.query.indexerApprovalEventsState.findFirst({
      where: and(eq(indexerApprovalEventsState.address, address), eq(indexerApprovalEventsState.chainId, chainId)),
      columns: { lastToBlock: true },
    }),
  ]);

  const cursors = [eventsCursor, approvalEventsState?.lastToBlock].filter((cursor) => !isNullish(cursor));
  return cursors.length > 0 ? Math.max(...cursors) : null;
};

// The transaction count is only included where it decides the activity, so it is missing for PulseChain
const getChainActivity = async (
  chainId: DocumentedChainId,
  address: Address,
  publicClient?: PublicClient,
): Promise<{ hasActivity: boolean; transactionCount?: number }> => {
  if (chainId === ChainId.PulseChain) return { hasActivity: await hasPulseChainPostForkActivity(address) };

  // If the address is an EOA and has no transactions, we can skip fetching events for efficiency. Note that all deployed contracts have a nonce of >= 1
  // See https://eips.ethereum.org/EIPS/eip-161
  const client = publicClient ?? createViemPublicClientForChain(chainId);
  const transactionCount = await withTimeout(
    client.getTransactionCount({ address }),
    10 * SECOND,
    'RPC is unresponsive',
  );
  return { hasActivity: transactionCount > 0, transactionCount };
};

// For pulsechain we want to check whether an account has transacted after the fork timestamp,
// since otherwise everyone that used Ethereum before the fork would have to wait to get their events.
// Note: this doesn't work 100% for smart contract addresses, but the trade-off is worth it.
const hasPulseChainPostForkActivity = async (address: Address): Promise<boolean> => {
  const PULSECHAIN_FORK_BLOCK = 17_233_000;
  const publicClient = createViemPublicClientForChain(ChainId.PulseChain);

  try {
    const [nonce, forkNonce, addressCode] = await Promise.all([
      publicClient.getTransactionCount({ address }),
      publicClient.getTransactionCount({ address, blockNumber: BigInt(PULSECHAIN_FORK_BLOCK) }),
      publicClient.getCode({ address }),
    ]);

    // If the address is a smart contract, we cannot determine if it has activity after the fork, so we assume it does.
    if (!isNullish(addressCode) && addressCode !== '0x') return true;

    return nonce > forkNonce;
  } catch {
    // If we somehow cannot determine if the address has activity, we assume it does to avoid blocking users.
    return true;
  }
};

const getApprovalScanToBlock = async (chainId: DocumentedChainId, logsProvider: LogsProvider): Promise<number> => {
  const publicClient = createViemPublicClientForChain(chainId);

  const [toBlock, rpcBlock] = await Promise.all([logsProvider.getLatestBlock(), publicClient.getBlockNumber()]);

  if (rpcBlock > toBlock + 1000) {
    console.log(
      `${getChainName(chainId)}: Events data source is out of sync with the blockchain, please try again later.`,
    );
    throw new EventDataSourceOutOfSyncError(chainId);
  }

  return toBlock;
};

const isBusySmartContract = async (
  address: Address,
  chainId: DocumentedChainId,
  addressTopic: Hex,
  publicClient: PublicClient,
): Promise<boolean> => {
  const eventCount = await countAddressEvents(chainId, addressTopic, MAX_SMART_CONTRACT_EVENT_COUNT);
  if (eventCount < MAX_SMART_CONTRACT_EVENT_COUNT) return false;

  // Wallets without code and EIP-7702 delegated wallets are never paused for their number of events
  return (await getAccountType(address, publicClient)) === 'smart_contract';
};

// Every scan filter matches the address on topic1. The count stops at `limit`, so it stays cheap for addresses with
// millions of events
const countAddressEvents = async (chainId: DocumentedChainId, addressTopic: Hex, limit: number): Promise<number> => {
  const limitedEvents = getDb()
    .select({ blockNumber: indexerEvents.blockNumber })
    .from(indexerEvents)
    .where(and(eq(indexerEvents.chainId, chainId), eq(indexerEvents.topic1, addressTopic)))
    .limit(limit)
    .as('limited_events');

  const [{ eventCount }] = await getDb().select({ eventCount: count() }).from(limitedEvents);
  return eventCount;
};

const isTokenContract = async (address: Address, chainId: number, publicClient: PublicClient): Promise<boolean> => {
  // Wallets without code and EIP-7702 delegated wallets are never tokens
  if ((await getAccountType(address, publicClient)) !== 'smart_contract') return false;

  const results = await Promise.allSettled([
    throwIfNotErc20(address, publicClient, chainId),
    throwIfNotErc721(address, publicClient, chainId),
  ]);

  return results.some((result) => result.status === 'fulfilled');
};

const getScanLogsProvider = (chainId: number, isNarrow: boolean): LogsProvider => {
  const scanOptions = { timeout: 30 * SECOND, retryCount: 0 };
  const viemLogsProvider = new ViemLogsProvider(chainId, getChainLogsRpcUrl(chainId), scanOptions);

  if (!isNarrow) {
    if (isBackendSupportedChain(chainId)) {
      // Wide scans rely on outer range reduction rather than DivideAndConquer, so sequential topic0 calls fail fast on
      // Transfer overflow without sending the remaining 5 explorer requests for a range that will be halved anyway.
      return withSingleTopic0Requests(new ScriptLogsProvider(chainId), { sequential: true });
    }

    return viemLogsProvider;
  }

  return new DivideAndConquerLogsProvider(viemLogsProvider, { splitOnRequestSize: true });
};

export const isSplittableScanError = (error: unknown): boolean => {
  return (
    isLogResponseSizeError(error) ||
    isLogRequestSizeError(error) ||
    isEventGetterTimeoutError(error) ||
    isViemRequestTimeoutError(error)
  );
};

const runWithRangeReduction = async <T>(
  fromBlock: number,
  toBlock: number,
  attempt: (currentToBlock: number, rangeReductions: number) => Promise<T>,
  rangeReductions: number = 0,
): Promise<T> => {
  try {
    return await attempt(toBlock, rangeReductions);
  } catch (error) {
    if (!isSplittableScanError(error)) throw error;
    const range = toBlock - fromBlock;
    if (range <= MIN_BLOCK_RANGE) {
      // A minimum-range scan that still overflows is pathological event density, not a range problem
      if (isTransientError(error)) throw error;
      throw new Error(`Address has too much activity: cannot complete a ${MIN_BLOCK_RANGE}-block scan`);
    }

    return runWithRangeReduction(fromBlock, fromBlock + reduceBlockRange(range), attempt, rangeReductions + 1);
  }
};

export const recordEventsFailure = async (
  address: Address,
  chainId: DocumentedChainId,
  error: unknown,
): Promise<void> => {
  const db = getDb();
  const existingState = await db.query.indexerEventsState.findFirst({
    where: and(eq(indexerEventsState.address, address), eq(indexerEventsState.chainId, chainId)),
  });

  const failures = (existingState?.consecutiveFailures ?? 0) + 1;
  await upsertEventsState(db, address, chainId, {
    consecutiveFailures: failures,
    lastError: parseErrorMessage(error),
    nextRunAt: computeNextRunAt(failures),
  });
};

export const reduceEventsMaxBlockRangeAfterFailure = async (
  address: Address,
  chainId: DocumentedChainId,
): Promise<number> => {
  const db = getDb();
  const existingState = await db.query.indexerEventsState.findFirst({
    where: and(eq(indexerEventsState.address, address), eq(indexerEventsState.chainId, chainId)),
    columns: { maxBlockRange: true },
  });

  const nextMaxBlockRange = reduceBlockRange(existingState?.maxBlockRange);
  await upsertEventsState(db, address, chainId, { maxBlockRange: nextMaxBlockRange });
  return nextMaxBlockRange;
};

const reduceBlockRange = (range: number | null | undefined): number => {
  if (isNullish(range)) return FALLBACK_MAX_BLOCK_RANGE;
  const halvedRange = Math.floor(range / 2);
  return halvedRange < NARROW_RANGE_THRESHOLD ? MIN_BLOCK_RANGE : halvedRange;
};

export const floorEventsMaxBlockRangeAfterStall = async (
  address: Address,
  chainId: DocumentedChainId,
): Promise<number> => {
  await upsertEventsState(getDb(), address, chainId, { maxBlockRange: MIN_BLOCK_RANGE });
  return MIN_BLOCK_RANGE;
};

const computeScanRange = async (
  chainId: DocumentedChainId,
  cursor: number | null | undefined,
  maxBlockRange: number,
): Promise<{ fromBlock: number; toBlock: number; headBlock: number; isCapped: boolean }> => {
  const fromBlock = !isNullish(cursor) ? Math.max(0, cursor - REORG_DEPTH + 1) : 0;
  const headBlock = await getScanHeadBlock(chainId, fromBlock, maxBlockRange);
  const cappedToBlock = fromBlock + maxBlockRange;
  const toBlock = Math.min(headBlock, cappedToBlock);
  return { fromBlock, toBlock, headBlock, isCapped: toBlock < headBlock };
};

// Scan head must come from the same source that serves the logs (narrow = RPC, wide = indexed source)
const getScanHeadBlock = async (chainId: DocumentedChainId, fromBlock: number, maxBlockRange: number) => {
  const rpcHeadBlock = await getRpcLogsProvider(chainId).getLatestBlock();

  const isNarrow = Math.min(rpcHeadBlock, fromBlock + maxBlockRange) - fromBlock <= NARROW_RANGE_THRESHOLD;
  if (isNarrow || !isBackendSupportedChain(chainId)) return rpcHeadBlock;

  return Math.min(rpcHeadBlock, await new ScriptLogsProvider(chainId).getLatestBlock());
};

type EventsStateUpdate = Partial<typeof indexerEventsState.$inferInsert>;

const upsertEventsState = async (
  writer: DatabaseWriter,
  address: Address,
  chainId: number,
  update: EventsStateUpdate,
) => {
  await writer
    .insert(indexerEventsState)
    .values({ address, chainId, ...update })
    .onConflictDoUpdate({
      target: [indexerEventsState.address, indexerEventsState.chainId],
      set: update,
      // A scan that was still running when the address was paused must not overwrite the pause reason
      setWhere: isNull(indexerEventsState.disabledAt),
    });
};

const acquireEventsIndexingLock = async (
  writer: DatabaseWriter,
  address: Address,
  chainId: DocumentedChainId,
): Promise<void> => {
  await acquireAdvisoryLock(writer, `events:${chainId}:${address}`);
};

const eventScanWasSuperseded = (
  scanStartedAtMs: number,
  currentState: Pick<typeof indexerEventsState.$inferSelect, 'lastScanAt' | 'lastToBlock'> | undefined,
  currentToBlock: number,
): boolean => {
  if (isNullish(currentState?.lastToBlock)) return false;
  if (currentState.lastToBlock > currentToBlock) return true;
  return currentState.lastToBlock === currentToBlock && (currentState.lastScanAt?.getTime() ?? 0) > scanStartedAtMs;
};

// failures >= 3 → 24h recovery
// catchup batch (more history pending) → 5m safety net (+ immediately enqueues)
// otherwise → 1h
export const computeNextRunAt = (failures: number, isCatchupBatch = false): Date => {
  const now = Date.now();
  if (failures >= 3) return new Date(now + 24 * HOUR);
  if (isCatchupBatch) return new Date(now + CATCHUP_FALLBACK_INTERVAL);
  return new Date(now + 1 * HOUR);
};

const toEventsCacheRow = (chainId: number, log: Log) => ({
  chainId,
  address: log.address,
  transactionHash: log.transactionHash,
  transactionIndex: log.transactionIndex,
  logIndex: log.logIndex,
  blockNumber: log.blockNumber,
  topic0: log.topics[0],
  topic1: log.topics[1] ?? null,
  topic2: log.topics[2] ?? null,
  topic3: log.topics[3] ?? null,
  data: log.data,
  timestamp: log.timestamp ?? null,
});

type EventsCacheRow = ReturnType<typeof toEventsCacheRow>;

// Reorg-safe mark: flag every event in this filter's block range with `reorged = true`
// This flag will be set to `false` again if the event is re-added in the same scan
const markFilterEventsAsReorged = async (
  trx: DatabaseTransaction,
  chainId: number,
  filter: Filter,
  addressTopic: Hex,
): Promise<number> => {
  const result = await trx
    .update(indexerEvents)
    .set({ reorged: true })
    .where(
      and(
        eq(indexerEvents.chainId, chainId),
        gte(indexerEvents.blockNumber, filter.fromBlock),
        lte(indexerEvents.blockNumber, filter.toBlock),
        inArray(indexerEvents.topic0, getFilterTopic0s(filter)),
        eq(indexerEvents.topic1, addressTopic),
      ),
    );

  return result.rowCount ?? 0;
};

// Chunked to stay under Postgres's 65_535-bind-parameter-per-statement limit. Atomicity is the
// caller's transaction's responsibility — every chunk runs inside the same transaction.
const insertEventRowsChunked = async (trx: DatabaseTransaction, rows: EventsCacheRow[]): Promise<number> => {
  if (rows.length === 0) return 0;

  const uniqueRows = deduplicateArray(rows, (row) => `${row.chainId}-${row.transactionHash}-${row.logIndex}`);
  const chunks = chunkArray(uniqueRows, INSERT_CHUNK_SIZE);
  const results = await mapAsync(chunks, (chunk) =>
    trx
      .insert(indexerEvents)
      .values(chunk)
      .onConflictDoUpdate({
        target: [indexerEvents.chainId, indexerEvents.transactionHash, indexerEvents.logIndex],
        set: {
          address: excluded(indexerEvents.address),
          transactionIndex: excluded(indexerEvents.transactionIndex),
          blockNumber: excluded(indexerEvents.blockNumber),
          topic0: excluded(indexerEvents.topic0),
          topic1: excluded(indexerEvents.topic1),
          topic2: excluded(indexerEvents.topic2),
          topic3: excluded(indexerEvents.topic3),
          data: excluded(indexerEvents.data),
          timestamp: excluded(indexerEvents.timestamp),
          reorged: false,
          classifiedAt: null,
        },
      }),
  );

  return results.reduce((acc, result) => acc + (result.rowCount ?? 0), 0);
};

interface CommittedFilterEvents {
  logsFetched: number;
  logsWritten: number;
  logsReorgedMarked: number;
  latestLog: Log | null;
}

interface FetchedFilterEvents {
  filter: Filter;
  logsFetched: number;
  latestLog: Log | null;
  rows: EventsCacheRow[];
  observedTokens: Address[];
  observedSpenders: Address[];
}

const fetchFilterEvents = async (
  chainId: number,
  address: Address,
  logsProvider: LogsProvider,
  filter: Filter,
): Promise<FetchedFilterEvents> => {
  const fetchedLogs = await logsProvider.getLogs(filter);

  // Drop zero-value ERC20 Transfers, since this is spam and carries no information.
  const meaningfulLogs = fetchedLogs.filter(isMeaningfulLog);
  const rows = meaningfulLogs.map((log) => toEventsCacheRow(chainId, log));
  const { observedTokens, observedSpenders } = extractObservedMetadataTargets(chainId, address, meaningfulLogs);

  return {
    filter,
    logsFetched: fetchedLogs.length,
    latestLog: latestLogByBlock(meaningfulLogs),
    rows,
    observedTokens,
    observedSpenders,
  };
};

const extractObservedMetadataTargets = (
  chainId: number,
  ownerAddress: Address,
  logs: readonly Log[],
): { observedTokens: Address[]; observedSpenders: Address[] } => {
  const approvalEvents = logs
    .filter((log) => log.topics[0] !== ERC721_TRANSFER_TOPIC)
    .map((log) => parseLog(log, chainId, ownerAddress))
    .filter((event) => !isNullish(event) && isApprovalTokenEvent(event));

  const observedTokens = deduplicateArray(approvalEvents.map((event) => event.token));
  const nonZeroSpenders = approvalEvents
    .map((event) => event.payload.spender)
    .filter((spender) => !isNullish(spender) && spender !== ADDRESS_ZERO);
  const observedSpenders = deduplicateArray(nonZeroSpenders);

  return { observedTokens, observedSpenders };
};

const commitFetchedFilterEvents = async (
  trx: DatabaseTransaction,
  chainId: DocumentedChainId,
  fetchedFilterEvents: FetchedFilterEvents,
  addressTopic: Hex,
): Promise<CommittedFilterEvents> => {
  const logsReorgedMarked = await markFilterEventsAsReorged(trx, chainId, fetchedFilterEvents.filter, addressTopic);
  const logsWritten = await insertEventRowsChunked(trx, fetchedFilterEvents.rows);

  // Seed unenriched skeleton rows inside the same transaction so the hourly metadata schedulers can query
  // indexer.token_metadata and indexer.spender_checks directly without scanning indexer.events.
  await Promise.all([
    seedObservedTokenMetadata(trx, chainId, fetchedFilterEvents.observedTokens),
    seedObservedSpenderChecks(trx, chainId, fetchedFilterEvents.observedSpenders),
  ]);

  return {
    logsFetched: fetchedFilterEvents.logsFetched,
    logsWritten,
    logsReorgedMarked,
    latestLog: fetchedFilterEvents.latestLog,
  };
};

const isMeaningfulLog = (log: Log): boolean => {
  // Only Transfer events can be spam here. A zero-value Approval is a revoke, so it is always kept.
  if (log.topics[0] !== ERC721_TRANSFER_TOPIC) return true;
  // ERC721 Transfer has 4 topics (signature + from + to + tokenId) and empty `data`. Always keep.
  if (log.topics.length !== 3) return true;
  // ERC20 Transfer has 3 topics; data is the value. Drop pure-zero-value spam.
  const ZERO_VALUE_TRANSFER_DATA = `0x${'0'.repeat(64)}`;
  return log.data !== ZERO_VALUE_TRANSFER_DATA;
};

const latestLogByBlock = (logs: (Log | null | undefined)[]): Log | null => {
  return logs.reduce<Log | null>((latest, log) => {
    if (!log) return latest;
    if (!latest || log.blockNumber > latest.blockNumber) return log;
    return latest;
  }, null);
};

interface CommitEventsStateParams {
  fromBlock: number;
  currentToBlock: number;
  headBlock: number;
  isCapped: boolean;
  rangeReductions: number;
  committedFilterEvents: CommittedFilterEvents;
  latestEventAt: Date | null;
}

const commitEventsState = async (
  trx: DatabaseTransaction,
  address: Address,
  chainId: number,
  existingState: Pick<typeof indexerEventsState.$inferSelect, 'lastEventAt' | 'maxBlockRange'> | undefined,
  params: CommitEventsStateParams,
): Promise<void> => {
  const lastEventAt = latestDate(existingState?.lastEventAt, params.latestEventAt);
  const effectiveIsCapped = params.isCapped || params.rangeReductions > 0;

  const newMaxBlockRange = computeNewMaxBlockRange(params, existingState?.maxBlockRange);

  await upsertEventsState(trx, address, chainId, {
    lastScanAt: new Date(),
    lastToBlock: params.currentToBlock,
    lastObservedHeadBlock: params.headBlock,
    maxBlockRange: newMaxBlockRange,
    lastEventAt,
    nextRunAt: computeNextRunAt(0, effectiveIsCapped),
    consecutiveFailures: 0,
    lastError: null,
  });
};

const computeNewMaxBlockRange = (
  params: CommitEventsStateParams,
  existing: number | null | undefined,
): number | null => {
  const range = params.currentToBlock - params.fromBlock;
  if (params.rangeReductions > 0) return range;

  const { logsFetched } = params.committedFilterEvents;
  if (logsFetched > MAX_LOGS_PER_SCAN) return Math.max(MIN_BLOCK_RANGE, Math.floor(range / 2));
  if (!isNullish(existing) && logsFetched < MIN_LOGS_PER_SCAN) {
    const next = existing * 2;
    return next > MAX_BLOCK_RANGE ? null : next;
  }

  return existing ?? null;
};

const resolveLatestEventAt = async (
  publicClient: PublicClient,
  fetchedFilterEvents: FetchedFilterEvents,
): Promise<Date | null> => {
  if (!fetchedFilterEvents.latestLog) return null;

  const timestampSeconds = await blocksCache.getLogTimestamp(publicClient, fetchedFilterEvents.latestLog);
  return new Date(timestampSeconds * SECOND);
};

const latestDate = (a: Date | null | undefined, b: Date | null | undefined): Date | null => {
  if (!a) return b ?? null;
  if (!b) return a;
  return a.getTime() > b.getTime() ? a : b;
};
