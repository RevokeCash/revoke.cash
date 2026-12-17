import { getChainName } from '@revoke.cash/core/chains';
import { type TransactionSubmitted, TransactionType } from '@revoke.cash/core/types';
import {
  isChainMismatchError,
  isLedgerNanoSError,
  isNoFeeRequiredError,
  isRevertedError,
  isUserRejectionError,
  parseErrorMessage,
  SwitchChainHandledError,
} from '@revoke.cash/core/utils/errors';
import { displayTransactionErrorToast } from 'components/common/TransactionErrorToast';
import { displayTransactionSubmittedToast } from 'components/common/TransactionSubmittedToast';
import analytics from 'lib/utils/analytics';
import { getConnectorName } from 'lib/utils/wallet';
import { useTranslations } from 'next-intl';
import { toast } from 'react-toastify';
import { stringify } from 'viem';
import { useConnection } from 'wagmi';
import { useWalletErrorMessage } from './useWalletErrorMessage';

export const useHandleTransaction = (chainId: number) => {
  const t = useTranslations();
  const getWalletErrorMessage = useWalletErrorMessage();
  const { connector } = useConnection();

  const checkError = (e: any, type: TransactionType): void => {
    const parsedMessage = parseErrorMessage(e);
    console.debug(`Ran into transaction issue, message: \n${parsedMessage}`);

    // Don't show error toasts for user denied transactions
    if (isUserRejectionError(parsedMessage)) return;
    if (isNoFeeRequiredError(parsedMessage)) return;

    // Chain switch failures already get their own toast in useSwitchChain
    if (e instanceof SwitchChainHandledError) return;

    analytics.track(
      'Transaction Failed',
      { type, chainId, wallet: connector ? getConnectorName(connector) : undefined, message: parsedMessage },
      { crisp: true, crispColor: 'red' },
    );

    // The wallet's active chain changed between the chain switch and the transaction being sent
    if (isChainMismatchError(e)) {
      return void toast.error(t('common.toasts.chain_mismatch', { chainName: getChainName(chainId) }));
    }

    console.debug(stringify(e, null, 2));

    const message = getWalletErrorMessage(parsedMessage);

    // Not all ERC20 contracts allow for simple changes in approval to be made
    // https://github.com/ethereum/EIPs/issues/20#issuecomment-263524729
    // so we tell the user to revoke instead if the contract doesn't allow the simple use
    // of contract.approve(0)
    if (type === TransactionType.UPDATE) {
      return void toast.error(t('common.toasts.update_failed'));
    }

    if (type === TransactionType.REVOKE) {
      if (isLedgerNanoSError(message)) {
        return void toast.error(t('common.toasts.revoke_failed_ledger_nano_s'));
      }

      if (isRevertedError(message)) {
        return void toast.error(t('common.toasts.revoke_failed_revert', { message }));
      }

      return void displayTransactionErrorToast(chainId, e, t('common.toasts.revoke_failed', { message }));
    }

    return void displayTransactionErrorToast(chainId, e, t('common.toasts.transaction_failed', { message }));
  };

  const handleTransaction = async (transactionPromise: Promise<TransactionSubmitted>, type: TransactionType) => {
    try {
      const transaction = await transactionPromise;

      if (transaction.hash) {
        displayTransactionSubmittedToast(chainId, transaction.hash);
      }

      return transaction;
    } catch (e) {
      checkError(e, type);
      return undefined;
    }
  };

  return handleTransaction;
};
