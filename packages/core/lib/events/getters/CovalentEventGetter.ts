import { splitBlockRangeInChunks } from '@revoke.cash/core/blocks';
import type { Filter, Log } from '@revoke.cash/core/events';
import { EventLogsUnavailableError, LatestBlockUnavailableError } from '@revoke.cash/core/events/errors';
import { getFilterTopic0s } from '@revoke.cash/core/events/utils';
import ky from '@revoke.cash/core/ky';
import { RequestQueue } from '@revoke.cash/core/request-queue';
import { isNullish } from '@revoke.cash/core/utils';
import { isRateLimitError, parseErrorMessage } from '@revoke.cash/core/utils/errors';
import { getAddress } from 'viem';
import type { EventGetter } from './EventGetter';

export class CovalentEventGetter implements EventGetter {
  private queue: RequestQueue;

  constructor(
    private apiKey?: string,
    // Covalent's free tier API has a rate limit of 5 requests per second, which we underestimate to be safe
    intervalCap: number = 4,
  ) {
    this.queue = new RequestQueue(`covalent:${apiKey}`, { interval: 1000, intervalCap });
  }

  async getLatestBlock(chainId: number): Promise<number> {
    if (!this.apiKey) throw new Error('Covalent API key is not set');

    // Covalent removed their "latest block" API, so now we have to get status for *ALL* chains instead

    const apiUrl = `https://api.covalenthq.com/v1/chains/status/`;
    const headers = this.getHeaders();
    const result = await this.queue.add(() => ky.get(apiUrl, { headers, retry: 3, timeout: false }).json<any>());

    const chainStatus = result?.data?.items?.find((chain: any) => Number(chain.chain_id) === chainId);
    const blockNumber = chainStatus?.synced_block_height;

    if (!blockNumber) {
      console.log('chainStatus:', chainStatus);
      throw new LatestBlockUnavailableError(chainId);
    }

    // Covalent might still have slight delay so we subtract 20 to be safe
    return blockNumber - 20;
  }

  async getEvents(chainId: number, filter: Filter): Promise<Log[]> {
    if (!this.apiKey) throw new Error('Covalent API key is not set');

    const { topics, fromBlock, toBlock } = filter;
    const blockRangeChunks = splitBlockRangeInChunks([[fromBlock, toBlock]], 1e6);

    const results = await Promise.all(
      blockRangeChunks.map(([from, to]) => this.getEventsInChunk(chainId, from, to, topics)),
    );

    return filterLogs(results.flat(), filter);
  }

  private async getEventsInChunk(
    chainId: number,
    fromBlock: number,
    toBlock: number,
    topics: Filter['topics'],
  ): Promise<Log[]> {
    const [mainTopic, ...secondaryTopics] = topics.filter((topic) => !isNullish(topic));
    // Covalent takes a comma-separated list of topics in the URL path, so a list of topic0s is passed through
    const apiUrl = `https://api.covalenthq.com/v1/${chainId}/events/topics/${[mainTopic].flat().join(',')}/`;

    const searchParams = {
      'starting-block': fromBlock === 0 ? 'earliest' : fromBlock,
      'ending-block': toBlock,
      'page-size': 9999999,
      ...(secondaryTopics.length > 0 ? { 'secondary-topics': secondaryTopics.join(',') } : {}),
    };

    const headers = this.getHeaders();

    try {
      const result = await this.queue.add(() =>
        ky.get(apiUrl, { searchParams, headers, retry: 3, timeout: false }).json<any>(),
      );
      return result?.data?.items?.map(formatCovalentEvent) ?? [];
    } catch (e) {
      if (isRateLimitError(e)) {
        console.error('Covalent: Rate limit reached, retrying...');
        return this.getEventsInChunk(chainId, fromBlock, toBlock, topics);
      }

      throw new EventLogsUnavailableError(chainId, parseErrorMessage(e));
    }
  }

  private getHeaders(): Record<string, string> {
    return {
      Authorization: `Bearer ${this.apiKey}`,
    };
  }
}

const formatCovalentEvent = (covalentLog: any) => ({
  address: getAddress(covalentLog.sender_address),
  topics: covalentLog.raw_log_topics,
  data: covalentLog.raw_log_data ?? '0x',
  transactionHash: covalentLog.tx_hash,
  blockNumber: covalentLog.block_height,
  transactionIndex: covalentLog.tx_offset,
  logIndex: covalentLog.log_offset,
  timestamp: Math.floor(new Date(covalentLog.block_signed_at).getTime() / 1000),
});

const filterLogs = (logs: Log[], filter: Filter): Log[] => {
  const { address, fromBlock, toBlock } = filter;
  const topic0s = getFilterTopic0s(filter).map((topic0) => topic0.toLowerCase());
  const [, ...otherTopics] = filter.topics;
  const [topic1, topic2, topic3] = otherTopics.map((topic) => topic?.toLowerCase());

  const filteredLogs = logs.filter((event) => {
    if (fromBlock && event.blockNumber < fromBlock) return false;
    if (toBlock && event.blockNumber > toBlock) return false;
    if (address && event.address !== address) return false;
    if (topic0s.length > 0 && !topic0s.includes(event.topics[0])) return false;
    if (topic1 && event.topics[1] !== topic1) return false;
    if (topic2 && event.topics[2] !== topic2) return false;
    if (topic3 && event.topics[3] !== topic3) return false;
    return true;
  });

  return filteredLogs;
};
