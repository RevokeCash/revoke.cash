import { type FundingQuote, getFundingMarket, SAMPLE_AMOUNTS } from 'lib/premium/bridgeFunding';

const SOLANA_USDC = 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v';

const unavailable = () => new Response(null, { status: 502, headers: { 'Cache-Control': 'no-store' } });

export const GET = async (request: Request) => {
  const { searchParams } = new URL(request.url);
  const chainId = Number(searchParams.get('chainId'));
  const amount = Number(searchParams.get('amount'));
  const market = getFundingMarket(chainId);
  if (!market || !SAMPLE_AMOUNTS.includes(amount) || searchParams.size !== 2) {
    return new Response(null, { status: 400 });
  }

  const input = {
    sourceChain: 'solana:mainnet',
    destinationChain: `evm:${chainId}`,
    from: SOLANA_USDC,
    to: market.token.address.toLowerCase(),
    amount: String(amount * 1_000_000),
    slippageBps: 50,
  };

  try {
    const response = await fetch('https://www.bitpont.com/api/v1/agent/bridge/quote', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
      redirect: 'error',
      signal: AbortSignal.timeout(8000),
      next: { revalidate: 5 },
    });
    if (!response.ok) return unavailable();

    const { resource, state, data } = await response.json();
    const fee = data?.fee;
    const now = Date.now();
    // Reject stale quotes, mismatched assets and fee structures the preview cannot display.
    if (
      resource !== 'agent.bridgeQuote' ||
      state !== 'available' ||
      data?.executable !== false ||
      data.submitted !== false ||
      data.warning != null ||
      data.reviewUrl !== market.path ||
      data.amount !== input.amount ||
      data.source?.chainId !== input.sourceChain ||
      data.source.address !== SOLANA_USDC ||
      data.destination?.chainId !== input.destinationChain ||
      data.destination.address?.toLowerCase() !== input.to ||
      ![data.source, data.destination].every(
        (token) => token.symbol === 'USDC' && token.decimals === 6 && token.isVerified === true,
      ) ||
      !validUnits(data.minOut) ||
      !validUnits(data.outAmount) ||
      BigInt(data.minOut) > BigInt(data.outAmount) ||
      BigInt(data.outAmount) > BigInt(input.amount) ||
      !Number.isSafeInteger(data.expiresAt) ||
      data.expiresAt <= now + 5000 ||
      data.expiresAt > now + 60000 ||
      data.additionalSourceFee != null ||
      fee?.state !== 'quoted' ||
      fee.basis !== 'source-input' ||
      fee.chainId !== input.sourceChain ||
      fee.sourceAsset !== SOLANA_USDC ||
      fee.bps !== 40 ||
      fee.expectedBaseUnits !== String(amount * 4000)
    )
      return unavailable();

    const quote: FundingQuote = { minimum: data.minOut, fee: fee.expectedBaseUnits, expiresAt: data.expiresAt };
    return Response.json(quote, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return unavailable();
  }
};

const validUnits = (value: unknown): value is string => typeof value === 'string' && /^[1-9]\d{0,8}$/.test(value);
