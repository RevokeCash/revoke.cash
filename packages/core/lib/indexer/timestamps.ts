import blocksCache from '@revoke.cash/core/cache/blocks';
import { createViemPublicClientForChain, type DocumentedChainId, ORDERED_CHAINS } from '@revoke.cash/core/chains';
import { getDb } from '@revoke.cash/core/db/client';
import { indexerEvents } from '@revoke.cash/core/db/schema/indexer';
import { and, eq, isNull, sql } from 'drizzle-orm';

const BATCH_SIZE = 1000;

export interface ResolveTimestampsResult {
  chainId: number;
  blocksProcessed: number;
  rowsUpdated: number;
  durationMs: number;
  saturated: boolean;
}

export const findChainsWithUnresolvedTimestamps = async (): Promise<number[]> => {
  const result = await getDb().execute<{ chain_id: number }>(sql`
    SELECT candidate_chain_id AS chain_id
    FROM unnest(${sql.param([...ORDERED_CHAINS])}::int[]) AS candidate_chain_id
    WHERE EXISTS (
      SELECT 1
      FROM ${indexerEvents}
      WHERE ${indexerEvents.chainId} = candidate_chain_id
        AND ${indexerEvents.timestamp} IS NULL
    )
  `);

  return result.rows.map((row) => Number(row.chain_id));
};

export const resolveAndPersistTimestamps = async (chainId: DocumentedChainId): Promise<ResolveTimestampsResult> => {
  const start = Date.now();
  const db = getDb();

  const pending = await db
    .selectDistinct({ blockNumber: indexerEvents.blockNumber })
    .from(indexerEvents)
    .where(and(eq(indexerEvents.chainId, chainId), isNull(indexerEvents.timestamp)))
    .limit(BATCH_SIZE);

  if (pending.length === 0) {
    return { chainId, blocksProcessed: 0, rowsUpdated: 0, durationMs: Date.now() - start, saturated: false };
  }

  // Single client -> viem batches concurrent getBlock calls into JSON-RPC batches.
  const publicClient = createViemPublicClientForChain(chainId);

  const timestampsByBlock = await blocksCache.getBlockTimestamps(
    publicClient,
    pending.map((row) => row.blockNumber),
  );
  const rowsUpdated = await persistResolvedTimestamps(chainId, timestampsByBlock);

  return {
    chainId,
    blocksProcessed: pending.length,
    rowsUpdated,
    durationMs: Date.now() - start,
    saturated: pending.length === BATCH_SIZE,
  };
};

export const resolveAndPersistTimestampsForBlocks = async (
  chainId: DocumentedChainId,
  blockNumbers: number[],
): Promise<Map<number, number>> => {
  if (blockNumbers.length === 0) return new Map();

  const publicClient = createViemPublicClientForChain(chainId);
  const timestampsByBlock = await blocksCache.getBlockTimestamps(publicClient, blockNumbers);
  await persistResolvedTimestamps(chainId, timestampsByBlock);
  return timestampsByBlock;
};

const persistResolvedTimestamps = async (
  chainId: DocumentedChainId,
  timestampsByBlock: Map<number, number>,
): Promise<number> => {
  if (timestampsByBlock.size === 0) return 0;

  const resolvedTimestampValues = sql.join(
    [...timestampsByBlock.entries()].map(
      ([blockNumber, timestamp]) => sql`(${blockNumber}::bigint, ${timestamp}::bigint)`,
    ),
    sql`, `,
  );

  const result = await getDb()
    .update(indexerEvents)
    .set({ timestamp: sql`resolved_timestamps.block_timestamp` })
    .from(sql`(VALUES ${resolvedTimestampValues}) AS resolved_timestamps(block_number, block_timestamp)`)
    .where(
      and(
        eq(indexerEvents.chainId, chainId),
        eq(indexerEvents.blockNumber, sql`resolved_timestamps.block_number`),
        isNull(indexerEvents.timestamp),
      ),
    );

  return result.rowCount ?? 0;
};
