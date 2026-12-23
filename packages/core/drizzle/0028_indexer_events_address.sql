-- The token standard check reads all events of one token address. Without an index on the address, each check read
-- its whole chain partition (Polygon: 3M rows, 1.8 GB), and the indexer runs this check for every token once a day.
-- The new index can be built first without blocking writes (CREATE INDEX CONCURRENTLY per partition, then ATTACH);
-- IF NOT EXISTS makes this statement a no-op in that case.
CREATE INDEX IF NOT EXISTS "idx_events_address" ON "indexer"."events" USING btree ("chain_id","address");
