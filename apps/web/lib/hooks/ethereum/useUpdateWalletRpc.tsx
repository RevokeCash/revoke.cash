'use client';

import { getChainFreeRpcUrl, getChainName, getViemChainConfig } from '@revoke.cash/core/chains';
import { isUserRejectionError } from '@revoke.cash/core/utils/errors';
import WalletRpcUrlToast from 'components/common/WalletRpcUrlToast';
import { wagmiConfig } from 'lib/utils/wagmi';
import { useTranslations } from 'next-intl';
import { useAsyncCallback } from 'react-async-hook';
import { toast } from 'react-toastify';
import { getWalletClient } from 'wagmi/actions';

// Asks the wallet to use our public RPC for a chain that it already has. Switching to the chain does not do this,
// because the chain is only added (with our RPC) if the wallet does not have it yet
export const useUpdateWalletRpc = (chainId: number, onUpdated?: () => void) => {
  const t = useTranslations();

  const { execute: updateWalletRpc, loading: isUpdating } = useAsyncCallback(async () => {
    const chainName = getChainName(chainId);
    const rpcUrl = getChainFreeRpcUrl(chainId);

    // The messages contain the RPC URL, so they stay open while the user copies it
    const toastOptions = { autoClose: false, closeOnClick: false } as const;

    try {
      const walletClient = await getWalletClient(wagmiConfig);
      const chain = { ...getViemChainConfig(chainId), rpcUrls: { default: { http: [rpcUrl] } } };
      await walletClient.addChain({ chain });

      onUpdated?.();

      // Some wallets accept the request without changing their RPC, so we also mention how to change it manually
      const message = t('common.toasts.wallet_rpc_updated', { chainName });
      toast.success(<WalletRpcUrlToast message={message} rpcUrl={rpcUrl} />, toastOptions);
    } catch (error) {
      if (isUserRejectionError(error)) return;
      console.error(error);
      const message = t('common.toasts.wallet_rpc_update_failed', { chainName });
      toast.error(<WalletRpcUrlToast message={message} rpcUrl={rpcUrl} />, toastOptions);
    }
  });

  return { updateWalletRpc, isUpdating };
};
