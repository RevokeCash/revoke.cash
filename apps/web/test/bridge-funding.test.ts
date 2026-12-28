import { ChainId } from '@revoke.cash/core/chains/ids';
import { getPaymentTokens, PREMIUM_PAYMENT_CHAIN_IDS } from '@revoke.cash/core/premium/payment-config';
import { GET } from 'app/api/premium/bridge-quote/route';
import { expect } from 'chai';
import { getFundingExample, getFundingMarket } from 'lib/premium/bridgeFunding';

const balances = PREMIUM_PAYMENT_CHAIN_IDS.flatMap((chainId) =>
  getPaymentTokens(chainId).map((token) => ({ chainId, token, balance: 0n })),
);

describe('USDC funding in checkout', () => {
  it('uses the payment token for each supported destination and keeps examples coarse', () => {
    for (const [chainId, slug] of [
      [1, 'ethereum'],
      [10, 'optimism'],
      [8453, 'base'],
      [42161, 'arbitrum'],
      [137, 'polygon'],
    ] as const) {
      expect(getFundingExample(chainId, 9900, balances)).to.deep.equal({
        chainId,
        amount: 105,
        shortfall: 99_000_000n,
        path: `/bridge/solana/usdc/${slug}/usdc/`,
      });
      expect(getFundingExample(chainId, 19900, balances)?.amount).to.equal(205);
    }
    expect(getFundingMarket(ChainId.BNBChain)).to.equal(null);
    expect(getFundingMarket(11155111)).to.equal(null);
  });

  it('never steers a funded, unknown or small shortfall to the bridge', () => {
    const alternatives = balances.map((entry) =>
      entry.chainId === ChainId.BNBChain && entry.token.symbol === 'USDT'
        ? { ...entry, balance: 99n * 10n ** 18n }
        : entry,
    );
    expect(getFundingExample(ChainId.Base, 9900, alternatives)).to.equal(null);
    expect(getFundingExample(ChainId.Base, 9900, [...balances, { ...balances[0], balance: null }])).to.equal(null);
    expect(getFundingExample(ChainId.Base, 9900, [])).to.equal(null);
    const partial = balances.map((entry) => ({ ...entry, balance: 80_000_000n }));
    expect(getFundingExample(ChainId.Base, 9900, partial)).to.equal(null);
    expect(getFundingExample(ChainId.Base, 19900, partial)?.shortfall).to.equal(119_000_000n);
  });
});

describe('USDC funding preview endpoint', () => {
  const request = (params = 'chainId=8453&amount=105') =>
    GET(new Request(`https://example.org/api/premium/bridge-quote?${params}`));
  const originalFetch = globalThis.fetch;
  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('rejects unknown markets, non-sample amounts and additional parameters without a provider request', async () => {
    let calls = 0;
    globalThis.fetch = async () => {
      calls++;
      throw new Error('Unexpected request');
    };
    for (const params of ['chainId=56&amount=105', 'chainId=1&amount=10', 'chainId=1&amount=25&address=anything']) {
      expect((await request(params)).status).to.equal(400);
    }
    expect(calls).to.equal(0);
  });

  const mint = 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v';
  const base = '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913';
  const token = { decimals: 6, symbol: 'USDC', isVerified: true };
  const makeQuote = () => ({
    source: { ...token, address: mint, chainId: 'solana:mainnet' },
    destination: { ...token, address: base, chainId: 'evm:8453' },
    amount: '105000000',
    minOut: '104100000',
    outAmount: '104150000',
    expiresAt: Date.now() + 25000,
    fee: {
      state: 'quoted',
      chainId: 'solana:mainnet',
      basis: 'source-input',
      bps: 40,
      expectedBaseUnits: '420000',
      sourceAsset: mint,
    },
    reviewUrl: '/bridge/solana/usdc/base/usdc/',
    submitted: false,
    executable: false,
  });
  const reply = (data: unknown) => Response.json({ resource: 'agent.bridgeQuote', state: 'available', data });

  it('sends only public market inputs and returns an estimate without provider links or signing data', async () => {
    const data = makeQuote();
    globalThis.fetch = async (url, options) => {
      expect(url).to.equal('https://www.bitpont.com/api/v1/agent/bridge/quote');
      expect(options?.redirect).to.equal('error');
      expect(JSON.parse(String(options?.body))).to.deep.equal({
        sourceChain: 'solana:mainnet',
        destinationChain: 'evm:8453',
        from: mint,
        to: base,
        amount: '105000000',
        slippageBps: 50,
      });
      return reply(data);
    };
    const response = await request();
    expect(response.status).to.equal(200);
    expect(await response.json()).to.deep.equal({ minimum: data.minOut, fee: '420000', expiresAt: data.expiresAt });
  });

  it('fails closed on provider errors, warnings, expired estimates, token or fee mismatches and invalid output', async () => {
    const data = makeQuote();
    for (const changes of [
      { reviewUrl: 'https://example.org/' },
      { warning: 'estimated-value-loss' },
      { expiresAt: Date.now() - 1 },
      { destination: { ...data.destination, address: mint } },
      { source: { ...data.source, decimals: 9 } },
      { minOut: '0' },
      { minOut: '105000000' },
      { fee: { ...data.fee, bps: 0 } },
      { additionalSourceFee: { amount: '1' } },
      { executable: true },
    ]) {
      globalThis.fetch = async () => reply({ ...data, ...changes });
      expect((await request()).status).to.equal(502);
    }
    globalThis.fetch = async () => new Response(null, { status: 429 });
    expect((await request()).status).to.equal(502);
  });
});
