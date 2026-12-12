import { getChainName, getChainNativeToken } from '@revoke.cash/core/chains';
import { useTranslations } from 'next-intl';

interface Props {
  chainId: number;
}

const AddNetworkWalletsSection = ({ chainId }: Props) => {
  const t = useTranslations();

  const chainName = getChainName(chainId);
  const nativeToken = getChainNativeToken(chainId);

  return (
    <section className="mt-8">
      <h2>{t('learn.add_network.other_wallets.title', { chainName })}</h2>
      <h3>Rabby Wallet</h3>
      <p>{t('learn.add_network.other_wallets.rabby', { chainName })}</p>
      <h3>Coinbase Wallet</h3>
      <p>{t('learn.add_network.other_wallets.coinbase', { chainName, chainId: String(chainId), nativeToken })}</p>
      <h3>Trust Wallet</h3>
      <p>{t('learn.add_network.other_wallets.trust', { chainName, chainId: String(chainId), nativeToken })}</p>
    </section>
  );
};

export default AddNetworkWalletsSection;
