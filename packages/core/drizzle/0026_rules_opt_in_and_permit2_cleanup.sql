-- Fixes for the security disclosure of 2026-11-05

-- Members of an Ultimate subscription used to get the rules of their oldest active Ultimate subscription when they had
-- not chosen a rules source. Members now use their own rules until they opt in, because the owner can add any address
-- without its consent. To keep the rules of current members the same, we opt them in to the subscription whose rules
-- they use today. Owners are skipped, because they use the rules of their own subscription.

-- Every active Ultimate subscription gets a rules row to point to. The column defaults are the same as DEFAULT_RULES.
INSERT INTO "auto_revoke"."rules" ("type", "subscription_id")
SELECT 'subscription', "subscription"."id"
FROM "premium"."subscriptions" "subscription"
JOIN "premium"."plans" "plan" ON "plan"."id" = "subscription"."plan_id" AND "plan"."version" = "subscription"."plan_version"
WHERE "plan"."tier" = 'ultimate' AND "subscription"."starts_at" <= now() AND "subscription"."ends_at" > now()
ON CONFLICT DO NOTHING;--> statement-breakpoint

INSERT INTO "auto_revoke"."rules" (
  "type",
  "address",
  "active_rules_id",
  "risk_detection_enabled",
  "risk_sensitivity",
  "stale_approval_enabled",
  "stale_approval_threshold_days"
)
SELECT DISTINCT ON ("member"."address")
  'address',
  "member"."address",
  "subscription_rules"."id",
  "subscription_rules"."risk_detection_enabled",
  "subscription_rules"."risk_sensitivity",
  "subscription_rules"."stale_approval_enabled",
  "subscription_rules"."stale_approval_threshold_days"
FROM "premium"."subscription_addresses" "member"
JOIN "premium"."subscriptions" "subscription" ON "subscription"."id" = "member"."subscription_id"
JOIN "premium"."plans" "plan" ON "plan"."id" = "subscription"."plan_id" AND "plan"."version" = "subscription"."plan_version"
JOIN "auto_revoke"."rules" "subscription_rules" ON "subscription_rules"."subscription_id" = "subscription"."id"
WHERE "plan"."tier" = 'ultimate' AND "subscription"."starts_at" <= now() AND "subscription"."ends_at" > now()
  AND NOT EXISTS (
    SELECT 1 FROM "auto_revoke"."rules" "address_rules" WHERE "address_rules"."address" = "member"."address"
  )
  AND NOT EXISTS (
    SELECT 1
    FROM "premium"."subscription_addresses" "owned_member"
    JOIN "premium"."subscriptions" "owned" ON "owned"."id" = "owned_member"."subscription_id"
    JOIN "premium"."plans" "owned_plan" ON "owned_plan"."id" = "owned"."plan_id" AND "owned_plan"."version" = "owned"."plan_version"
    WHERE "owned_member"."address" = "member"."address"
      AND "owned"."owner_address" = "member"."address"
      AND "owned_plan"."tier" = 'ultimate'
      AND "owned"."starts_at" <= now()
      AND "owned"."ends_at" > now()
  )
ORDER BY "member"."address", "subscription"."starts_at", "subscription"."id"
ON CONFLICT DO NOTHING;--> statement-breakpoint

