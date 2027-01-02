import { sql } from 'drizzle-orm';
import {
  bigint,
  boolean,
  index,
  integer,
  jsonb,
  numeric,
  pgSchema,
  primaryKey,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';
import type { Hash, Hex } from 'viem';
import { AllowanceType } from '../../allowances';
import type { RiskFactor } from '../../risk';
import { lowercaseAddress } from '../types/lowercase-address';

export const indexerSchema = pgSchema('indexer');

export const indexerAllowanceTypeEnum = indexerSchema.enum(
  'allowance_type',
  Object.values(AllowanceType) as [AllowanceType, ...AllowanceType[]],
);

export const indexerEventsState = indexerSchema.table(
  'events_state',
  {
    address: lowercaseAddress('address').notNull(),
    chainId: integer('chain_id').notNull(),
    lastScanAt: timestamp('last_scan_at', { withTimezone: true }),
    lastToBlock: bigint('last_to_block', { mode: 'number' }),
    lastObservedHeadBlock: bigint('last_observed_head_block', { mode: 'number' }),
    maxBlockRange: bigint('max_block_range', { mode: 'number' }),
    lastEventAt: timestamp('last_event_at', { withTimezone: true }),
    nextRunAt: timestamp('next_run_at', { withTimezone: true }).notNull().defaultNow(),
    consecutiveFailures: integer('consecutive_failures').notNull().default(0),
    lastError: text('last_error'),
    disabledAt: timestamp('disabled_at', { withTimezone: true }),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    primaryKey({ name: 'events_state_pkey', columns: [table.address, table.chainId] }),
    index('idx_events_state_next_run').on(table.nextRunAt).where(sql`${table.disabledAt} IS NULL`),
  ],
);

// Addresses without Premium are only scanned on demand, and only for approval events. Their scan state is kept apart
// from events_state, so that the scheduled indexer and its queries only see the addresses that it scans itself.
export const indexerApprovalEventsState = indexerSchema.table(
  'approval_events_state',
  {
    address: lowercaseAddress('address').notNull(),
    chainId: integer('chain_id').notNull(),
    lastToBlock: bigint('last_to_block', { mode: 'number' }).notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [primaryKey({ name: 'approval_events_state_pkey', columns: [table.address, table.chainId] })],
);

export const indexerBlockTimestamps = indexerSchema.table(
  'block_timestamps',
  {
    chainId: integer('chain_id').notNull(),
    blockNumber: bigint('block_number', { mode: 'number' }).notNull(),
    timestamp: bigint('timestamp', { mode: 'number' }).notNull(),
  },
  (table) => [primaryKey({ name: 'block_timestamps_pkey', columns: [table.chainId, table.blockNumber] })],
);

// Note that this table is partitioned by chain_id (LIST). Child partitions are created via a raw-SQL block in the
// migration, one per chain in ORDERED_CHAINS. Adding a new chain requires a one-line
// migration to create a new partition.
//
// Primary key includes chain_id because Postgres requires the partition key to be part of
// every unique constraint on a partitioned table.
export const indexerEvents = indexerSchema.table(
  'events',
  {
    chainId: integer('chain_id').notNull(),
    address: lowercaseAddress('address').notNull(),
    transactionHash: text('transaction_hash').notNull().$type<Hash>(),
    transactionIndex: integer('transaction_index').notNull(),
    logIndex: integer('log_index').notNull(),
    blockNumber: bigint('block_number', { mode: 'number' }).notNull(),
    topic0: text('topic0').notNull().$type<Hex>(),
    topic1: text('topic1').$type<Hex>(),
    topic2: text('topic2').$type<Hex>(),
    topic3: text('topic3').$type<Hex>(),
    data: text('data').notNull().$type<Hex>(),
    timestamp: bigint('timestamp', { mode: 'number' }),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    reorged: boolean('reorged').notNull().default(false),
    classifiedAt: timestamp('classified_at', { withTimezone: true }),
  },
  (table) => [
    primaryKey({
      name: 'events_pkey',
      columns: [table.chainId, table.transactionHash, table.logIndex],
    }),
    index('idx_events_address').on(table.chainId, table.address),
    index('idx_events_topic0').on(table.chainId, table.topic0),
    index('idx_events_topic1_block_number')
      .on(table.chainId, table.topic1, table.blockNumber)
      .where(sql`${table.topic1} IS NOT NULL`),
    index('idx_events_topic2').on(table.chainId, table.topic2).where(sql`${table.topic2} IS NOT NULL`),
    index('idx_events_topic3').on(table.chainId, table.topic3).where(sql`${table.topic3} IS NOT NULL`),
    index('idx_events_unresolved_timestamps')
      .on(table.chainId, table.blockNumber)
      .where(sql`${table.timestamp} IS NULL`),
    index('idx_events_unclassified_transfers')
      .on(table.chainId, table.topic1)
      .where(
        sql`${table.classifiedAt} IS NULL AND ${table.topic0} = '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef'`,
      ),
  ],
);

export const indexerTransferClassificationEnum = indexerSchema.enum('transfer_classification', [
  'approved',
  'direct',
  'signature_authorized',
  'other',
  'unknown',
]);

export const indexerTransferDetails = indexerSchema.table(
  'transfer_details',
  {
    chainId: integer('chain_id').notNull(),
    transactionHash: text('transaction_hash').notNull().$type<Hash>(),
    logIndex: integer('log_index').notNull(),
    spenderAddress: lowercaseAddress('spender_address'),
    permit2Address: lowercaseAddress('permit2_address'),
    selector: text('selector').$type<Hex>(),
    classification: indexerTransferClassificationEnum('classification'),
    error: text('error'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    primaryKey({
      name: 'transfer_details_pkey',
      columns: [table.chainId, table.transactionHash, table.logIndex],
    }),
    index('idx_transfer_details_resweep')
      .on(table.chainId, table.updatedAt)
      .where(sql`${table.classification} = 'unknown' AND ${table.error} LIKE 'trace failed: %'`),
  ],
);

export const indexerAllowanceState = indexerSchema.table(
  'allowance_state',
  {
    address: lowercaseAddress('address').notNull(),
    chainId: integer('chain_id').notNull(),
    computedAt: timestamp('computed_at', { withTimezone: true }),
    computedToBlock: bigint('computed_to_block', { mode: 'number' }),
    consecutiveFailures: integer('consecutive_failures').notNull().default(0),
    lastError: text('last_error'),
    lastEvaluatedAt: timestamp('last_evaluated_at', { withTimezone: true }),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    primaryKey({ name: 'allowance_state_pkey', columns: [table.address, table.chainId] }),
    index('idx_allowance_state_pending_eval')
      .on(table.chainId, table.computedAt)
      .where(sql`${table.computedAt} IS NOT NULL`),
  ],
);

export const indexerTokenStandardEnum = indexerSchema.enum('token_standard', ['erc20', 'erc721']);
export const indexerSpamReasonEnum = indexerSchema.enum('spam_reason', [
  'whois',
  'symbol',
  'bytecode',
  'airdrop',
  'balance',
]);

export const indexerTokenMetadata = indexerSchema.table(
  'token_metadata',
  {
    chainId: integer('chain_id').notNull(),
    tokenAddress: lowercaseAddress('token_address').notNull(),
    tokenStandard: indexerTokenStandardEnum('token_standard').notNull(),
    symbol: text('symbol'),
    decimals: integer('decimals'),
    totalSupply: numeric('total_supply', { mode: 'bigint' }),
    spamReason: indexerSpamReasonEnum('spam_reason'),
    enrichmentError: text('enrichment_error'),
    failedAttempts: integer('failed_attempts').notNull().default(0),
    enrichedAt: timestamp('enriched_at', { withTimezone: true }),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    primaryKey({ name: 'token_metadata_pkey', columns: [table.chainId, table.tokenAddress] }),
    // For periodic re-enrichment (find stale entries on a chain).
    index('idx_token_metadata_enriched_at').on(table.chainId, table.enrichedAt),
    // For the backstop scheduler (find never-enriched entries cheaply).
    index('idx_token_metadata_unenriched')
      .on(table.chainId, table.tokenAddress)
      .where(sql`${table.enrichedAt} IS NULL`),
  ],
);

// Results of revoke.cash's own spender checks (on-chain and Webacy). Names, curated risk, exploits and ScamSniffer
// come from labels.*.
export const indexerSpenderChecks = indexerSchema.table(
  'spender_checks',
  {
    chainId: integer('chain_id').notNull(),
    spenderAddress: lowercaseAddress('spender_address').notNull(),
    // On-chain check only: 'OpenSea (old)' or 'Scam Delegate'
    name: text('name'),
    riskFactors: jsonb('risk_factors').notNull().$type<RiskFactor[]>().default([]),
    enrichmentError: text('enrichment_error'),
    // True when observed in an indexed wallet's events; public-route lookups stay false so the hourly
    // scheduler does not re-check arbitrary addresses forever.
    observed: boolean('observed').notNull().default(false),
    enrichedAt: timestamp('enriched_at', { withTimezone: true }),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    primaryKey({ name: 'spender_checks_pkey', columns: [table.chainId, table.spenderAddress] }),
    index('idx_spender_checks_enriched_at').on(table.chainId, table.enrichedAt).where(sql`${table.observed} = true`),
    index('idx_spender_checks_unenriched')
      .on(table.chainId, table.spenderAddress)
      .where(sql`${table.observed} = true AND ${table.enrichedAt} IS NULL`),
  ],
);

export const indexerAllowances = indexerSchema.table(
  'allowances',
  {
    id: uuid('id').notNull().defaultRandom(),
    chainId: integer('chain_id').notNull(),
    address: lowercaseAddress('address').notNull(),
    tokenAddress: lowercaseAddress('token_address').notNull(),
    spenderAddress: lowercaseAddress('spender_address').notNull(),
    allowanceType: indexerAllowanceTypeEnum('allowance_type').notNull(),
    // Type-specific fields. Nullable because each row uses a subset depending on allowance_type.
    amount: numeric('amount', { mode: 'bigint' }), // erc20, permit2
    tokenId: numeric('token_id', { mode: 'bigint' }), // erc721_single
    approved: boolean('approved'), // erc721_all
    permit2Address: lowercaseAddress('permit2_address'), // permit2 (which Permit2 instance)
    expiration: bigint('expiration', { mode: 'number' }), // permit2 (unix seconds)
    // `lastUpdated` mirrors the existing `BaseAllowance.lastUpdated` shape (block + tx + timestamp)
    lastUpdatedBlock: bigint('last_updated_block', { mode: 'number' }).notNull(),
    lastUpdatedTxHash: text('last_updated_tx_hash').notNull().$type<Hash>(),
    lastUpdatedTimestamp: bigint('last_updated_timestamp', { mode: 'number' }).notNull(),
  },
  (table) => [
    primaryKey({ name: 'allowances_pkey', columns: [table.id] }),
    index('idx_allowances_address').on(table.address, table.chainId),
    index('idx_allowances_spender').on(table.spenderAddress, table.chainId),
    index('idx_allowances_token').on(table.tokenAddress, table.chainId),
  ],
);
