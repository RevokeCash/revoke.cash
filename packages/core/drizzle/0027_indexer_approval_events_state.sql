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
DELETE FROM "indexer"."transfer_details" WHERE "chain_id" IN (8822, 685689);
