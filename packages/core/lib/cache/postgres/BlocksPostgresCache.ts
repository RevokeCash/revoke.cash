import { getDb } from '@revoke.cash/core/db/client';
import { indexerBlockTimestamps } from '@revoke.cash/core/db/schema/indexer';
import { chunkArray, deduplicateArray } from '@revoke.cash/core/utils';
import { and, eq, sql } from 'drizzle-orm';
import type { Block } from '../dexie/BlocksDexie';
import { CacheError, type ICache } from '../ICache';

const INSERT_CHUNK_SIZE = 1_000;

export default class BlocksPostgresCache implements ICache<Block, [number, number]> {
  isInitialized(): boolean {
    return true;
  }

  async initialize(): Promise<void> {
    // No-op: the connection pool is created lazily on first query via `getDb()`.
  }

  async get(key: [number, number]): Promise<Block | undefined> {
    const [row] = await this.getMany([key]);
    return row;
  }

  async getMany(keys: Array<[number, number]>): Promise<Block[]> {
    if (keys.length === 0) return [];

    const chainIds = deduplicateArray(keys.map(([chainId]) => chainId));

    try {
      const queries = chainIds.map((chainId) => {
        const blockNumbers = keys
          .filter(([keyChainId]) => keyChainId === chainId)
          .map(([, blockNumber]) => blockNumber);

        return getDb()
          .select()
          .from(indexerBlockTimestamps)
          .where(
            and(
              eq(indexerBlockTimestamps.chainId, chainId),
              sql`${indexerBlockTimestamps.blockNumber} = any(${sql.param(blockNumbers)}::bigint[])`,
            ),
          );
      });

      const results = await Promise.all(queries);
      return results.flat();
    } catch {
      throw new CacheError('Could not get data from cache');
    }
  }

  async put(key: [number, number], data: Block): Promise<void> {
    await this.putMany([[key, data]]);
  }

  async putMany(entries: Array<[[number, number], Block]>): Promise<void> {
    if (entries.length === 0) return;

    const rows = entries.map(([, { chainId, blockNumber, timestamp }]) => ({ chainId, blockNumber, timestamp }));

    try {
      const chunks = chunkArray(rows, INSERT_CHUNK_SIZE);
      await Promise.all(
        chunks.map((chunk) => getDb().insert(indexerBlockTimestamps).values(chunk).onConflictDoNothing()),
      );
    } catch {
      throw new CacheError('Could not put data into cache');
    }
  }
}
