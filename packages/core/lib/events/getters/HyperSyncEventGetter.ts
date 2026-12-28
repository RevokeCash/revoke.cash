import type { Event, HypersyncClient } from '@envio-dev/hypersync-client';
import type { Filter, Log } from '@revoke.cash/core/events';
import { isNullish } from '@revoke.cash/core/utils';
import { getAddress, type Hash, type Hex } from 'viem';
import type { EventGetter } from './EventGetter';

export class HyperSyncEventGetter implements EventGetter {
  async getClient(chainId: number): Promise<HypersyncClient> {
    const { HypersyncClient } = await import('@envio-dev/hypersync-client');

    if (!process.env.HYPERSYNC_API_KEY) {
      throw new Error('HYPERSYNC_API_KEY is not set');
    }

    const url = `https://${chainId}.hypersync.xyz`;

    // The default of 12 retries with backoff outlasts ScriptLogsProvider's 30s timeout, which would
    // relabel connection errors as generic timeouts (and those are treated as splittable scan errors).
    const client = new HypersyncClient({
      url,
      apiToken: process.env.HYPERSYNC_API_KEY,
      maxNumRetries: 3,
    });

    return client;
  }

  async getLatestBlock(chainId: number): Promise<number> {
    const client = await this.getClient(chainId);
    return client.getHeight();
  }

  async getEvents(chainId: number, filter: Filter): Promise<Log[]> {
    const client = await this.getClient(chainId);

    const eventResponse = await client.collectEvents(
      {
        fromBlock: filter.fromBlock,
        // HyperSync's toBlock is exclusive, while our filters (like eth_getLogs) include toBlock
        toBlock: filter.toBlock + 1,
        logs: [
          {
            address: filter.address ? [filter.address] : undefined,
            topics: filter.topics.map((topic) => (isNullish(topic) ? [] : [topic].flat())),
          },
        ],
        fieldSelection: {
          log: [
            'Address',
            'Data',
            'Topic0',
            'Topic1',
            'Topic2',
            'Topic3',
            'BlockNumber',
            'TransactionHash',
            'LogIndex',
            'TransactionIndex',
          ],
          block: ['Timestamp'],
        },
      },
      {},
    );

    return eventResponse.data.map(formatEvent);
  }
}

const formatEvent = (event: Event): Log => {
  return {
    address: getAddress(event.log.address!),
    topics: event.log.topics.filter((topic: any) => !isNullish(topic)) as [topic0: Hex, ...rest: Hex[]],
    data: event.log.data as Hex,
    blockNumber: event.log.blockNumber as number,
    transactionHash: event.log.transactionHash as Hash,
    transactionIndex: event.log.transactionIndex as number,
    logIndex: event.log.logIndex as number,
    timestamp: event.block?.timestamp,
  };
};
