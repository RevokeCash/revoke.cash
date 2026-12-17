import { StillIndexingError } from './errors';

export const INDEXER_WARM_THRESHOLD = 100_000;

interface IndexerBlockRangeParams {
  lastToBlock: number;
  headBlock: number;
  maxBlockRange?: number | null;
}

export const assertIndexerIsNotTooFarBehind = (params: IndexerBlockRangeParams): void => {
  if (indexerIsTooFarBehind(params)) {
    throw new StillIndexingError(params.lastToBlock, params.headBlock);
  }
};

export const indexerIsTooFarBehind = ({ lastToBlock, headBlock, maxBlockRange }: IndexerBlockRangeParams): boolean => {
  const blocksRemaining = headBlock - lastToBlock;
  return blocksRemaining > getIndexerWarmThreshold(maxBlockRange);
};

export const getIndexerWarmThreshold = (maxBlockRange?: number | null): number => {
  return Math.min(INDEXER_WARM_THRESHOLD, maxBlockRange ?? INDEXER_WARM_THRESHOLD);
};
