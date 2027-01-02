import { getChainName } from '@revoke.cash/core/chains';
import type { Log, TimeLog } from '@revoke.cash/core/events';
import { deduplicateArray, isBrowser } from '@revoke.cash/core/utils';
import { mapAsyncBounded } from '@revoke.cash/core/utils/promises';
import type { PublicClient } from 'viem';
import type { Block } from './dexie/BlocksDexie';
import BlocksDexieCache from './dexie/BlocksDexieCache';
import { CacheError, type ICache } from './ICache';
import BlocksPostgresCache from './postgres/BlocksPostgresCache';

const BLOCK_FETCH_CONCURRENCY = 100;

class BlocksCache {
  constructor(private cache: ICache<Block, [number, number]>) {}

  async getBlockTimestamp(publicClient: PublicClient, blockNumber: number): Promise<number> {
    const timestampsByBlock = await this.getBlockTimestamps(publicClient, [blockNumber]);
    return timestampsByBlock.get(blockNumber)!;
  }

  async getBlockTimestamps(publicClient: PublicClient, blockNumbers: number[]): Promise<Map<number, number>> {
    const uniqueBlocks = deduplicateArray(blockNumbers);
    if (uniqueBlocks.length === 0) return new Map();

    await this.cache.initialize();
    const chainId = publicClient.chain!.id;

    const storedBlocks = await this.getStoredBlocks(chainId, uniqueBlocks);
    const storedBlockNumbers = storedBlocks.map((block) => block.blockNumber);
    const missingBlocks = uniqueBlocks.filter((blockNumber) => !storedBlockNumbers.includes(blockNumber));

    const fetchedBlocks = await mapAsyncBounded(missingBlocks, BLOCK_FETCH_CONCURRENCY, async (blockNumber) => {
      const block = await publicClient.getBlock({ blockNumber: BigInt(blockNumber) });
      return { chainId, blockNumber, timestamp: Number(block?.timestamp) };
    });

    await this.storeBlocks(chainId, fetchedBlocks);

    return new Map([...storedBlocks, ...fetchedBlocks].map((block) => [block.blockNumber, block.timestamp]));
  }

  // Cache failures should never break timestamp resolution, so we fall back to fetching the block directly
  private async getStoredBlocks(chainId: number, blockNumbers: number[]): Promise<Block[]> {
    try {
      return await this.cache.getMany(blockNumbers.map((blockNumber) => [chainId, blockNumber]));
    } catch (e) {
      console.error(`[${getChainName(chainId)}] ${e}`);
      if (e instanceof CacheError) return [];
      throw e;
    }
  }

  // Storing is best-effort: if the cache write fails, we still return the already-fetched timestamp
  private async storeBlocks(chainId: number, blocks: Block[]): Promise<void> {
    if (blocks.length === 0) return;

    try {
      await this.cache.putMany(blocks.map((block) => [[block.chainId, block.blockNumber], block]));
    } catch (e) {
      console.error(`[${getChainName(chainId)}] ${e}`);
      if (!(e instanceof CacheError)) throw e;
    }
  }

  async getLogTimestamp(publicClient: PublicClient, log: Pick<Log, 'timestamp' | 'blockNumber'>): Promise<number> {
    return log.timestamp ?? this.getBlockTimestamp(publicClient, log.blockNumber);
  }

  async getTimeLog<T extends TimeLog>(publicClient: PublicClient, log: T): Promise<T & { timestamp: number }> {
    const timestamp = await this.getLogTimestamp(publicClient, log);
    return { ...log, timestamp };
  }
}

const cache: ICache<Block, [number, number]> = isBrowser() ? new BlocksDexieCache() : new BlocksPostgresCache();
const blocksCache = new BlocksCache(cache);

export default blocksCache;
