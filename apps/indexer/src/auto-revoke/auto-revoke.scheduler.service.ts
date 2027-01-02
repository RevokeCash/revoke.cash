import { InjectQueue } from '@nestjs/bullmq';
import { Injectable, Logger } from '@nestjs/common';
import { Interval } from '@nestjs/schedule';
import {
  AUTO_REVOKE_EVALUATE_QUEUE_NAME,
  type AutoRevokeEvaluateJobData,
  autoRevokeEvaluateJobId,
} from '@revoke.cash/backend/auto-revoke/evaluation-queue';
import {
  AUTO_REVOKE_EXECUTE_QUEUE_NAME,
  type AutoRevokeExecuteJobData,
  autoRevokeExecuteJobId,
} from '@revoke.cash/backend/auto-revoke/queue';
import {
  type Action,
  createMissingActions,
  findProcessableActions,
  unblockActions,
} from '@revoke.cash/core/auto-revoke/actions';
import { findPendingEvaluations } from '@revoke.cash/core/auto-revoke/evaluation';
import type { ExecutionLane } from '@revoke.cash/core/auto-revoke/execution/signer';
import type { AddressOnChain } from '@revoke.cash/core/types';
import { parseErrorMessage } from '@revoke.cash/core/utils/errors';
import { SECOND } from '@revoke.cash/core/utils/time';
import type { Queue } from 'bullmq';

const TICK_INTERVAL_MS = 30 * SECOND;
const BATCH_SIZE = 500;

@Injectable()
export class AutoRevokeSchedulerService {
  private readonly logger = new Logger(AutoRevokeSchedulerService.name);

  constructor(
    @InjectQueue(AUTO_REVOKE_EVALUATE_QUEUE_NAME) private readonly evaluateQueue: Queue<AutoRevokeEvaluateJobData>,
    @InjectQueue(AUTO_REVOKE_EXECUTE_QUEUE_NAME) private readonly executeQueue: Queue<AutoRevokeExecuteJobData>,
  ) {}

  @Interval(TICK_INTERVAL_MS)
  async tick(): Promise<void> {
    const pendingEvaluations = await findPendingEvaluations(BATCH_SIZE);
    const evaluateCounts = await this.enqueueEvaluateJobs(pendingEvaluations);

    const unblockedActions = await unblockActions(BATCH_SIZE);
    const createdActions = await createMissingActions(BATCH_SIZE);
    const processableActions = await findProcessableActions(BATCH_SIZE);

    const executeCounts = await this.enqueueExecuteJobs(processableActions);

    if (
      pendingEvaluations.length > 0 ||
      processableActions.length > 0 ||
      createdActions.length > 0 ||
      unblockedActions.length > 0
    ) {
      this.logger.log({
        event: 'auto_revoke_scheduler_tick_completed',
        outcome: 'completed',
        evaluateAdded: evaluateCounts.added,
        evaluateFailed: evaluateCounts.failed,
        unblockedActions: unblockedActions.length,
        createdActions: createdActions.length,
        executeAdded: executeCounts.added,
        executeFailed: executeCounts.failed,
      });
    }
  }

  // Adding with a deterministic jobId is a no-op when the job is already queued or running.
  private async enqueueEvaluateJobs(pending: AddressOnChain[]): Promise<{ added: number; failed: number }> {
    if (pending.length === 0) return { added: 0, failed: 0 };

    return this.evaluateQueue
      .addBulk(
        pending.map(({ address, chainId }) => ({
          name: 'evaluate',
          data: { address, chainId, reason: 'allowance_state_behind' as const },
          opts: { jobId: autoRevokeEvaluateJobId(chainId, address) },
        })),
      )
      .then(() => ({ added: pending.length, failed: 0 }))
      .catch((error) => {
        this.logger.warn({
          event: 'auto_revoke_evaluation_enqueue_failed',
          outcome: 'failed',
          count: pending.length,
          error: parseErrorMessage(error),
        });
        return { added: 0, failed: pending.length };
      });
  }

  // Adding with a deterministic jobId is a no-op when the job is already queued or running.
  private async enqueueExecuteJobs(actions: Action[]): Promise<{ added: number; failed: number }> {
    if (actions.length === 0) return { added: 0, failed: 0 };

    return this.executeQueue
      .addBulk(
        actions.map((action) => {
          const lane = getExecutionLaneHint(action);
          const priority = getLanePriority(lane);
          return {
            name: 'execute',
            data: { actionId: action.id, chainId: action.observation.chainId, lane },
            opts: { jobId: autoRevokeExecuteJobId(action.id), priority },
          };
        }),
      )
      .then(() => ({ added: actions.length, failed: 0 }))
      .catch((error) => {
        this.logger.warn({
          event: 'auto_revoke_execution_enqueue_failed',
          outcome: 'failed',
          count: actions.length,
          error: parseErrorMessage(error),
        });
        return { added: 0, failed: actions.length };
      });
  }
}

// The frozen trigger type is only a hint for lane-scoped serialization in the executor; the
// authoritative lane is picked at execution time from freshly re-derived urgency.
const getExecutionLaneHint = (action: Action): ExecutionLane =>
  action.observation.triggerType === 'exploit' ? 'urgent' : 'normal';

// Deprioritise normal jobs so urgent jobs jump ahead of a queued backlog. Urgent jobs are always
const getLanePriority = (lane: ExecutionLane): number | undefined => (lane === 'urgent' ? undefined : 10);
