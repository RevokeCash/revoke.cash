import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';
import { getChainExplorerUrl } from '@revoke.cash/core/chains';
import { shortenAddress } from '@revoke.cash/core/utils/formatting';
import Href from 'components/common/Href';
import type { ChainTopSpender } from 'lib/utils/chain-stats.server';
import { useTranslations } from 'next-intl';
import { twMerge } from 'tailwind-merge';

interface Props {
  chainId: number;
  chainName: string;
  spenders: ChainTopSpender[];
}

const CARD_BASE_CLASS = 'flex flex-col gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 h-full';

const ChainTopSpendersSection = ({ chainId, chainName, spenders }: Props) => {
  const t = useTranslations();

  if (spenders.length === 0) return null;

  const explorerUrl = getChainExplorerUrl(chainId);

  return (
    <section className="mt-10 pt-8 border-t border-zinc-200 dark:border-zinc-800">
      <h2 className="mt-0">{t('token_approval_checker.top_spenders.title', { chainName })}</h2>
      <p>{t('token_approval_checker.top_spenders.description', { chainName })}</p>
      <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 my-4">
        {spenders.map((spender) => {
          const href = explorerUrl ? `${explorerUrl}/address/${spender.address}` : undefined;
          const cardBody = (
            <>
              <div className="flex items-center justify-between gap-2">
                <div className="font-semibold font-heading text-base truncate">{spender.name}</div>
                {href && (
                  <ArrowTopRightOnSquareIcon className="h-4 w-4 shrink-0 text-zinc-400 group-hover:text-brand transition-colors" />
                )}
              </div>
              <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                {shortenAddress(spender.address, 6)}
              </div>
            </>
          );

          return (
            <li key={spender.address}>
              {href ? (
                <Href
                  href={href}
                  external
                  underline="none"
                  className={twMerge(
                    CARD_BASE_CLASS,
                    'group hover:border-brand dark:hover:border-brand hover:bg-zinc-50/50 dark:hover:bg-zinc-900/50 transition',
                  )}
                >
                  {cardBody}
                </Href>
              ) : (
                <div className={CARD_BASE_CLASS}>{cardBody}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default ChainTopSpendersSection;