-- Any contract can emit Permit2 events. We now only accept them from known Permit2 deployments (canonical Permit2 and
-- PERMIT2_ALTERNATIVE_ADDRESSES in lib/allowances/permit2.ts), so we remove allowances that came from other contracts.
DELETE FROM "indexer"."allowances"
WHERE "allowance_type" = 'permit2'
  AND (
    "permit2_address" IS NULL
    OR (
      "permit2_address" <> '0x000000000022d473030f116ddee9f6b43ac78ba3'
      AND ("chain_id", "permit2_address") NOT IN (
        (1, '0x31c2f6fcff4f8759b3bd5bf0e1084a055615c768'),
        (10, '0x494bbd8a3302aca833d307d11838f18dbada9c25'),
        (14, '0xb952578f3520ee8ea45b7914994dcf4702cee578'),
        (14, '0xbbeb21bad924f2b4c5ff4c3eb209112a04090838'),
        (19, '0xb6b81f5d4e75c1341ee80d80a52e0623b5986141'),
        (30, '0xfcf5986450e4a014ffe7ad4ae24921b589d039b5'),
        (40, '0xb952578f3520ee8ea45b7914994dcf4702cee578'),
        (50, '0x941acf4e2df51bf43c3c4167631dbefa268bc9d7'),
        (50, '0xb952578f3520ee8ea45b7914994dcf4702cee578'),
        (56, '0x31c2f6fcff4f8759b3bd5bf0e1084a055615c768'),
        (143, '0xdca6dd86a5e305db99a15eaeb2a6ecfc7f579778'),
        (146, '0x97d143ef1223e90ce50b5910ea5aacabfe4e1152'),
        (146, '0xb952578f3520ee8ea45b7914994dcf4702cee578'),
        (169, '0x83986ff655a54ee061f6b7f476b92f4fed111b93'),
        (204, '0x31c2f6fcff4f8759b3bd5bf0e1084a055615c768'),
        (232, '0x0000000000225e31d15943971f47ad3022f714fa'),
        (288, '0xf80c91442d3ef66632958c0d395667075fc82fb0'),
        (324, '0x0000000000225e31d15943971f47ad3022f714fa'),
        (324, '0x686fd50007eaa636f01154d660b96110b6bfe351'),
        (369, '0x97d143ef1223e90ce50b5910ea5aacabfe4e1152'),
        (1329, '0xb952578f3520ee8ea45b7914994dcf4702cee578'),
        (1868, '0x30b6c47454017bc68fa8a5f326db6c022a14a430'),
        (2020, '0x771ca29e483df5447e20a89e0f00e1daf09ef534'),
        (4326, '0x56783fbf77a33871892a2d66337677555714ffbb'),
        (4663, '0x31c2f6fcff4f8759b3bd5bf0e1084a055615c768'),
        (5000, '0x5d6b0f5335ec95cd2ab7e52f2a0750dd86502435'),
        (5042, '0x31c2f6fcff4f8759b3bd5bf0e1084a055615c768'),
        (8453, '0x31c2f6fcff4f8759b3bd5bf0e1084a055615c768'),
        (8453, '0x494bbd8a3302aca833d307d11838f18dbada9c25'),
        (8453, '0x97d143ef1223e90ce50b5910ea5aacabfe4e1152'),
        (8822, '0x8d8b490fce6ca1a31752e7cfafa954bf30eb7ee2'),
        (34443, '0x82c748d61d18b85cf15df286b100b887ee4739ef'),
        (42161, '0x31c2f6fcff4f8759b3bd5bf0e1084a055615c768'),
        (42793, '0xb952578f3520ee8ea45b7914994dcf4702cee578'),
        (43111, '0x82c748d61d18b85cf15df286b100b887ee4739ef'),
        (43111, '0xb952578f3520ee8ea45b7914994dcf4702cee578'),
        (57073, '0x494bbd8a3302aca833d307d11838f18dbada9c25'),
        (59144, '0x31c2f6fcff4f8759b3bd5bf0e1084a055615c768'),
        (60808, '0xcbe9be2c87b24b063a21369b6ab0aa9f149c598f'),
        (88888, '0x29e19383286bb6f1c11c9052662eed93c5258d30'),
        (88888, '0x791d9b37fce004ccc708ce9729a952d997f82789'),
        (167000, '0x1b35fba9357fd9bda7ed0429c8bbabe1e8cc88fc'),
        (202555, '0x2e1987f680fd7bc8b33d3bf94f12b988a0b50034'),
        (534352, '0x31c2f6fcff4f8759b3bd5bf0e1084a055615c768')
      )
    )
  );
