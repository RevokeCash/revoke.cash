import { CheckBadgeIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import {
  deduplicateRiskFactors,
  getRiskFactorScore,
  getRiskLevel,
  hasTrustRiskFactor,
  type RiskFactor,
} from '@revoke.cash/core/risk';
import WithHoverTooltip from 'components/common/WithHoverTooltip';
import { useTranslations } from 'next-intl';
import { twMerge } from 'tailwind-merge';
import RiskFactorDisplay from './RiskFactorDisplay';

interface Props {
  riskFactors?: RiskFactor[];
}

const RiskTooltip = ({ riskFactors }: Props) => {
  const t = useTranslations();

  const deduplicatedRiskFactors = deduplicateRiskFactors(riskFactors ?? []);
  const riskLevel = getRiskLevel(deduplicatedRiskFactors);
  const isTrustedLowRisk = riskLevel === 'low' && hasTrustRiskFactor(deduplicatedRiskFactors);

  if (riskLevel === 'unknown') return null;
  // Mild positive-score factors (e.g. a standalone proxy) stay silent rather than rendering a green trust badge
  if (riskLevel === 'low' && !isTrustedLowRisk) return null;

  const riskFactorDisplays = deduplicatedRiskFactors
    .sort((a, b) => getRiskFactorScore(b) - getRiskFactorScore(a))
    .map((riskFactor) => (
      <RiskFactorDisplay key={`${riskFactor.type}-${riskFactor.source}-${riskFactor.data}`} riskFactor={riskFactor} />
    ));

  const riskTooltip = (
    <div className="flex flex-col">
      {t('address.tooltips.risk_factors', { riskLevel: t(`address.risk_factors.levels.${riskLevel}`) })}
      <ul className="my-2">
        {riskFactorDisplays?.map((riskFactorDisplay) => (
          <li key={riskFactorDisplay.key}>{riskFactorDisplay}</li>
        ))}
      </ul>
    </div>
  );

  const className = twMerge(
    'risk-tooltip',
    'w-6 h-6 focus:outline-black shrink-0',
    riskLevel === 'high' && 'text-red-500',
    riskLevel === 'medium' && 'text-yellow-500',
    isTrustedLowRisk && 'text-green-600 dark:text-green-500',
  );

  const RiskIcon = isTrustedLowRisk ? CheckBadgeIcon : ExclamationTriangleIcon;

  return (
    <WithHoverTooltip tooltip={riskTooltip}>
      <RiskIcon className={className} />
    </WithHoverTooltip>
  );
};

export default RiskTooltip;
