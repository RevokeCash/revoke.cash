import {
  CHAIN_SELECT_MAINNETS,
  getChainName,
  getChainSlug,
  ROUNDED_DOWN_NETWORK_COUNT,
} from '@revoke.cash/core/chains';
import ChainLogo from 'components/common/ChainLogo';
import Href from 'components/common/Href';
import { useTranslations } from 'next-intl';

interface Props {
  currentChainId: number;
}

const POPULAR_NETWORK_COUNT = 10;

const PopularNetworksSection = ({ currentChainId }: Props) => {
  const t = useTranslations();

  const popularChainIds = CHAIN_SELECT_MAINNETS.filter((chainId) => chainId !== currentChainId).slice(
    0,
    POPULAR_NETWORK_COUNT,
  );

  return (
    <section className="not-prose mt-10 pt-8 border-t border-zinc-200 dark:border-zinc-800">
      <div className="flex items-center justify-between gap-4 mb-4">
        <h2 className="text-xl font-semibold font-heading">{t('token_approval_checker.popular_networks.title')}</h2>
        <Href href="/token-approval-checker" router html underline="hover" className="text-sm shrink-0">
          {t('token_approval_checker.popular_networks.view_all', { networkCount: ROUNDED_DOWN_NETWORK_COUNT })} →
        </Href>
      </div>
      <ul className="flex flex-wrap gap-2">
        {popularChainIds.map((chainId) => (
          <li key={chainId}>
            <Href
              href={`/token-approval-checker/${getChainSlug(chainId)}`}
              router
              underline="none"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-sm font-medium hover:border-brand dark:hover:border-brand hover:bg-zinc-50/50 dark:hover:bg-zinc-900/50 transition"
            >
              <ChainLogo chainId={chainId} size={18} />
              <span>{getChainName(chainId)}</span>
            </Href>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default PopularNetworksSection;
