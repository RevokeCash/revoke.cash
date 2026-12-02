import { InformationCircleIcon } from '@heroicons/react/24/outline';
import type { TokenAllowanceData } from '@revoke.cash/core/allowances';
import { getAllowanceRiskFactors, getRiskFactorScore, getRiskLevel, type RiskLevel } from '@revoke.cash/core/risk';
import Loader from 'components/common/Loader';
import StatusLabel, { type Status } from 'components/common/StatusLabel';
import WithHoverTooltip from 'components/common/WithHoverTooltip';
import { useTranslations } from 'next-intl';
import { useMemo } from 'react';
import RiskFactorDisplay from '../wallet-health/RiskFactorDisplay';

interface Props {
  allowance: TokenAllowanceData;
}

const RISK_LEVEL_STATUS: Record<RiskLevel, Status> = {
  high: 'danger',
  medium: 'warning',
  low: 'success',
  unknown: 'neutral',
};

const RiskCell = ({ allowance }: Props) => {
  const t = useTranslations();
  const isLoading = allowance.payload.spenderData === undefined;

  const riskFactors = useMemo(() => getAllowanceRiskFactors(allowance), [allowance]);
  const riskLevel = getRiskLevel(riskFactors);
  const hasDetails = riskFactors.length > 0;

  const badge = (
    <StatusLabel status={RISK_LEVEL_STATUS[riskLevel]} className="w-fit whitespace-nowrap gap-1">
      <span>{t(`address.risk_factors.badges.${riskLevel}`)}</span>
      {hasDetails && <InformationCircleIcon className="w-3.5 h-3.5 shrink-0 opacity-75" aria-hidden="true" />}
    </StatusLabel>
  );

  if (!hasDetails) {
    return (
      <Loader isLoading={isLoading} className="h-6 w-16">
        <div className="flex justify-start">{badge}</div>
      </Loader>
    );
  }

  const riskFactorDisplays = riskFactors
    .toSorted((first, second) => getRiskFactorScore(second) - getRiskFactorScore(first))
    .map((riskFactor) => (
      <RiskFactorDisplay key={`${riskFactor.type}-${riskFactor.source}-${riskFactor.data}`} riskFactor={riskFactor} />
    ));

  const riskTooltip = (
    <ul className="flex flex-col gap-1 py-0.5">
      {riskFactorDisplays.map((riskFactorDisplay) => (
        <li key={riskFactorDisplay.key}>{riskFactorDisplay}</li>
      ))}
    </ul>
  );

  return (
    <Loader isLoading={isLoading} className="h-6 w-16">
      <div className="flex justify-start">
        <WithHoverTooltip tooltip={riskTooltip}>
          <button
            type="button"
            className="risk-tooltip inline-flex cursor-help rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
          >
            {badge}
          </button>
        </WithHoverTooltip>
      </div>
    </Loader>
  );
};

export default RiskCell;
