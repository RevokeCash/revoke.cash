import PQueue from 'p-queue';
import { delay } from '.';

export const withFallback = async <T>(promise: Promise<T>, fallback: T): Promise<T> => {
  try {
    const res = await promise;
    if (res === undefined) return fallback;
    if (typeof res === 'string' && res.trim() === '') return fallback;
    return res;
  } catch {
    return fallback;
  }
};

export const filterAsync = async <T>(
  arrPromise: readonly T[] | Promise<readonly T[]>,
  predicate: (entry: T) => Promise<boolean>,
) => {
  const arr = await arrPromise;
  const results = await Promise.all(arr.map(predicate));
  return arr.filter((_v, index) => results[index]);
};

export const mapAsync = async <T, U>(
  arrPromise: readonly T[] | Promise<readonly T[]>,
  mapper: (entry: T) => Promise<U>,
) => {
  const arr = await arrPromise;
  return Promise.all(arr.map(mapper));
};

export const mapAsyncSequential = async <T, U>(
  arrPromise: readonly T[] | Promise<readonly T[]>,
  mapper: (entry: T) => Promise<U>,
): Promise<U[]> => {
  const arr = await arrPromise;
  const results: U[] = [];
  for (const entry of arr) {
    results.push(await mapper(entry));
  }
  return results;
};

export const mapAsyncBounded = async <T, U>(
  arrPromise: readonly T[] | Promise<readonly T[]>,
  concurrency: number,
  mapper: (entry: T) => Promise<U>,
): Promise<U[]> => {
  const arr = await arrPromise;
  const queue = new PQueue({ concurrency });
  return queue.addAll(arr.map((entry) => () => mapper(entry)));
};

export const withTimeout = async <T>(promise: Promise<T>, ms: number, timeoutMessage: string): Promise<T> => {
  const timeoutHandle: { id?: ReturnType<typeof setTimeout> } = {};
  const timeoutPromise = new Promise<never>((_, reject) => {
    timeoutHandle.id = setTimeout(() => reject(new Error(timeoutMessage)), ms);
  });

  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    clearTimeout(timeoutHandle.id);
  }
};

export const withRetry = async <T>(
  operation: () => Promise<T>,
  options: { retries: number; delayMs: number; shouldRetry?: (error: unknown) => boolean },
): Promise<T> => {
  try {
    return await operation();
  } catch (error) {
    if (options.retries <= 0) throw error;
    if (options.shouldRetry && !options.shouldRetry(error)) throw error;

    await delay(options.delayMs);
    return withRetry(operation, { ...options, retries: options.retries - 1 });
  }
};
