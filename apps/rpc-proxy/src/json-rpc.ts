import { RPC_BATCH_SIZE } from '@revoke.cash/core/constants';
import { deduplicateArray, isNullish } from '@revoke.cash/core/utils';

// Only the methods that the revoke.cash web app sends. Everything else (log scans with eth_getLogs, block crawling with
// eth_getBlockReceipts, traces, provider-specific methods, wallet methods that wallets forward) is refused.
const ALLOWED_METHODS = new Set([
  'eth_blockNumber',
  'eth_call',
  'eth_chainId',
  'eth_estimateGas',
  'eth_feeHistory',
  'eth_gasPrice',
  'eth_getBalance',
  'eth_getBlockByNumber',
  'eth_getCode',
  'eth_getTransactionByHash',
  'eth_getTransactionCount',
  'eth_getTransactionReceipt',
  'eth_maxPriorityFeePerGas',
  'net_version',
]);

// High-CU or crawler-targeted methods that the web app rarely calls count for more units in the rate limiter
const METHOD_RATE_LIMIT_WEIGHTS: Record<string, number> = {
  eth_estimateGas: 3,
  eth_getBalance: 5,
  eth_getTransactionByHash: 5,
  eth_getTransactionCount: 5,
};

const FULL_BLOCK_RATE_LIMIT_WEIGHT = 10;

const STATIC_CHAIN_ID_METHODS = new Set(['eth_chainId', 'net_version']);

// Largest viem Multicall3 chunk is 256 no-arg reads (98,442 chars, or 110,750 deployless)
export const MAX_ETH_CALL_DATA_LENGTH = 131_072;

// Full batch of max-sized eth_call payloads plus JSON framing
export const MAX_BODY_SIZE = RPC_BATCH_SIZE * (MAX_ETH_CALL_DATA_LENGTH + 1_024);

// Constant prefix of viem's deployless Multicall3 eth_call (verified against viem in index.test.ts)
const DEPLOYLESS_MULTICALL3_PREFIX_LENGTH = 12_190;
const DEPLOYLESS_MULTICALL3_PREFIX_SHA256 = '5af1c57421c416e08a81e83552e91be176e99e066e6519f05d7343eda317ba6f';

export const PARSE_ERROR_BODY = JSON.stringify({
  jsonrpc: '2.0',
  id: null,
  error: { code: -32700, message: 'Invalid JSON-RPC request' },
});

export interface JsonRpcCall {
  id?: string | number | null;
  method: string;
  params?: unknown;
}

export interface JsonRpcRequest {
  calls: JsonRpcCall[];
  isBatch: boolean;
}

interface DisallowedCallError {
  code: number;
  message: string;
  label: string;
}

export const parseJsonRpcRequest = (body: string): JsonRpcRequest | undefined => {
  try {
    const parsed: unknown = JSON.parse(body);
    const isBatch = Array.isArray(parsed);
    const calls: unknown[] = isBatch ? parsed : [parsed];

    if (calls.length === 0 || calls.length > RPC_BATCH_SIZE) return undefined;
    if (!calls.every(isJsonRpcCall)) return undefined;

    return { calls, isBatch };
  } catch {
    return undefined;
  }
};

const isJsonRpcCall = (value: unknown): value is JsonRpcCall => {
  return typeof value === 'object' && value !== null && typeof (value as JsonRpcCall).method === 'string';
};

// Validates every call and builds one JSON-RPC error per call so viem can match each error to its request id
export const findDisallowedCalls = async (
  jsonRpcRequest: JsonRpcRequest,
): Promise<{ labels: string[]; responseBody: string } | undefined> => {
  const errors = await Promise.all(jsonRpcRequest.calls.map(getDisallowedCallError));
  const labels = deduplicateArray(
    errors.map((error) => error?.label).filter((label): label is string => Boolean(label)),
  );
  if (labels.length === 0) return undefined;

  const responseErrors = jsonRpcRequest.calls.map((call, index) => {
    const disallowedError = errors[index];

    return {
      jsonrpc: '2.0',
      id: call.id ?? null,
      error: disallowedError
        ? { code: disallowedError.code, message: disallowedError.message }
        : { code: -32601, message: 'Request contains a call that is not allowed by the revoke.cash RPC proxy' },
    };
  });

  return {
    labels,
    responseBody: JSON.stringify(jsonRpcRequest.isBatch ? responseErrors : responseErrors[0]),
  };
};

