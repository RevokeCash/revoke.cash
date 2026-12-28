import { ChainId } from '@revoke.cash/core/chains/ids';
import { getPaymentToken, usdCentsToTokenUnits } from '@revoke.cash/core/premium/payment-config';
import type { PaymentTokenBalance } from 'lib/hooks/premium/usePaymentTokenBalances';

// Only native six-decimal USDC markets with a corresponding checkout token.
const destinations = new Map<number, string>([
  [ChainId.Ethereum, 'ethereum'],
  [ChainId.Base, 'base'],
  [ChainId.Arbitrum, 'arbitrum'],
  [ChainId.Optimism, 'optimism'],
  [ChainId.Polygon, 'polygon'],
]);

// Quote coarse examples instead of sending a wallet balance or exact shortfall to the provider.
export const SAMPLE_AMOUNTS = Array.from({ length: 19 }, (_, index) => 25 + index * 10);

export const getFundingMarket = (chainId: number) => {
  const destination = destinations.get(chainId);
  const token = getPaymentToken(chainId, 'USDC');
  if (!destination || token?.decimals !== 6) return null;
  return { token, path: `/bridge/solana/usdc/${destination}/usdc/` };
};

export const getFundingExample = (chainId: number, priceUsdCents: number, balances: PaymentTokenBalance[]) => {
  const market = getFundingMarket(chainId);
  if (!market) return null;

  // Direct payment on any supported network takes priority. Wait for unknown balances too.
  const canPayOrUnknown = balances.some(
    ({ balance, token }) => balance === null || balance >= usdCentsToTokenUnits(priceUsdCents, token.decimals),
  );
  if (canPayOrUnknown) return null;

  const selected = balances.find((entry) => entry.chainId === chainId && entry.token.address === market.token.address);
  if (selected?.balance == null) return null;

  const shortfall = usdCentsToTokenUnits(priceUsdCents, market.token.decimals) - selected.balance;
  // A small top-up can lose a disproportionate amount to bridge costs. Leave room for fees on the example.
  if (shortfall < 20_000_000n) return null;
  const amount = SAMPLE_AMOUNTS.find((sample) => BigInt(sample - 2) * 1_000_000n >= shortfall);
  return amount ? { chainId, amount, shortfall, path: market.path } : null;
};

export type FundingExample = NonNullable<ReturnType<typeof getFundingExample>>;

export interface FundingQuote {
  minimum: string;
  fee: string;
  expiresAt: number;
}
