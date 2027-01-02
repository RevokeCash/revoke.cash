import { ADDRESS_ZERO, WEBACY_API_KEY } from '@revoke.cash/core/constants';
import { type DatabaseWriter, getDb } from '@revoke.cash/core/db/client';
import { indexerSpenderChecks } from '@revoke.cash/core/db/schema/indexer';
import { lowercaseAddressArray } from '@revoke.cash/core/db/types/lowercase-address';
import {
  getRiskFactorKey,
  type MergedSpenderMetadata,
  mergeSpenderRows,
  type SpenderCheck,
} from '@revoke.cash/core/labels/merge';
import { getSpenderRows } from '@revoke.cash/core/labels/spenders';
import type { RiskFactor } from '@revoke.cash/core/risk';
import { chunkArray, deduplicateArray, isNullish } from '@revoke.cash/core/utils';
import { parseErrorMessage } from '@revoke.cash/core/utils/errors';
import { mapAsyncBounded } from '@revoke.cash/core/utils/promises';
import { DAY } from '@revoke.cash/core/utils/time';
import type { SpenderData } from '@revoke.cash/core/whois';
import { BlockscoutSpenderCheck } from '@revoke.cash/core/whois/spender/risk/BlockscoutSpenderCheck';
import { OnchainSpenderCheck } from '@revoke.cash/core/whois/spender/risk/OnchainSpenderCheck';
import { WebacySpenderCheck } from '@revoke.cash/core/whois/spender/risk/WebacySpenderCheck';
import { and, eq, isNull, lt, ne, or, sql } from 'drizzle-orm';
import { type Address, getAddress } from 'viem';

// Only revoke.cash's own checks. Curated names and risk, exploits and ScamSniffer are labels.* rows, joined at read time.
const SPENDER_CHECKS = [
  new OnchainSpenderCheck(),
  new WebacySpenderCheck(WEBACY_API_KEY),
  new BlockscoutSpenderCheck(),
];

export const SPENDER_METADATA_STALE_AFTER_MS = 1 * DAY;

export const isSpenderMetadataFresh = (metadata?: MergedSpenderMetadata): boolean => {
  if (isNullish(metadata?.enrichedAt)) return false;
  return metadata.enrichedAt.getTime() >= Date.now() - SPENDER_METADATA_STALE_AFTER_MS;
};

export type SpenderMetadataByAddress = Map<Address, MergedSpenderMetadata>;

export interface SpenderEnrichmentResult {
  durationMs: number;
  outcome: 'enriched' | 'error';
}

const SEED_CHUNK_SIZE = 1_000;

export const seedObservedSpenderChecks = async (
  writer: DatabaseWriter,
  chainId: number,
  spenderAddresses: readonly Address[],
): Promise<void> => {
  const nonZeroSpenders = deduplicateArray(spenderAddresses.filter((spender) => spender !== ADDRESS_ZERO));
  if (nonZeroSpenders.length === 0) return;

  const rows = nonZeroSpenders.map((spenderAddress) => ({ chainId, spenderAddress, observed: true }));
  const chunks = chunkArray(rows, SEED_CHUNK_SIZE);
  await Promise.all(
    chunks.map((chunk) =>
      writer
        .insert(indexerSpenderChecks)
        .values(chunk)
        .onConflictDoUpdate({
          target: [indexerSpenderChecks.chainId, indexerSpenderChecks.spenderAddress],
          set: { observed: true },
          setWhere: eq(indexerSpenderChecks.observed, false),
        }),
    ),
  );
};

export interface UnenrichedSpendersQuery {
  chainId: number;
  spenderAddresses?: readonly Address[];
  staleBefore?: Date;
  limit?: number | null;
}

export const enrichSpender = async (chainId: number, spenderAddress: Address): Promise<SpenderEnrichmentResult> => {
  const start = Date.now();
  const db = getDb();

  try {
    const { name, riskFactors } = await checkSpender(spenderAddress, chainId);

    await upsertSpenderCheck(db, chainId, spenderAddress, { name, riskFactors, enrichmentError: null });

    return { durationMs: Date.now() - start, outcome: 'enriched' };
  } catch (error) {
    await upsertSpenderCheck(db, chainId, spenderAddress, {
      enrichmentError: parseErrorMessage(error),
    });

    return { durationMs: Date.now() - start, outcome: 'error' };
  }
};

