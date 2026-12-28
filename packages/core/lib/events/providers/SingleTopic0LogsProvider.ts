import type { Filter, Log } from '@revoke.cash/core/events';
import { splitFilterByTopic0 } from '@revoke.cash/core/events/utils';
import { mapAsync, mapAsyncSequential } from '@revoke.cash/core/utils/promises';
import type { LogsProvider } from './LogsProvider';

export interface SingleTopic0Options {
  sequential?: boolean;
}

// For log sources that cannot take a list of topic0s (explorer APIs): a filter with a list becomes one request per
// topic0. This provider must be the outermost one, so that every topic0 gets its own request timeout and its own block
// range splitting. If the split happened below those, one topic0 with many logs would repeat the requests of all other
// topic0s for every block range.
export class SingleTopic0LogsProvider implements LogsProvider {
  constructor(
    private underlyingProvider: LogsProvider,
    private options: SingleTopic0Options = {},
  ) {}

  get chainId(): number {
    return this.underlyingProvider.chainId;
  }

  async getLatestBlock(): Promise<number> {
    return this.underlyingProvider.getLatestBlock();
  }

  async getLogs(filter: Filter): Promise<Log[]> {
    const singleTopic0Filters = splitFilterByTopic0(filter);
    const mapFilters = this.options.sequential ? mapAsyncSequential : mapAsync;
    const logsByTopic0 = await mapFilters(singleTopic0Filters, (singleTopic0Filter) =>
      this.underlyingProvider.getLogs(singleTopic0Filter),
    );

    return logsByTopic0.flat();
  }
}
