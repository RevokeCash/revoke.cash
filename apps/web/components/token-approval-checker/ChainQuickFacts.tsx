import {
  ArrowTopRightOnSquareIcon,
  ChevronRightIcon,
  FireIcon,
  GlobeAltIcon,
  HashtagIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline';
import { isAutoRevokeSupportedChain } from '@revoke.cash/core/auto-revoke/config';
import { getChainExplorerUrl, getChainNativeToken, isTestnetChain } from '@revoke.cash/core/chains';
import Href from 'components/common/Href';
import type { EstimatedRevokeCost } from 'lib/utils/chain-stats.server';
import { useTranslations } from 'next-intl';
import type { ComponentType, ReactNode, SVGProps } from 'react';
import { twMerge } from 'tailwind-merge';

interface Props {
  chainId: number;
  estimatedRevokeCost: EstimatedRevokeCost | null;
}

const ChainQuickFacts = ({ chainId, estimatedRevokeCost }: Props) => {
  const t = useTranslations();

  const nativeToken = getChainNativeToken(chainId);
  const explorerUrl = getChainExplorerUrl(chainId);
  const autoRevokeSupported = isAutoRevokeSupportedChain(chainId);
  const costFact = getCostFact(chainId, nativeToken, estimatedRevokeCost, t);

  return (
    <dl className="not-prose grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
      <FactCard icon={HashtagIcon} label={t('token_approval_checker.facts.chain_id')} value={String(chainId)} />
      <FactCard icon={FireIcon} label={costFact.label} value={costFact.value} />
      <FactCard
        icon={GlobeAltIcon}
        label={t('token_approval_checker.facts.block_explorer')}
        value={explorerUrl ? getHostname(explorerUrl) : '-'}
        href={explorerUrl || undefined}
        external
      />
      <FactCard
        icon={ShieldCheckIcon}
        label={t('token_approval_checker.facts.auto_revoke')}
        value={
          autoRevokeSupported ? (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-green-500 shrink-0" />
              <span className="truncate">{t('token_approval_checker.facts.auto_revoke_supported')}</span>
            </span>
          ) : (
            t('token_approval_checker.facts.auto_revoke_manual')
          )
        }
        href={autoRevokeSupported ? '/premium/automated-revoking' : undefined}
      />
    </dl>
  );
};

interface FactCardProps {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  value: ReactNode;
  href?: string;
  external?: boolean;
}

const CARD_BASE_CLASS = 'rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 p-3';

const FactCard = ({ icon: Icon, label, value, href, external }: FactCardProps) => {
  const cardBody = (
    <>
      <dt className="flex items-center justify-between gap-1 text-xs text-zinc-500 dark:text-zinc-400">
        <span className="flex items-center gap-1.5 min-w-0">
          <Icon className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{label}</span>
        </span>
        {href &&
          (external ? (
            <ArrowTopRightOnSquareIcon className="h-3.5 w-3.5 shrink-0 text-zinc-400 group-hover:text-brand transition-colors" />
          ) : (
            <ChevronRightIcon className="h-3.5 w-3.5 shrink-0 text-zinc-400 group-hover:text-brand group-hover:translate-x-0.5 transition" />
          ))}
      </dt>
      <dd className="text-sm font-semibold mt-1.5 truncate">{value}</dd>
    </>
  );

  if (!href) {
    return <div className={CARD_BASE_CLASS}>{cardBody}</div>;
  }

  return (
    <Href
      href={href}
      external={external}
      router={!external}
      underline="none"
      className={twMerge(
        CARD_BASE_CLASS,
        'group block hover:border-brand dark:hover:border-brand hover:bg-zinc-50 dark:hover:bg-zinc-900 transition',
      )}
    >
      {cardBody}
    </Href>
  );
};

const getCostFact = (
  chainId: number,
  nativeToken: string,
  estimatedRevokeCost: EstimatedRevokeCost | null,
  t: ReturnType<typeof useTranslations>,
) => {
  if (isTestnetChain(chainId)) {
    return {
      label: t('token_approval_checker.facts.avg_revoke_cost'),
      value: t('token_approval_checker.facts.testnet_free'),
    };
  }

  if (estimatedRevokeCost) {
    return {
      label: t('token_approval_checker.facts.avg_revoke_cost'),
      value: `${estimatedRevokeCost.usdFormatted} (${nativeToken})`,
    };
  }

  return {
    label: t('token_approval_checker.facts.native_token'),
    value: nativeToken,
  };
};

const getHostname = (url: string): string => {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
};

export default ChainQuickFacts;
