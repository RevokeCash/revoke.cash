ALTER TABLE "labels"."spenders" DROP CONSTRAINT "spenders_false_positive_sources";--> statement-breakpoint
ALTER TABLE "indexer"."spender_checks" ADD COLUMN "observed" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "indexer"."token_metadata" ADD COLUMN "failed_attempts" integer DEFAULT 0 NOT NULL;--> statement-breakpoint

-- Backfill `observed = true` for spenders currently present in `indexer.allowances` (fast compared to scanning
-- `indexer.events`) so the hourly spender scheduler continues refreshing active spenders immediately after deploy.
INSERT INTO "indexer"."spender_checks" ("chain_id", "spender_address", "observed")
SELECT DISTINCT "chain_id", "spender_address", true
FROM "indexer"."allowances"
WHERE "spender_address" <> '0x0000000000000000000000000000000000000000'
ON CONFLICT ("chain_id", "spender_address") DO UPDATE SET "observed" = true;--> statement-breakpoint

-- IF NOT EXISTS lets these indexes be pre-built CONCURRENTLY before deploy if needed.
CREATE INDEX IF NOT EXISTS "idx_allowance_state_pending_eval" ON "indexer"."allowance_state" USING btree ("chain_id","computed_at") WHERE "indexer"."allowance_state"."computed_at" IS NOT NULL;--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_spender_checks_enriched_at" ON "indexer"."spender_checks" USING btree ("chain_id","enriched_at") WHERE "indexer"."spender_checks"."observed" = true;--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_spender_checks_unenriched" ON "indexer"."spender_checks" USING btree ("chain_id","spender_address") WHERE "indexer"."spender_checks"."observed" = true AND "indexer"."spender_checks"."enriched_at" IS NULL;--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_transfer_details_resweep" ON "indexer"."transfer_details" USING btree ("chain_id","updated_at") WHERE "indexer"."transfer_details"."classification" = 'unknown' AND "indexer"."transfer_details"."error" LIKE 'trace failed: %';--> statement-breakpoint
ALTER TABLE "labels"."spenders" ADD CONSTRAINT "spenders_false_positive_sources" CHECK (jsonb_typeof("labels"."spenders"."false_positive_risk_factors") = 'array' AND jsonb_path_query_array("labels"."spenders"."false_positive_risk_factors", '$[*].source') <@ '["onchain","webacy","blockscout","chainpatrol"]'::jsonb);--> statement-breakpoint

-- Removed chain: TAC (239) on 2026-12-28

-- Dropping a partition also removes all events stored in it. IF EXISTS in case the partition
-- was already dropped manually.
DROP TABLE IF EXISTS "indexer_partitions"."events_239";--> statement-breakpoint

-- Remove all remaining indexer state for this chain.
DELETE FROM "indexer"."events_state" WHERE "chain_id" = 239;--> statement-breakpoint
DELETE FROM "indexer"."approval_events_state" WHERE "chain_id" = 239;--> statement-breakpoint
DELETE FROM "indexer"."block_timestamps" WHERE "chain_id" = 239;--> statement-breakpoint
DELETE FROM "indexer"."allowances" WHERE "chain_id" = 239;--> statement-breakpoint
DELETE FROM "indexer"."allowance_state" WHERE "chain_id" = 239;--> statement-breakpoint
DELETE FROM "indexer"."token_metadata" WHERE "chain_id" = 239;--> statement-breakpoint
DELETE FROM "indexer"."spender_checks" WHERE "chain_id" = 239;--> statement-breakpoint
DELETE FROM "indexer"."transfer_details" WHERE "chain_id" = 239;