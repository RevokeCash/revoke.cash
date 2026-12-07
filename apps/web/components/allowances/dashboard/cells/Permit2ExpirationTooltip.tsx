import { AllowanceType, type TokenAllowanceData } from '@revoke.cash/core/allowances';
import { isCanonicalPermit2Address } from '@revoke.cash/core/allowances/permit2';
import { getChainExplorerUrl } from '@revoke.cash/core/chains';
import { shortenAddress } from '@revoke.cash/core/utils/formatting';
import { DAY, SECOND, YEAR } from '@revoke.cash/core/utils/time';
import Href from 'components/common/Href';
import WithHoverTooltip from 'components/common/WithHoverTooltip';
import { timeago } from 'lib/i18n/timeago';
import { useLocale, useTranslations } from 'next-intl';
import { getAddress } from 'viem';

interface Props {
  allowance: TokenAllowanceData;
  timeMachineTimestamp?: number;
}

const Permit2ExpirationTooltip = ({ allowance, timeMachineTimestamp }: Props) => {
  const t = useTranslations();
  const locale = useLocale();

  if (allowance.payload.type !== AllowanceType.PERMIT2) return null;

  const inTime = formatPermit2Expiration(allowance.payload.expiration, locale, timeMachineTimestamp);
  const permit2Address = getAddress(allowance.payload.permit2Address);

  // Approvals on a Permit2 contract other than the canonical one also show the address of that contract
  const tooltip = isCanonicalPermit2Address(permit2Address)
    ? t('address.tooltips.permit2_expiration', { inTime })
    : t.rich('address.tooltips.permit2_expiration_alternative', {
        inTime,
        permit2Address: shortenAddress(permit2Address, 6),
        'explorer-link': (children) => (
          <Href
            href={`${getChainExplorerUrl(allowance.chainId)}/address/${permit2Address}`}
            external
            className="font-mono"
          >
            {children}
          </Href>
        ),
      });

  return (
    <WithHoverTooltip tooltip={tooltip}>
      <div className="flex items-center gap-0.5 text-xs text-zinc-500 dark:text-zinc-400">
        {t('address.permit2.expiration', { inTime })}
      </div>
    </WithHoverTooltip>
  );
};

export default Permit2ExpirationTooltip;

const formatPermit2Expiration = (expiration: number, locale: string, relativeTimestamp?: number) => {
  const now = relativeTimestamp ? relativeTimestamp * SECOND : Date.now();
  const cappedExpiration = Math.min(expiration * SECOND, now + 1000 * YEAR + 1 * DAY);
  return timeago.format(cappedExpiration, locale, { relativeDate: now });
};
