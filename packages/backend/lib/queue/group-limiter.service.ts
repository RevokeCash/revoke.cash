import { Inject, Injectable, Logger } from '@nestjs/common';
import { parseErrorMessage } from '@revoke.cash/core/utils/errors';
import { MINUTE } from '@revoke.cash/core/utils/time';
import Bottleneck from 'bottleneck';
import { DelayedError, type Job } from 'bullmq';
import type { Redis } from 'ioredis';
import { REDIS_CONNECTION } from '../redis/redis.module';

export const GROUP_LIMITER_OPTIONS = Symbol('GROUP_LIMITER_OPTIONS');

// 'drop' drops the job entirely, 'queue' keeps the job in-memory in bottleneck's queue, 'delay' delays the job using BullMQ's moveToDelayed method
export type OverflowBehavior = 'drop' | 'queue' | 'delay';

export interface GroupLimiterOptions {
  groupId: string;
  maxConcurrent: number;
  overflow: OverflowBehavior;
  minTime?: number;
  highWater?: number;
  delayBaseMs?: number;
  maxDelayMs?: number;
}

export const isGroupBusyError = (error: unknown): boolean =>
  error instanceof Bottleneck.BottleneckError && /dropped/i.test(error.message);

interface JobContext {
  job: Job;
  token: string | undefined;
}

@Injectable()
export class GroupLimiterService {
  private readonly logger = new Logger(GroupLimiterService.name);
  private readonly group: Bottleneck.Group;
  private readonly overflow: OverflowBehavior;
  private readonly delayBaseMs: number;
  private readonly maxDelayMs?: number;

  constructor(@Inject(REDIS_CONNECTION) redis: Redis, @Inject(GROUP_LIMITER_OPTIONS) options: GroupLimiterOptions) {
    const connection = new Bottleneck.IORedisConnection({ client: redis });
    this.overflow = options.overflow;
    this.delayBaseMs = options.delayBaseMs ?? 30_000;
    this.maxDelayMs = options.maxDelayMs;

    const rejectAtCapacity = options.overflow === 'drop' || options.overflow === 'delay';
    this.group = new Bottleneck.Group({
      maxConcurrent: options.maxConcurrent,
      minTime: options.minTime ?? 0,
      ...(rejectAtCapacity ? { highWater: options.highWater ?? 0, strategy: Bottleneck.strategy.OVERFLOW } : {}),
      datastore: 'ioredis',
      connection,
      timeout: 10 * MINUTE,
      id: options.groupId,
    });

    this.group.on('error', (error) => {
      this.logger.error({
        event: 'group_limiter_error',
        outcome: 'failed',
        error: parseErrorMessage(error),
        groupId: options.groupId,
      });
    });

    // If a limiter's Redis init fails (e.g. a settings hash without 'version'), every job on it fails with the init
    // error. Deleting the key removes the limiter and its Redis keys, so the next job creates a fresh limiter.
    this.group.on('created', (limiter, groupKey) => {
      limiter.ready().catch(() => this.group.deleteKey(groupKey));
    });
  }

  async runWithLimit<T>(groupKey: string | number, fn: () => Promise<T>): Promise<T | null>;
  async runWithLimit<T>(groupKey: string | number, fn: () => Promise<T>, jobContext: JobContext): Promise<T>;
  async runWithLimit<T>(groupKey: string | number, fn: () => Promise<T>, jobContext?: JobContext): Promise<T | null> {
    try {
      return await this.group.key(String(groupKey)).schedule(fn);
    } catch (error) {
      if (!isGroupBusyError(error)) throw error;

      if (this.overflow === 'queue') return null;

      if (this.overflow === 'delay') {
        if (!jobContext) {
          throw new Error(
            `GroupLimiterService configured with overflow='delay' but runWithLimit called without jobContext`,
          );
        }
        const delay = this.computeRetryDelayMs(jobContext.job.attemptsStarted);
        await jobContext.job.moveToDelayed(Date.now() + delay, jobContext.token);
        throw new DelayedError();
      }

      return null;
    }
  }

  private computeRetryDelayMs(attemptsStarted: number): number {
    if (!this.maxDelayMs) {
      return this.delayBaseMs + Math.random() * 5_000;
    }

    // Exponential backoff with equal jitter (50%-100% of the capped delay) driven by BullMQ's
    // attemptsStarted counter (incremented on every move-to-active with no extra Redis write).
    // Proportional jitter spreads large backlogs evenly across the window instead of waking up in bursts.
    const rejections = Math.max(0, attemptsStarted - 1);
    const cappedDelayMs = Math.min(this.delayBaseMs * 2 ** rejections, this.maxDelayMs);
    return cappedDelayMs * (0.5 + Math.random() * 0.5);
  }
}
