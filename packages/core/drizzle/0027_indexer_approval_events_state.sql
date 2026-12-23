CREATE TABLE "indexer"."approval_events_state" (
	"address" text NOT NULL,
	"chain_id" integer NOT NULL,
	"last_to_block" bigint NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "approval_events_state_pkey" PRIMARY KEY("address","chain_id")
);
--> statement-breakpoint

-- Removed chains: IOTA EVM (8822) and Gensyn (685689) on 2026-12-17

-- Dropping a partition also removes all events stored in it. IF EXISTS in case a partition
-- was already dropped manually.
DROP TABLE IF EXISTS "indexer_partitions"."events_8822";--> statement-breakpoint
DROP TABLE IF EXISTS "indexer_partitions"."events_685689";--> statement-breakpoint

-- Remove all remaining indexer state for these chains.
DELETE FROM "indexer"."events_state" WHERE "chain_id" IN (8822, 685689);--> statement-breakpoint
DELETE FROM "indexer"."block_timestamps" WHERE "chain_id" IN (8822, 685689);--> statement-breakpoint
DELETE FROM "indexer"."allowances" WHERE "chain_id" IN (8822, 685689);--> statement-breakpoint
DELETE FROM "indexer"."allowance_state" WHERE "chain_id" IN (8822, 685689);--> statement-breakpoint
DELETE FROM "indexer"."token_metadata" WHERE "chain_id" IN (8822, 685689);--> statement-breakpoint
DELETE FROM "indexer"."spender_checks" WHERE "chain_id" IN (8822, 685689);--> statement-breakpoint
DELETE FROM "indexer"."transfer_details" WHERE "chain_id" IN (8822, 685689);--> statement-breakpoint

-- The token standard check reads all events of one token address. Without an index on the address, each check read
-- its whole chain partition (Polygon: 3M rows, 1.8 GB), and the indexer runs this check for every token once a day.
-- The new index can be built first without blocking writes (CREATE INDEX CONCURRENTLY per partition, then ATTACH);
-- IF NOT EXISTS makes this statement a no-op in that case.
CREATE INDEX IF NOT EXISTS "idx_events_address" ON "indexer"."events" USING btree ("chain_id","address");
