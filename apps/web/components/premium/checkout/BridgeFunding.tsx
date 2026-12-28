'use client';

import { getChainName } from '@revoke.cash/core/chains';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Href from 'components/common/Href';
import ky from 'lib/ky';
import type { FundingExample, FundingQuote } from 'lib/premium/bridgeFunding';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { type Address, formatUnits } from 'viem';
import { usePublicClient } from 'wagmi';

interface Props {
  account: Address;
  example: FundingExample;
}

const BridgeFunding = ({ account, example }: Props) => {
  const { amount, chainId, shortfall, path } = example;
  const chainName = getChainName(chainId);
  const t = useTranslations('premium.checkout.bridge');
  const queryClient = useQueryClient();
  const client = usePublicClient({ chainId });

  // Do not suggest sending funds to contracts or delegated wallets, including possible sweepers.
  const { data: hasNoCode, isSuccess } = useQuery({
    queryKey: ['premium', 'funding-eoa', chainId, account],
    queryFn: async () => (await client!.request({ method: 'eth_getCode', params: [account, 'latest'] })) === '0x',
    enabled: Boolean(client),
    gcTime: 0,
    retry: false,
  });

  const {
    data: quote,
    mutate,
    isPending,
    isError,
    reset,
  } = useMutation({
    mutationFn: () =>
      ky
        .get('/api/premium/bridge-quote', { searchParams: { chainId, amount }, retry: 0, timeout: 10000 })
        .json<FundingQuote>(),
  });

  useEffect(() => {
    if (!quote) return;
    const timer = setTimeout(reset, Math.max(0, quote.expiresAt - Date.now()));
    return () => clearTimeout(timer);
  }, [quote, reset]);

  if (!isSuccess || !hasNoCode) return null;

  const refreshBalance = () =>
    queryClient.invalidateQueries({ queryKey: ['premium', 'payment-token-balance', chainId, 'USDC', account] });

  return (
    <div className="flex flex-col items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400">
      <button
        type="button"
        className="cursor-pointer text-left underline hover:decoration-brand"
        onClick={() => mutate()}
        disabled={isPending}
      >
        {isPending ? t('loading') : t('preview', { amount, chainName })}
      </button>
      <div aria-live="polite" className="empty:hidden">
        {isError && t('unavailable')}
        {quote && quote.expiresAt > Date.now() && (
          <div className="flex flex-col gap-2">
            <p>
              {t('estimate', {
                needed: formatUnits(shortfall, 6),
                minimum: formatUnits(BigInt(quote.minimum), 6),
                fee: formatUnits(BigInt(quote.fee), 6),
              })}
            </p>
            {BigInt(quote.minimum) >= shortfall ? (
              <>
                <p>{t('warning', { chainName })}</p>
                <Href href={`https://www.bitpont.com${path}`} external rel="noopener noreferrer">
                  {t('review')}
                </Href>
              </>
            ) : (
              <p>{t('below')}</p>
            )}
          </div>
        )}
      </div>
      <button type="button" className="cursor-pointer underline hover:decoration-brand" onClick={refreshBalance}>
        {t('refresh')}
      </button>
    </div>
  );
};

export default BridgeFunding;
