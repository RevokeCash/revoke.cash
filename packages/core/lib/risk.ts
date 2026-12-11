import type { TokenAllowanceData } from '@revoke.cash/core/allowances';
import { deduplicateArray } from '@revoke.cash/core/utils';
import { SECOND, YEAR } from '@revoke.cash/core/utils/time';

export interface RiskFactor {
  type: string;
  source: string;
  data?: string;
}

export type RiskLevel = 'high' | 'medium' | 'low' | 'unknown';

export const RiskFactorScore: Record<string, number> = {
  allowlist: -100,
  blocklist: 100,
  closed_source: 40,
  deprecated: 100,
  eoa: 100,
  excessive_expiration: 60,
  exploit: 100,
  proxy: 20,
  suspicious_address: 60,
  unsafe: 40,
  uninitialized: 40,
};

export const filterUnknownRiskFactors = (riskFactors: RiskFactor[]): RiskFactor[] => {
  return riskFactors.filter((riskFactor) => RiskFactorScore[riskFactor.type] !== undefined);
};

// Removes unknown factors and redundant duplicates. When both an attributed source (e.g. webacy, whois)
// and generic on-chain detection report the same factor type and data, keep the attributed source.
export const deduplicateRiskFactors = (riskFactors: RiskFactor[]): RiskFactor[] => {
  const knownRiskFactors = filterUnknownRiskFactors(riskFactors);

  const withoutRedundantOnchain = knownRiskFactors.filter((riskFactor) => {
    if (riskFactor.source !== 'onchain') return true;
    return !knownRiskFactors.some(
      (other) => other.source !== 'onchain' && getRiskFactorTypeDataKey(other) === getRiskFactorTypeDataKey(riskFactor),
    );
  });

  return deduplicateArray(
    withoutRedundantOnchain,
    (riskFactor) => `${riskFactor.type}-${riskFactor.source}-${riskFactor.data}`,
  );
};

export const getRiskFactorScore = (riskFactor: RiskFactor): number => {
  return RiskFactorScore[riskFactor.type] ?? 0;
};

export const calculateRiskScore = (riskFactors: RiskFactor[]): number => {
  // Score each unique (type, data) pair once so multi-source corroboration does not double-count the same factor
  const uniqueRiskFactors = deduplicateArray(filterUnknownRiskFactors(riskFactors), getRiskFactorTypeDataKey);
  const riskScore = uniqueRiskFactors.reduce((acc, riskFactor) => acc + getRiskFactorScore(riskFactor), 0);
  return Math.max(Math.min(riskScore, 100), 0);
};

export const getRiskLevel = (riskFactors: RiskFactor[]): RiskLevel => {
  const knownRiskFactors = filterUnknownRiskFactors(riskFactors);
  if (knownRiskFactors.length === 0) return 'unknown';

  const riskScore = calculateRiskScore(knownRiskFactors);

  if (riskScore >= 75) return 'high';
  if (riskScore > 25) return 'medium';

  // Users read "low risk" as "safe", so it needs a trust factor. Mild factors alone (e.g. a proxy) are not enough
  if (hasTrustRiskFactor(knownRiskFactors)) return 'low';

  return 'unknown';
};

export const hasTrustRiskFactor = (riskFactors: RiskFactor[]): boolean => {
  return filterUnknownRiskFactors(riskFactors).some((riskFactor) => getRiskFactorScore(riskFactor) < 0);
};

export const getAllowanceRiskFactors = (
  allowance: Pick<TokenAllowanceData, 'payload'>,
  nowMs: number = Date.now(),
): RiskFactor[] => {
  const spenderRiskFactors = allowance.payload.spenderData?.riskFactors ?? [];
  const allowanceRiskFactors = getAllowanceSpecificRiskFactors(allowance.payload, nowMs);

  return deduplicateRiskFactors([...spenderRiskFactors, ...allowanceRiskFactors]);
};

export const getAllowanceRiskScore = (
  allowance: Pick<TokenAllowanceData, 'payload'>,
  nowMs: number = Date.now(),
): number => {
  return calculateRiskScore(getAllowanceRiskFactors(allowance, nowMs));
};

export const getAllowanceRiskLevel = (
  allowance: Pick<TokenAllowanceData, 'payload'>,
  nowMs: number = Date.now(),
): RiskLevel => {
  return getRiskLevel(getAllowanceRiskFactors(allowance, nowMs));
};

const getAllowanceSpecificRiskFactors = (payload: TokenAllowanceData['payload'], nowMs: number): RiskFactor[] => {
  if (payload.type === 'permit2' && payload.expiration * SECOND > nowMs + 1 * YEAR) {
    return [{ type: 'excessive_expiration', source: 'onchain' }];
  }

  return [];
};

const getRiskFactorTypeDataKey = (riskFactor: RiskFactor): string => {
  return `${riskFactor.type}-${riskFactor.data}`;
};
