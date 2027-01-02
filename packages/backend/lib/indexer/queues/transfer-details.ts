import { findUnclassifiedTransferTransactions } from '@revoke.cash/core/indexer/transfer-details';
import { MINUTE } from '@revoke.cash/core/utils/time';
import type { Address, Hash } from 'viem';

export interface TransferDetailsJobData {
  chainId: number;
  transactionHash: Hash;
  source: 'events' | 'scheduler';
}

interface TransferDetailsQueue {
  getJobCounts(...types: Array<'wait' | 'delayed'>): Promise<Record<string, number>>;
  addBulk(
    jobs: Array<{
      name: string;
      data: TransferDetailsJobData;
      opts: { jobId: string; attempts: number; backoff: { type: 'exponential'; delay: number } };
    }>,
  ): Promise<unknown>;
}

export const TRANSFER_DETAILS_QUEUE_NAME = 'indexer_transfer_details';

export const transferDetailsJobId = (chainId: number, transactionHash: Hash): string =>
  `classify-transfers-${chainId}-${transactionHash.toLowerCase()}`;

const TRACE_JOB_OPTIONS = { attempts: 5, backoff: { type: 'exponential' as const, delay: 2 * MINUTE } };
const MAX_ENQUEUE_BATCH_SIZE = 5_000;
// Cap total wait+delayed jobs in Redis so a single heavy wallet cannot create a huge backlog that thrashes
// the limiter. At 5 traces/s and a 30m scheduler tick (~9,000 traces per provider), 10,000 keeps workers
// saturated while excess unclassified transfers stay in Postgres for the next scheduler tick.
const MAX_QUEUE_BACKLOG = 10_000;

export const enqueueUnclassifiedTransferTransactions = async (
  queue: TransferDetailsQueue,
  chainId: number,
  source: TransferDetailsJobData['source'],
  ownerAddress?: Address,
): Promise<number> => {
  const counts = await queue.getJobCounts('wait', 'delayed');
  const currentBacklog = (counts.wait ?? 0) + (counts.delayed ?? 0);
  const remainingCapacity = MAX_QUEUE_BACKLOG - currentBacklog;
  if (remainingCapacity <= 0) return 0;

  const limit = Math.min(MAX_ENQUEUE_BATCH_SIZE, remainingCapacity);
  const transactionHashes = await findUnclassifiedTransferTransactions(chainId, { ownerAddress, limit });
  if (transactionHashes.length === 0) return 0;

  await queue.addBulk(
    transactionHashes.map((transactionHash) => ({
      name: 'classify',
      data: { chainId, transactionHash, source },
      opts: { jobId: transferDetailsJobId(chainId, transactionHash), ...TRACE_JOB_OPTIONS },
    })),
  );

  return transactionHashes.length;
};
