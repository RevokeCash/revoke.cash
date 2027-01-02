import { ORDERED_CHAINS } from '@revoke.cash/core/chains';
import type { DatabaseWriter } from '@revoke.cash/core/db/client';
import { indexerAllowanceState, indexerEventsState } from '@revoke.cash/core/db/schema/indexer';
import { and, eq, inArray, isNotNull, isNull, notInArray, sql } from 'drizzle-orm';
import type { Address } from 'viem';

export const registerAddressForIndexing = async (writer: DatabaseWriter, address: Address): Promise<void> => {
  const rows = ORDERED_CHAINS.map((chainId) => ({ address, chainId }));
  await writer.insert(indexerEventsState).values(rows).onConflictDoNothing();
};

export const scheduleEventsReindex = async (
  writer: DatabaseWriter,
  addresses: Address[],
  chainIds: number[],
  runAt: Date = new Date(),
): Promise<void> => {
  if (addresses.length === 0 || chainIds.length === 0) return;

  await Promise.all([
    writer
      .update(indexerEventsState)
      .set({ nextRunAt: runAt })
      .where(and(inArray(indexerEventsState.address, addresses), inArray(indexerEventsState.chainId, chainIds))),
    // Also nudge allowance_state.computed_at so auto-revoke re-evaluates after rules/permission/exploit changes
    // even if the follow-up events scan finds zero new logs and advances computed_to_block inline.
    writer
      .update(indexerAllowanceState)
      .set({ computedAt: sql`GREATEST(${indexerAllowanceState.computedAt}, ${runAt}::timestamptz)` })
      .where(
        and(
          inArray(indexerAllowanceState.address, addresses),
          inArray(indexerAllowanceState.chainId, chainIds),
          isNotNull(indexerAllowanceState.computedAt),
        ),
      ),
  ]);
};

// Pauses all chains the address is registered on. An admin reset of the address runs the checks again, so an address
// that is still too busy gets paused again
export const disableIndexingForAddress = async (writer: DatabaseWriter, address: Address, reason: string) => {
  await writer
    .update(indexerEventsState)
    .set({ disabledAt: new Date(), lastError: reason })
    .where(and(eq(indexerEventsState.address, address), isNull(indexerEventsState.disabledAt)));
};

export const disableIndexingForRemovedChains = async (writer: DatabaseWriter): Promise<number> => {
  const result = await writer
    .update(indexerEventsState)
    .set({ disabledAt: new Date(), lastError: 'Chain has been removed from the chain config' })
    .where(and(isNull(indexerEventsState.disabledAt), notInArray(indexerEventsState.chainId, [...ORDERED_CHAINS])));

  return result.rowCount ?? 0;
};
