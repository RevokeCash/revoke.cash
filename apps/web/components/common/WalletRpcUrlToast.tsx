import { DocumentDuplicateIcon } from '@heroicons/react/24/outline';
import { writeToClipBoard } from 'lib/utils/clipboard';
import { useTranslations } from 'next-intl';
import Button from './Button';

interface Props {
  message: string;
  rpcUrl: string;
}

// The full URL copies itself when clicked, because text in a toast is hard to select on a phone
const WalletRpcUrlToast = ({ message, rpcUrl }: Props) => {
  const t = useTranslations();

  return (
    <div className="flex flex-col items-center gap-2">
      <div>{message}</div>
      <Button
        style="secondary"
        size="none"
        onClick={() => writeToClipBoard(rpcUrl, t)}
        aria-label="Copy To Clipboard"
        className="gap-2 px-3 py-2 text-xs rounded-md shrink whitespace-normal"
      >
        <span className="wrap-anywhere">{rpcUrl}</span>
        <DocumentDuplicateIcon className="w-4 h-4 shrink-0" />
      </Button>
    </div>
  );
};

export default WalletRpcUrlToast;
