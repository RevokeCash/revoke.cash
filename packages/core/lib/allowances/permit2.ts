import { PERMIT2_ABI } from '@revoke.cash/core/abis';
import { ChainId } from '@revoke.cash/core/chains/ids';
import {
  type Enriched,
  type EnrichedTokenEvent,
  hasTransfersFromOwnerAfterEvent,
  type Permit2Event,
  TokenEventType,
} from '@revoke.cash/core/events';
import { deduplicateArray } from '@revoke.cash/core/utils';
import { SECOND } from '@revoke.cash/core/utils/time';
import { type Address, type Chain, isAddressEqual, maxUint160, type PublicClient } from 'viem';
import { type AllowanceDerivationOptions, AllowanceType, type Permit2Erc20Allowance } from '.';

export const PERMIT2_CANONICAL_ADDRESS = '0x000000000022D473030F116dDEE9F6B43aC78BA3' as const;

// Some protocols deploy their own copy of Permit2. Any contract can emit Permit2 events, so we only accept
// Permit2 events from the canonical deployment and from the copies listed here.
const PANCAKESWAP_PERMIT2_ADDRESS = '0x31c2F6fcFf4F8759b3Bd5Bf0e1084A055615c768';
const OKU_PERMIT2_ADDRESS = '0xB952578f3520EE8Ea45b7914994dcf4702cEe578'; // Deployed by Oku for Uniswap and others
const UNISWAP_ZKSYNC_PERMIT2_ADDRESS = '0x0000000000225e31D15943971F47aD3022F714Fa';
const VELODROME_PERMIT2_ADDRESS = '0x494bbD8A3302AcA833D307D11838f18DbAdA9C25';
const NINE_MM_PERMIT2_ADDRESS = '0x97D143Ef1223e90Ce50b5910eA5aACABFe4e1152';
const EISEN_PERMIT2_ADDRESS = '0x82c748d61D18b85Cf15Df286B100B887EE4739Ef';

const PERMIT2_ALTERNATIVE_ADDRESSES: Partial<Record<ChainId, Address[]>> = {
  [ChainId.Ethereum]: [PANCAKESWAP_PERMIT2_ADDRESS],
  [ChainId.Optimism]: [VELODROME_PERMIT2_ADDRESS],
  [ChainId.Flare]: [
    OKU_PERMIT2_ADDRESS, // SparkDEX
    '0xBbeb21baD924F2b4c5ff4C3Eb209112a04090838', // Enosys
  ],
  [ChainId.Songbird]: ['0xb6b81F5d4e75c1341eE80d80a52E0623B5986141'], // Enosys
  [ChainId.Rootstock]: ['0xFcf5986450E4A014fFE7ad4Ae24921B589D039b5'], // Oku
  [ChainId.TelosEVM]: [OKU_PERMIT2_ADDRESS],
  [ChainId.XDC]: [
    OKU_PERMIT2_ADDRESS,
    '0x941ACF4E2dF51bF43c3c4167631DbEfa268Bc9D7', // XSwap
  ],
  [ChainId.BNBChain]: [PANCAKESWAP_PERMIT2_ADDRESS],
  [ChainId.Monad]: ['0xDca6Dd86A5E305dB99A15eaEB2a6ecfc7F579778'], // PancakeSwap
  [ChainId.Sonic]: [OKU_PERMIT2_ADDRESS, NINE_MM_PERMIT2_ADDRESS],
  [ChainId.MantaPacific]: ['0x83986Ff655A54ee061F6B7F476B92f4Fed111B93'], // Oku
  [ChainId.OpBNB]: [PANCAKESWAP_PERMIT2_ADDRESS],
  [ChainId.Lens]: [UNISWAP_ZKSYNC_PERMIT2_ADDRESS],
  [ChainId.Boba]: ['0xF80c91442D3EF66632958C0d395667075FC82fB0'], // Oku
  [ChainId.ZkSyncEra]: [
    UNISWAP_ZKSYNC_PERMIT2_ADDRESS,
    '0x686FD50007EaA636F01154d660b96110B6bFe351', // PancakeSwap
  ],
  [ChainId.PulseChain]: [NINE_MM_PERMIT2_ADDRESS],
  [ChainId.Sei]: [OKU_PERMIT2_ADDRESS],
  [ChainId.Soneium]: ['0x30B6c47454017bc68FA8A5f326db6c022a14a430'], // Kyo Finance
  [ChainId.Ronin]: ['0x771CA29e483Df5447E20a89e0F00E1DAF09eF534'], // Katana
  [ChainId.MegaETH]: ['0x56783fBf77A33871892a2d66337677555714fFbb'], // Prism
  [ChainId.RobinhoodChain]: [PANCAKESWAP_PERMIT2_ADDRESS],
  [ChainId.Mantle]: ['0x5d6b0f5335ec95cD2aB7E52f2A0750dd86502435'], // Oku
  [ChainId.Arc]: [PANCAKESWAP_PERMIT2_ADDRESS],
  [ChainId.Base]: [PANCAKESWAP_PERMIT2_ADDRESS, VELODROME_PERMIT2_ADDRESS, NINE_MM_PERMIT2_ADDRESS],
  [ChainId.IOTAEVM]: ['0x8d8B490fCe6Ca1A31752E7cFAFa954Bf30eB7EE2'], // Uniswap fork
  [ChainId.Mode]: [EISEN_PERMIT2_ADDRESS],
  [ChainId.Arbitrum]: [PANCAKESWAP_PERMIT2_ADDRESS],
  [ChainId.Etherlink]: [OKU_PERMIT2_ADDRESS],
  [ChainId.Hemi]: [OKU_PERMIT2_ADDRESS, EISEN_PERMIT2_ADDRESS],
  [ChainId.Ink]: [VELODROME_PERMIT2_ADDRESS],
  [ChainId.Linea]: [PANCAKESWAP_PERMIT2_ADDRESS],
  [ChainId.BOB]: ['0xCbe9Be2C87b24b063A21369b6AB0Aa9f149c598F'], // Oku
  [ChainId.Chiliz]: [
    '0x29E19383286BB6f1C11C9052662eEd93C5258d30', // Kayen
    '0x791d9b37Fce004Ccc708CE9729A952d997F82789', // Kayen
  ],
  [ChainId.Taiko]: ['0x1b35fbA9357fD9bda7ed0429C8BbAbe1e8CC88fc'], // Oku
  [ChainId.KasplexZkEVM]: ['0x2E1987F680FD7Bc8B33d3Bf94f12B988A0B50034'], // Uniswap fork
  [ChainId.Scroll]: [PANCAKESWAP_PERMIT2_ADDRESS],
};