// A rejected or empty check adds nothing. The first check that sets a name wins, so the on-chain names (OpenSea (old),
// Scam Delegate) beat the Blockscout names.
const checkSpender = async (
  spenderAddress: Address,
  chainId: number,
): Promise<Pick<SpenderCheck, 'name' | 'riskFactors'>> => {
  const settlements = await Promise.allSettled(
    SPENDER_CHECKS.map((check) => check.getSpenderData(spenderAddress, chainId)),
  );

  const results = settlements.flatMap((settlement) =>
    settlement.status === 'fulfilled' && settlement.value ? [settlement.value] : [],
  );

  return {
    name: results.find((result) => !isNullish(result.name))?.name ?? null,
    riskFactors: deduplicateArray(
      results.flatMap((result) => result.riskFactors ?? []),
      getRiskFactorKey,
    ),
  };
};

export const findUnenrichedSpenders = async (params: UnenrichedSpendersQuery): Promise<Address[]> => {
  const { chainId, spenderAddresses, staleBefore } = params;
  if (spenderAddresses && spenderAddresses.length === 0) return [];

  const limit = params.limit === undefined ? 500 : params.limit;
  const db = getDb();

  const matchesSpenderAddresses = spenderAddresses
    ? sql`${indexerSpenderChecks.spenderAddress} = any(${sql.param(spenderAddresses, lowercaseAddressArray)}::text[])`
    : undefined;

  const query = db
    .select({ spenderAddress: indexerSpenderChecks.spenderAddress })
    .from(indexerSpenderChecks)
    .where(
      and(
        eq(indexerSpenderChecks.chainId, chainId),
        eq(indexerSpenderChecks.observed, true),
        ne(indexerSpenderChecks.spenderAddress, ADDRESS_ZERO),
        matchesSpenderAddresses,
        or(
          isNull(indexerSpenderChecks.enrichedAt),
          !isNullish(staleBefore) ? lt(indexerSpenderChecks.enrichedAt, staleBefore) : undefined,
        ),
      ),
    );

  const rows = isNullish(limit) ? await query : await query.limit(limit);

  return rows.map((row) => getAddress(row.spenderAddress));
};

// One statement for the check rows, labels, exploits and ScamSniffer, merged per spender
export const getCachedSpenderMetadata = async (
  chainId: number,
  spenderAddresses: readonly Address[],
): Promise<SpenderMetadataByAddress> => {
  const rowsBySpender = await getSpenderRows(chainId, spenderAddresses);

  return new Map([...rowsBySpender].map(([spenderAddress, rows]) => [spenderAddress, mergeSpenderRows(rows)]));
};

export const getCompleteSpenderMetadata = async (
  chainId: number,
  spenderAddresses: readonly Address[],
): Promise<SpenderMetadataByAddress> => {
  const metadataBySpender = await getCachedSpenderMetadata(chainId, spenderAddresses);
  const missingSpenders = spenderAddresses.filter((spender) => isNullish(metadataBySpender.get(spender)?.enrichedAt));

  if (missingSpenders.length === 0) return metadataBySpender;

  await mapAsyncBounded(missingSpenders, 10, (spender) => enrichSpender(chainId, spender));
  return getCachedSpenderMetadata(chainId, spenderAddresses);
};

export const serializeSpenderMetadata = (metadata?: MergedSpenderMetadata): SpenderData | undefined => {
  if (isNullish(metadata?.enrichedAt)) return undefined;

  return {
    name: metadata.name ?? undefined,
    riskFactors: metadata.riskFactors,
  };
};

type UpsertValues = Partial<{
  name: string | null;
  riskFactors: RiskFactor[];
  enrichmentError: string | null;
}>;

const upsertSpenderCheck = async (
  writer: DatabaseWriter,
  chainId: number,
  spenderAddress: Address,
  values: UpsertValues,
): Promise<void> => {
  const enrichedAt = new Date();

  await writer
    .insert(indexerSpenderChecks)
    .values({ chainId, spenderAddress, enrichedAt, ...values })
    .onConflictDoUpdate({
      target: [indexerSpenderChecks.chainId, indexerSpenderChecks.spenderAddress],
      set: { enrichedAt, ...values },
    });
};
