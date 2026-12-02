import { ERC20_ABI, ERC721_ABI } from '@revoke.cash/core/abis';
import { ChainId } from '@revoke.cash/core/chains/ids';
import { SITE_URL } from '@revoke.cash/core/constants';
import type { indexerTokenStandardEnum } from '@revoke.cash/core/db/schema/indexer';
import { type TokenEvent, TokenEventType } from '@revoke.cash/core/events';
import ky from '@revoke.cash/core/ky';
import type { PublicTokenLabel } from '@revoke.cash/core/labels/merge';
import type { Nullable } from '@revoke.cash/core/types';
import { formatFixedPointBigInt } from '@revoke.cash/core/utils/formatting';
import { withFallback } from '@revoke.cash/core/utils/promises';
import { type Address, bytesToHex, getAddress, type PublicClient } from 'viem';
import { SpamError } from './utils/errors';

export interface TokenReference {
  address: Address;
  standard: TokenStandard;
}

export interface TokenData {
  token: TokenReference;
  metadata: TokenMetadata;
  chainId: number;
  owner: Address;
  // `undefined` means the balance hasn't been fetched yet
  balance?: TokenBalance;
}

export interface TokenMetadata {
  // name: string;
  symbol: string;
  logoUrl?: string;
  decimals?: number;
  totalSupply?: bigint;
  // Price will be loaded separately (undefined until loaded, null if no price available)
  price?: Nullable<number>;
}

export type TokenBalance = bigint | 'Unknown';

export type TokenStandard = (typeof indexerTokenStandardEnum.enumValues)[number];

export const isSpamTokenSymbol = (symbol: string) => {
  const spamRegexes = [
    // Includes http(s)://
    /https?:\/\//i,
    // Includes a TLD (this is not exhaustive, but we can add more TLDs to the list as needed - better than nothing)
    /\.com|\.io|\.xyz|\.org|\.me|\.site|\.net|\.fi|\.vision|\.team|\.app|\.exchange|\.cash|\.finance|\.cc|\.cloud|\.fun|\.wtf|\.game|\.games|\.city|\.claims|\.family|\.events|\.to|\.us|\.vip|\.ly|\.lol|\.biz|\.life|\.pm|\.lat|\.bar/i,
    // Includes "www."
    /www\./i,
    // Includes common spam words
    /visit .+ claim|free claim|claim on|airdrop at|airdrop voucher|✅.+ airdrop|✅.+ reward|✅.+ voucher|USDТ airdrop/i,
    // Includes $ or ＄ symbols
    /＄|\$ /i,
  ];

  return spamRegexes.some((regex) => regex.test(symbol));
};

// The label that revoke.cash serves at /api/labels (public at /generated). It fails open: without a label the spam
// checks run. The URL is absolute, because the Pudgy claim route runs this on the server (through getTokenEvents).
export const fetchTokenLabel = async (address: Address, chainId: number): Promise<PublicTokenLabel | undefined> => {
  try {
    const label = await ky
      .get(`${SITE_URL}/api/labels/tokens/${chainId}/${getAddress(address)}.json`)
      .json<PublicTokenLabel>();

    if (!label || Object.keys(label).length === 0) return undefined;
    return label;
  } catch {
    return undefined;
  }
};

