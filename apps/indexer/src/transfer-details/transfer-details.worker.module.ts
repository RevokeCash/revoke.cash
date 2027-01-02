import { Module } from '@nestjs/common';
import { TRANSFER_DETAILS_QUEUE_NAME } from '@revoke.cash/backend/indexer/queues/transfer-details';
import { QueueModule } from '@revoke.cash/backend/queue/queue.module';
import { MINUTE } from '@revoke.cash/core/utils/time';
import { TransferDetailsWorker } from './transfer-details.worker';

@Module({
  imports: [
    // minTime is set to 200ms to budget max 5 trace starts per second per provider (e.g. Alchemy). highWater: 5 lets
    // a small burst wait smoothly for its 200ms slot, while rejected jobs back off exponentially with equal jitter
    // (2-4s on first rejection up to 2.5-5m) so large backlogs drain smoothly without thundering herds or Redis thrash.
    // The v2 groupId ensures existing Redis limiter hashes pick up highWater: 5.
    QueueModule.register({
      name: TRANSFER_DETAILS_QUEUE_NAME,
      limiter: {
        groupId: 'indexer-transfer-details-trace-v2',
        maxConcurrent: 50,
        overflow: 'delay',
        minTime: 200,
        highWater: 5,
        delayBaseMs: 4_000,
        maxDelayMs: 5 * MINUTE,
      },
    }),
  ],
  providers: [TransferDetailsWorker],
})
export class TransferDetailsWorkerModule {}
