-- Phase 4 contract migration of the label store
DROP TABLE "indexer"."spender_metadata" CASCADE;--> statement-breakpoint
ALTER TABLE "indexer"."token_metadata" DROP COLUMN "icon_url";--> statement-breakpoint

-- Removed chains: Abstract (2741) and ZetaChain (7000) on 2026-11-29

-- Dropping a partition also removes all events stored in it. IF EXISTS in case a partition
-- was already dropped manually.
DROP TABLE IF EXISTS "indexer_partitions"."events_2741";--> statement-breakpoint
DROP TABLE IF EXISTS "indexer_partitions"."events_7000";--> statement-breakpoint

-- Remove all remaining indexer state for these chains. indexer.spender_metadata is dropped above.
DELETE FROM "indexer"."events_state" WHERE "chain_id" IN (2741, 7000);--> statement-breakpoint
DELETE FROM "indexer"."block_timestamps" WHERE "chain_id" IN (2741, 7000);--> statement-breakpoint
DELETE FROM "indexer"."allowances" WHERE "chain_id" IN (2741, 7000);--> statement-breakpoint
DELETE FROM "indexer"."allowance_state" WHERE "chain_id" IN (2741, 7000);--> statement-breakpoint
DELETE FROM "indexer"."token_metadata" WHERE "chain_id" IN (2741, 7000);--> statement-breakpoint
DELETE FROM "indexer"."spender_checks" WHERE "chain_id" IN (2741, 7000);--> statement-breakpoint
DELETE FROM "indexer"."transfer_details" WHERE "chain_id" IN (2741, 7000);
