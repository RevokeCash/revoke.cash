import { MINUTE } from '@revoke.cash/core/utils/time';

// A misbehaving client sends many requests per second, so each event is logged at most once per minute per key and
// isolate (an isolate is one running copy of the Worker)
const LOG_INTERVAL_MS = MINUTE;
const MAX_TRACKED_KEYS = 10_000;
const lastLogTimes = new Map<string, number>();

export const logThrottled = (event: string, key: string, details: Record<string, unknown>) => {
  const throttleKey = `${event}:${key}`;
  const now = Date.now();
  if (now - (lastLogTimes.get(throttleKey) ?? 0) < LOG_INTERVAL_MS) return;

  if (lastLogTimes.size >= MAX_TRACKED_KEYS) lastLogTimes.clear();
  lastLogTimes.set(throttleKey, now);

  console.log(JSON.stringify({ event, key, ...details }));
};