export const getTokenMetadata = async (
  token: TokenReference,
  publicClient: PublicClient,
  chainId: number,
  tokenLabel: PublicTokenLabel | undefined,
): Promise<TokenMetadata> => {
  // Label-flagged spam short-circuits before any RPC, so no reads are spent on a token we'll throw out anyway.
  if (tokenLabel?.isSpam) throw new SpamError('whois');

  if (isErc721(token)) {
    const [symbol] = await Promise.all([
      tokenLabel?.symbol ??
        withFallback(
          publicClient.readContract({ address: token.address, abi: ERC721_ABI, functionName: 'name' }),
          token.address,
        ),
      throwIfNotErc721(token.address, publicClient, chainId),
      tokenLabel ? undefined : throwIfSpamBytecode(token.address, publicClient),
      // tokenLabel ? undefined : throwIfPhantomBalance(token.address, publicClient),
    ]);

    if (!tokenLabel && isSpamTokenSymbol(symbol)) throw new SpamError('symbol');

    return { symbol, logoUrl: tokenLabel?.logoURI, price: null, decimals: 0 };
  }

  const [totalSupply, symbol, decimals] = await Promise.all([
    publicClient.readContract({ address: token.address, abi: ERC20_ABI, functionName: 'totalSupply' }),
    tokenLabel?.symbol ??
      withFallback(
        publicClient.readContract({ address: token.address, abi: ERC20_ABI, functionName: 'symbol' }),
        token.address,
      ),
    tokenLabel?.decimals ??
      publicClient.readContract({ address: token.address, abi: ERC20_ABI, functionName: 'decimals' }),
    tokenLabel ? undefined : throwIfNotErc20(token.address, publicClient, chainId),
    tokenLabel ? undefined : throwIfPhantomBalance(token.address, publicClient),
    tokenLabel ? undefined : throwIfSpamBytecode(token.address, publicClient),
  ]);

  if (!tokenLabel && isSpamTokenSymbol(symbol)) throw new SpamError('symbol');

  // Price will be loaded separately via useTokenPrice hook
  return { totalSupply, symbol: String(symbol), decimals, logoUrl: tokenLabel?.logoURI, price: null };
};

export const getTokenMetadataUnknown = async (
  address: Address,
  publicClient: PublicClient,
): Promise<TokenMetadata | undefined> => {
  const chainId = publicClient.chain!.id;
  const tokenLabel = await fetchTokenLabel(address, chainId);

  const results = await Promise.allSettled([
    getTokenMetadata({ address, standard: 'erc20' }, publicClient, chainId, tokenLabel),
    getTokenMetadata({ address, standard: 'erc721' }, publicClient, chainId, tokenLabel),
  ]);

  return results.reduce(
    // biome-ignore lint/performance/noAccumulatingSpread: list is so small that it doesn't matter
    (acc, result) => (result.status === 'fulfilled' ? { ...acc, ...result.value } : acc),
    undefined as TokenMetadata | undefined,
  );
};

const createRandomAddress = (): Address => getAddress(bytesToHex(crypto.getRandomValues(new Uint8Array(20))));

export const throwIfNotErc20 = async (address: Address, publicClient: PublicClient, chainId: number) => {
  // If the function allowance does not exist it will throw (and is not ERC20)
  const allowance = await publicClient.readContract({
    address,
    abi: ERC20_ABI,
    functionName: 'allowance',
    args: getAddressesWithoutApproval(address, chainId),
  });

  // The only acceptable value for the allowance between two fresh addresses is 0
  // This could happen when the contract is not ERC20 but does have a fallback function
  if (allowance !== 0n) {
    throw new Error('Response to allowance was not 0, indicating that this is not an ERC20 contract');
  }
};

export const throwIfNotErc721 = async (address: Address, publicClient: PublicClient, chainId: number) => {
  // If the function isApprovedForAll does not exist it will throw (and is not ERC721)
  const isApprovedForAll = await publicClient.readContract({
    address,
    abi: ERC721_ABI,
    functionName: 'isApprovedForAll',
    args: getAddressesWithoutApproval(address, chainId),
  });

  // The only acceptable value for the operator approval between two fresh addresses is false
  // This could happen when the contract is not ERC721 but does have a fallback function
  if (isApprovedForAll !== false) {
    throw new Error('Response to isApprovedForAll was not false, indicating that this is not an ERC721 contract');
  }
};

// Random addresses are fresh on every chain, but they do not work on Sei: the pointer contracts for CW20 and CW721
// tokens revert for an address that has no linked Sei address. A contract always has a linked Sei address, so on Sei
// the token's own address is the owner and the spender.
const getAddressesWithoutApproval = (tokenAddress: Address, chainId: number): [Address, Address] => {
  if (chainId === ChainId.Sei) return [tokenAddress, tokenAddress];
  return [createRandomAddress(), createRandomAddress()];
};

