import { getChainName } from '@revoke.cash/core/chains';
import { isInsufficientFundsError, isWalletRpcError } from '@revoke.cash/core/utils/errors';
import { useUpdateWalletRpc } from 'lib/hooks/ethereum/useUpdateWalletRpc';
import { useTranslations } from 'next-intl';
import { toast } from 'react-toastify';
import Button from './Button';

interface Props {
  chainId: number;
  message: string;
  closeToast?: () => void; // Passed by react-toastify
}

const WalletRpcErrorToast = ({ chainId, message, closeToast }: Props) => {
  const t = useTranslations();
  const { updateWalletRpc, isUpdating } = useUpdateWalletRpc(chainId, closeToast);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="wrap-anywhere">{message}</div>
      <div>{t('common.toasts.wallet_rpc_failed', { chainName: getChainName(chainId) })}</div>
      <Button style="secondary" size="sm" onClick={updateWalletRpc} loading={isUpdating}>
        {t('common.buttons.use_recommended_rpc')}
      </Button>
    </div>
  );
};

export const displayTransactionErrorToast = (chainId: number, error: unknown, message: string) => {
  // A wallet RPC that reports a lack of funds works fine, so changing it would not help
  if (!isWalletRpcError(error) || isInsufficientFundsError(error)) {
    toast.error(message);
    return;
  }

  toast.error(<WalletRpcErrorToast chainId={chainId} message={message} />, {
    // Every revoke on this chain fails with the same error, so we only show it once
    toastId: `${chainId}-${message}`,
    autoClose: false,
    closeOnClick: false,
  });
};
