import {
  CHAIN_SELECT_MAINNETS,
  CHAIN_SELECT_TESTNETS,
  getChainName,
  getChainNativeToken,
  getChainSlug,
} from '@revoke.cash/core/chains';
import ChainLogo from 'components/common/ChainLogo';
import Href from 'components/common/Href';
import { useTranslations } from 'next-intl';

interface Props {
  basePath: string;
  showChainId?: boolean;
}

const NetworkDirectory = ({ basePath, showChainId = false }: Props) => {
  const t = useTranslations();

  return (
    <div className="not-prose flex flex-col gap-8 w-full">
      <NetworkDirectoryGroup
        title={t('common.chain_select.mainnets')}
        chainIds={CHAIN_SELECT_MAINNETS}
        basePath={basePath}
        showChainId={showChainId}
      />
      <NetworkDirectoryGroup
        title={t('common.chain_select.testnets')}
        chainIds={CHAIN_SELECT_TESTNETS}
        basePath={basePath}
        showChainId={showChainId}
      />
    </div>
  );
};

interface NetworkDirectoryGroupProps {
  title: string;
  chainIds: readonly number[];
  basePath: string;
  showChainId: boolean;
}

const NetworkDirectoryGroup = ({ title, chainIds, basePath, showChainId }: NetworkDirectoryGroupProps) => {
  return (
    <section>
      <h2 className="text-2xl font-semibold font-heading mb-4">{title}</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {chainIds.map((chainId) => {
          const chainName = getChainName(chainId);
          const nativeToken = getChainNativeToken(chainId);
          const subtitle = showChainId ? `ID ${chainId} • ${nativeToken}` : nativeToken;

          return (
            <li key={chainId}>
              <Href
                href={`${basePath}/${getChainSlug(chainId)}`}
                router
                underline="none"
                className="flex items-center gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 p-3 hover:border-brand dark:hover:border-brand hover:bg-zinc-50/50 dark:hover:bg-zinc-900/50 transition"
              >
                <ChainLogo chainId={chainId} size={28} />
                <div className="min-w-0">
                  <div className="font-medium font-heading truncate">{chainName}</div>
                  {subtitle && <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate">{subtitle}</div>}
                </div>
              </Href>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default NetworkDirectory;