// TODO: Improve spam checks
// TODO: Investigate other proxy patterns to see if they result in false positives
export const throwIfSpamBytecode = async (address: Address, publicClient: PublicClient): Promise<void> => {
  const bytecode = (await publicClient.getCode({ address })) ?? '';

  // This is technically possible, but I've seen many "spam" NFTs with a very tiny bytecode, which we want to filter out
  if (bytecode.length < 250) {
    if (bytecode === '0xef') return; // Tempo marks precompiles with 0xef

    // (Minimal) proxies should not be marked as spam
    if (bytecode.endsWith('57fd5bf3')) return; // EIP1167 minimal proxy
    if (bytecode.includes('360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc')) return; // EIP1967 proxy

    // Somehow ApeChain minimal proxies have a different bytecode (I guess because of slight EVM differences)
    // - see https://apescan.io/address/0x90b4d884964392a6d998EcE041214F8D375bb25b
    // TODO: Make this minimal proxy check more robust for those kinds of cases
    // if (bytecode.match(/363d3d373d3d3d363d[0-9a-f]{2}[0-9a-f]{0,40}5af43d82803e903d9160[0-9a-f]{2}57fd5bf3$/i)) return;

    throw new SpamError('bytecode');
  }
};

// Scam tokens often report a made-up balance for every address, so wallets display e.g. "87,665 USDT" next to a fake
// approval. A real token never has a balance for a freshly generated address, so a non-zero balance there means the
// token fabricates balances. Reverts (e.g. ERC1155 has no balanceOf(address)) are treated as a zero balance.
export const throwIfPhantomBalance = async (address: Address, publicClient: PublicClient): Promise<void> => {
  const balance = await withFallback(
    publicClient.readContract({ address, abi: ERC20_ABI, functionName: 'balanceOf', args: [createRandomAddress()] }),
    0n,
  );

  if (balance !== 0n) throw new SpamError('balance');
};

// ERC20 and ERC721 share the balanceOf(address) signature. Failed calls (e.g. ERC1155) return 'Unknown'.
export const getTokenBalances = async (
  publicClient: PublicClient,
  owner: Address,
  tokenAddresses: Address[],
  blockNumber?: bigint,
): Promise<Record<Address, TokenBalance>> => {
  const entries = await Promise.all(
    tokenAddresses.map(async (address): Promise<[Address, TokenBalance]> => {
      const balance = await withFallback<TokenBalance>(
        publicClient.readContract({ address, abi: ERC20_ABI, functionName: 'balanceOf', args: [owner], blockNumber }),
        'Unknown',
      );
      return [address, balance];
    }),
  );

  return Object.fromEntries(entries);
};

export const hasZeroBalance = (balance: TokenBalance, decimals?: number) => {
  return balance !== 'Unknown' && formatFixedPointBigInt(balance, decimals) === '0';
};

// Derives the canonical token reference (address + standard) from an indexed event. Returns undefined
// for events that aren't token approval/transfer events. Replaces the old createTokenContract accessor.
export const getEventTokenReference = (event: TokenEvent): TokenReference | undefined => {
  const standard = getEventTokenStandard(event);
  return standard ? { address: event.token, standard } : undefined;
};

const getEventTokenStandard = (event: TokenEvent): TokenStandard | undefined => {
  switch (event.type) {
    case TokenEventType.TRANSFER_ERC20:
    case TokenEventType.APPROVAL_ERC20:
    case TokenEventType.PERMIT2:
      return 'erc20';
    case TokenEventType.TRANSFER_ERC721:
    case TokenEventType.APPROVAL_ERC721:
    case TokenEventType.APPROVAL_FOR_ALL:
      return 'erc721';
    default:
      return undefined;
  }
};

export const isErc721 = (token: TokenReference): boolean => {
  return token.standard === 'erc721';
};

export const ownsAnyOf = (ownedOrAllowedTokens: TokenData[], tokens: Address[]) => {
  const tokenIsOwned = (expectedAddress: Address) =>
    ownedOrAllowedTokens.some(
      (token) => token.token.address === expectedAddress && typeof token.balance === 'bigint' && token.balance > 0n,
    );

  return tokens.some(tokenIsOwned);
};