export const isKnownPermit2Address = (chainId: number, address: Address): boolean => {
  if (isCanonicalPermit2Address(address)) return true;
  const alternativeAddresses = PERMIT2_ALTERNATIVE_ADDRESSES[chainId as ChainId] ?? [];
  return alternativeAddresses.some((alternativeAddress) => isAddressEqual(alternativeAddress, address));
};

export const isCanonicalPermit2Address = (address: Address): boolean => {
  return isAddressEqual(address, PERMIT2_CANONICAL_ADDRESS);
};

export const getPermit2AllowancesFromApprovals = async (
  tokenAddress: Address,
  owner: Address,
  events: EnrichedTokenEvent[],
  publicClient: PublicClient,
  options: AllowanceDerivationOptions = {},
): Promise<Permit2Erc20Allowance[]> => {
  const permit2ApprovalEvents = events.filter((event) => event.type === TokenEventType.PERMIT2);

  const deduplicatedApprovalEvents = deduplicateArray(
    permit2ApprovalEvents,
    (event) =>
      `${event.chainId}-${event.token}-${event.owner}-${event.payload.spender}-${event.payload.permit2Address}`,
  );

  const allowances = await Promise.all(
    deduplicatedApprovalEvents.map((approval) =>
      getPermit2AllowanceFromApproval(tokenAddress, owner, approval, events, publicClient, options),
    ),
  );

  return allowances.filter((allowance) => allowance !== undefined) as Permit2Erc20Allowance[];
};

const getPermit2AllowanceFromApproval = async (
  tokenAddress: Address,
  owner: Address,
  approval: Enriched<Permit2Event>,
  events: EnrichedTokenEvent[],
  publicClient: PublicClient,
  options: AllowanceDerivationOptions = {},
): Promise<Permit2Erc20Allowance | undefined> => {
  const { blockNumber, referenceTime, transferEventsAvailable = true } = options;
  const { spender, amount: lastApprovedAmount, expiration, permit2Address } = approval.payload;
  if (lastApprovedAmount === 0n) return undefined;

  const now = referenceTime ? referenceTime * SECOND : Date.now();
  if (expiration * SECOND <= now) return undefined;

  // Optimisation: if the approval is for the max uint160 value, the allowance is not decreased by transferFrom
  // (per Permit2 convention), so we can use the event value directly without an RPC call. Works regardless of
  // whether Transfer events are available — maxUint160 doesn't decrement.
  if (lastApprovedAmount === maxUint160) {
    return {
      type: AllowanceType.PERMIT2,
      spender,
      amount: lastApprovedAmount,
      lastUpdated: approval.time,
      expiration,
      permit2Address,
    };
  }

  // Optimisation: if there are no transfers from the owner after the approval, the allowance cannot have been
  // partially used, so we can use the event value directly without an RPC call.
  // (Only valid when Transfer events are available for this caller)
  if (transferEventsAvailable && !hasTransfersFromOwnerAfterEvent(owner, events, approval)) {
    return {
      type: AllowanceType.PERMIT2,
      spender,
      amount: lastApprovedAmount,
      lastUpdated: approval.time,
      expiration,
      permit2Address,
    };
  }

  const permit2Allowance = await publicClient.readContract({
    address: permit2Address,
    abi: PERMIT2_ABI,
    functionName: 'allowance',
    args: [owner, tokenAddress, spender],
    blockNumber,
  });

  const [amount] = permit2Allowance;

  return {
    type: AllowanceType.PERMIT2,
    spender,
    amount,
    lastUpdated: approval.time,
    expiration,
    permit2Address,
  };
};

export const preparePermit2Approve = async (
  permit2Address: Address,
  account: Address,
  chain: Chain | undefined,
  tokenAddress: Address,
  publicClient: PublicClient,
  spender: Address,
  amount: bigint,
  expiration: number,
) => {
  const transactionRequest = {
    address: permit2Address,
    abi: PERMIT2_ABI,
    functionName: 'approve' as const,
    args: [tokenAddress, spender, amount, expiration] as const,
    account,
    chain,
    value: 0n as any as never, // Workaround for Gnosis Safe, TODO: remove when fixed
  };

  const gas = await publicClient.estimateContractGas(transactionRequest);

  return { ...transactionRequest, gas };
};
