// Pure audit action definitions with no database imports, so client components can import them.
import type { AutoRevokeRules } from '@revoke.cash/core/auto-revoke/evaluation/rules';
import type { SpenderLabelWithRole, TokenLabel } from '@revoke.cash/core/labels/merge';
import type { ProcessRefundOutcome } from '@revoke.cash/core/premium/refunds';

// Each entry maps an audit action to the details stored in its jsonb column. Identifying context
// (actor, target address, subscription, chain) lives in dedicated columns, so details only carry
// what is specific to the action.
export interface AuditActionDetails {
  signed_in: Record<string, never>;
  payment_created: { paymentId: string; planId: string; tokenSymbol: string; amountUsdCents: number };
  refund_requested: { refundRequestId: string; paymentId: string };
  subscription_address_added: Record<string, never>;
  subscription_address_removed: Record<string, never>;
  auto_revoke_permission_granted: { permissionId: string; expiresAt: string };
  auto_revoke_permission_revoked: Record<string, never>;
  auto_revoke_permissions_synced: { syncedChainIds: number[]; revokedChainIds: number[] };
  auto_revoke_rules_updated: Partial<AutoRevokeRules>;
  auto_revoke_subscription_rules_updated: Partial<AutoRevokeRules>;
  auto_revoke_rules_source_switched: { subscriptionId: string | null };
  admin_refund_processed: { refundRequestId: string; refundTxHash: string; outcome: ProcessRefundOutcome };
  admin_refund_dismissed: { refundRequestId: string };
  // No longer written: kept so that the events recorded before the reconcile action was removed still show
  admin_payment_reconciled: { paymentId: string; status: string };
  admin_unmatched_transfer_dismissed: { unmatchedTransferId: string; transactionHash: string; note: string | null };
  admin_subscription_granted: { paymentId: string; planId: string; durationDays: number; reason: string | null };
  admin_subscription_rebuilt: Record<string, never>;
  admin_indexing_reset: { resetChainCount: number };
  admin_chain_indexing_reset: { resetAddressCount: number };
  admin_auto_revoke_action_retried: { actionId: string };
  admin_impersonation_started: Record<string, never>;
  admin_spender_label_changed: {
    before: SpenderLabelAuditValues | null;
    after: SpenderLabelAuditValues | null;
    reason: string;
  };
  admin_token_label_changed: {
    before: TokenLabelAuditValues | null;
    after: TokenLabelAuditValues | null;
    reason: string;
  };
  admin_exploit_changed: {
    slug: string;
    reason: string;
    before: ExploitAuditValues | null;
    after: ExploitAuditValues | null;
  };
}

// falsePositiveRiskFactors is missing from the events that were written before it existed
export type SpenderLabelAuditValues = Pick<SpenderLabelWithRole, 'name' | 'contractRole' | 'riskFactors'> &
  Partial<Pick<SpenderLabelWithRole, 'falsePositiveRiskFactors'>>;

export type TokenLabelAuditValues = Pick<TokenLabel, 'symbol' | 'decimals' | 'logoUrl' | 'isSpam' | 'note'>;

// The addresses stay in approval-exploit-list's git history
export interface ExploitAuditValues {
  fixed: boolean;
  addressCount: number;
}

export type AuditAction = keyof AuditActionDetails;
export type AuditEventDetails = AuditActionDetails[AuditAction];

export const AUDIT_ACTIONS = [
  'signed_in',
  'payment_created',
  'refund_requested',
  'subscription_address_added',
  'subscription_address_removed',
  'auto_revoke_permission_granted',
  'auto_revoke_permission_revoked',
  'auto_revoke_permissions_synced',
  'auto_revoke_rules_updated',
  'auto_revoke_subscription_rules_updated',
  'auto_revoke_rules_source_switched',
  'admin_refund_processed',
  'admin_refund_dismissed',
  'admin_payment_reconciled',
  'admin_unmatched_transfer_dismissed',
  'admin_subscription_granted',
  'admin_subscription_rebuilt',
  'admin_indexing_reset',
  'admin_chain_indexing_reset',
  'admin_auto_revoke_action_retried',
  'admin_impersonation_started',
  'admin_spender_label_changed',
  'admin_token_label_changed',
  'admin_exploit_changed',
] as const satisfies readonly AuditAction[];

// Compile-time check: errors if any AuditActionDetails key is missing from AUDIT_ACTIONS.
type MissingAuditActions = Exclude<AuditAction, (typeof AUDIT_ACTIONS)[number]>;
type AssertNever<T extends never> = T;
type _EveryAuditActionListed = AssertNever<MissingAuditActions>;