// Answers purely static chain ID calls locally for 0 upstream CU
export const createStaticResponseBody = ({ calls, isBatch }: JsonRpcRequest, chainId: number): string | undefined => {
  if (!calls.every((call) => STATIC_CHAIN_ID_METHODS.has(call.method))) return undefined;

  const responses = calls.map((call) => ({
    jsonrpc: '2.0',
    id: call.id ?? null,
    result: call.method === 'eth_chainId' ? `0x${chainId.toString(16)}` : String(chainId),
  }));

  return JSON.stringify(isBatch ? responses : responses[0]);
};

export const getRateLimitWeight = (calls: JsonRpcCall[]): number => {
  return calls.reduce((totalWeight, call) => totalWeight + getCallRateLimitWeight(call), 0);
};

const getCallRateLimitWeight = (call: JsonRpcCall): number => {
  if (call.method === 'eth_getBlockByNumber' && Array.isArray(call.params) && call.params[1] === true) {
    return FULL_BLOCK_RATE_LIMIT_WEIGHT;
  }

  return METHOD_RATE_LIMIT_WEIGHTS[call.method] ?? 1;
};

const getDisallowedCallError = async (call: JsonRpcCall): Promise<DisallowedCallError | undefined> => {
  if (!ALLOWED_METHODS.has(call.method)) {
    return {
      code: -32601,
      message: `Method not allowed by the revoke.cash RPC proxy: ${call.method}`,
      label: call.method,
    };
  }

  if (call.method === 'eth_call') return validateEthCall(call);
  if (call.method === 'eth_estimateGas') return validateEthEstimateGas(call);

  return undefined;
};

const validateEthCall = async (call: JsonRpcCall): Promise<DisallowedCallError | undefined> => {
  if (!Array.isArray(call.params) || call.params.length === 0) return undefined;

  if (hasStateOverrideParams(call.params)) {
    return {
      code: -32602,
      message: 'State overrides in eth_call are not allowed by the revoke.cash RPC proxy',
      label: 'eth_call(stateOverride)',
    };
  }

  const transaction = call.params[0];
  if (typeof transaction !== 'object' || transaction === null) return undefined;

  const { to, data, input } = transaction as { to?: unknown; data?: unknown; input?: unknown };
  const dataFields = [data, input].filter((value): value is string => typeof value === 'string');

  if (dataFields.some((value) => value.length > MAX_ETH_CALL_DATA_LENGTH)) {
    return {
      code: -32602,
      message: 'eth_call data exceeds maximum allowed size',
      label: 'eth_call(data_too_large)',
    };
  }

  const hasTargetAddress = typeof to === 'string' && to.length > 0;
  if (!hasTargetAddress) {
    const isAllowedDeployless = dataFields.length === 1 && (await isDeploylessMulticall3Data(dataFields[0]));
    if (!isAllowedDeployless) {
      return {
        code: -32602,
        message: 'Deployless eth_call is only allowed for Multicall3',
        label: 'eth_call(deployless)',
      };
    }
  }

  return undefined;
};

const validateEthEstimateGas = (call: JsonRpcCall): DisallowedCallError | undefined => {
  if (!Array.isArray(call.params) || call.params.length === 0) return undefined;

  if (hasStateOverrideParams(call.params)) {
    return {
      code: -32602,
      message: 'State overrides in eth_estimateGas are not allowed by the revoke.cash RPC proxy',
      label: 'eth_estimateGas(stateOverride)',
    };
  }

  const transaction = call.params[0];
  if (typeof transaction !== 'object' || transaction === null) return undefined;

  // Without a target address the node runs the data as contract creation code
  const { to } = transaction as { to?: unknown };
  const hasTargetAddress = typeof to === 'string' && to.length > 0;
  if (!hasTargetAddress) {
    return {
      code: -32602,
      message: 'Contract creation in eth_estimateGas is not allowed by the revoke.cash RPC proxy',
      label: 'eth_estimateGas(deployless)',
    };
  }

  return undefined;
};

const hasStateOverrideParams = (params: unknown[]): boolean => {
  return params.slice(2).some((param) => !isNullish(param));
};

const isDeploylessMulticall3Data = async (callData: string): Promise<boolean> => {
  if (callData.length <= DEPLOYLESS_MULTICALL3_PREFIX_LENGTH) return false;

  const prefixBytes = new TextEncoder().encode(callData.slice(0, DEPLOYLESS_MULTICALL3_PREFIX_LENGTH).toLowerCase());
  const digestBuffer = await crypto.subtle.digest('SHA-256', prefixBytes);
  const digestHex = Array.from(new Uint8Array(digestBuffer), (byte) => byte.toString(16).padStart(2, '0')).join('');

  return digestHex === DEPLOYLESS_MULTICALL3_PREFIX_SHA256;
};
