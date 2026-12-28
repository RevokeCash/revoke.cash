import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, it, mock } from 'node:test';
import { ERC20_ABI } from '@revoke.cash/core/abis';
import { createViemPublicClientForChain } from '@revoke.cash/core/chains';
import { ChainId } from '@revoke.cash/core/chains/ids';
import { DUMMY_ADDRESS, RPC_BATCH_SIZE } from '@revoke.cash/core/constants';
import { getRateLimitKey } from '@revoke.cash/core/utils/rate-limit';
import { type Env, handleRequest } from './index';
import { MAX_BODY_SIZE, MAX_ETH_CALL_DATA_LENGTH } from './json-rpc';

const UPSTREAM_RESULT = { jsonrpc: '2.0', id: 1, result: '0x1' };

const createEnv = ({ isUnderLimit = true, ...overrides }: Partial<Env> & { isUnderLimit?: boolean } = {}): Env => ({
  ALCHEMY_API_KEY: 'alchemy-test-key',
  DRPC_API_KEY: 'drpc-test-key',
  RATE_LIMIT_MODE: 'log',
  IP_RATE_LIMITER: { limit: async () => ({ success: isUnderLimit }) },
  ...overrides,
});

const createRequest = ({
  path = `/rpc/${ChainId.Ethereum}`,
  body = { jsonrpc: '2.0', id: 1, method: 'eth_blockNumber', params: [] } as unknown,
  origin = 'https://revoke.cash' as string | null,
  method = 'POST',
  clientIp = '203.0.113.7',
} = {}) => {
  const headers: Record<string, string> = { 'Content-Type': 'application/json', 'CF-Connecting-IP': clientIp };
  if (origin) headers.Origin = origin;

  return new Request(`https://revoke.cash${path}`, {
    method,
    headers,
    body: method === 'POST' ? (typeof body === 'string' ? body : JSON.stringify(body)) : undefined,
  });
};

const mockUpstream = () => {
  return mock.method(globalThis, 'fetch', async () => Response.json(UPSTREAM_RESULT));
};

// Captures the raw HTTP bodies viem sends for concurrent no-arg reads
const captureViemRequestBodies = async (readCount: number, blockNumber?: bigint): Promise<string[]> => {
  const requestBodies: string[] = [];
  mock.method(globalThis, 'fetch', async (_url: unknown, init?: RequestInit) => {
    requestBodies.push(String(init?.body));
    return Response.json(UPSTREAM_RESULT);
  });

  const viemClient = createViemPublicClientForChain(ChainId.Ethereum, 'https://revoke.cash/rpc/1', blockNumber, {
    retryCount: 0,
  });
  await Promise.allSettled(
    Array.from({ length: readCount }, (_, index) =>
      viemClient.readContract({
        address: `0x${(index + 1).toString(16).padStart(40, '0')}`,
        abi: ERC20_ABI,
        functionName: 'symbol',
      }),
    ),
  );

  mock.restoreAll();
  mock.method(console, 'log', () => {});
  return requestBodies;
};

describe('rpc-proxy', () => {
  beforeEach(() => mock.method(console, 'log', () => {}));
  afterEach(() => mock.restoreAll());

  it('refuses requests without an Origin header', async () => {
    const upstream = mockUpstream();
    const response = await handleRequest(createRequest({ origin: null }), createEnv());

    assert.equal(response.status, 403);
    assert.equal(upstream.mock.callCount(), 0);
  });

  it('refuses requests from other origins', async () => {
    const response = await handleRequest(createRequest({ origin: 'https://evil.example' }), createEnv());
    assert.equal(response.status, 403);
  });

  it('answers CORS preflight requests from revoke.cash and Vercel previews', async () => {
    for (const origin of ['https://revoke.cash', 'https://revoke-cash-git-some-branch-lahana.vercel.app']) {
      const response = await handleRequest(createRequest({ method: 'OPTIONS', origin }), createEnv());

      assert.equal(response.status, 204);
      assert.equal(response.headers.get('Access-Control-Allow-Origin'), origin);
      assert.equal(response.headers.get('Access-Control-Allow-Headers'), 'Content-Type');
    }
  });

  it('forwards allowed calls to Alchemy with the key from the Worker secrets', async () => {
    const upstream = mockUpstream();
    const response = await handleRequest(createRequest(), createEnv());

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), UPSTREAM_RESULT);
    assert.equal(response.headers.get('Access-Control-Allow-Origin'), 'https://revoke.cash');
    assert.equal(upstream.mock.calls[0].arguments[0], 'https://eth-mainnet.g.alchemy.com/v2/alchemy-test-key');
  });

  it('forwards batches to dRPC chains', async () => {
    const upstream = mockUpstream();
    const body = [
      { jsonrpc: '2.0', id: 1, method: 'eth_chainId', params: [] },
      {
        jsonrpc: '2.0',
        id: 2,
        method: 'eth_call',
        params: [{ to: DUMMY_ADDRESS, data: '0x95d89b41' }, 'latest'],
      },
    ];
    const response = await handleRequest(createRequest({ path: `/rpc/${ChainId.ArbitrumNova}`, body }), createEnv());

    assert.equal(response.status, 200);
    assert.equal(upstream.mock.calls[0].arguments[0], 'https://lb.drpc.live/arbitrum-nova/drpc-test-key');
    assert.equal(upstream.mock.calls[0].arguments[1]?.body, JSON.stringify(body));
    assert.equal(new Headers(upstream.mock.calls[0].arguments[1]?.headers).get('Accept-Encoding'), 'gzip, br');
  });

  it('does not serve chains with a public RPC, unknown chains, or non-/rpc paths', async () => {
    for (const path of [`/rpc/${ChainId.Elysium}`, '/rpc/123456789', '/rpc/', '/rpc/abc', `/${ChainId.Ethereum}`]) {
      const response = await handleRequest(createRequest({ path }), createEnv());
      assert.equal(response.status, 404, path);
    }
  });

  it('refuses request bodies larger than MAX_BODY_SIZE', async () => {
    const upstream = mockUpstream();
    const oversizedBody = JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method: 'eth_call',
      params: [{ to: DUMMY_ADDRESS, data: `0x${'00'.repeat(MAX_BODY_SIZE)}` }],
    });
    const response = await handleRequest(createRequest({ body: oversizedBody }), createEnv());

    assert.equal(response.status, 413);
    assert.equal(upstream.mock.callCount(), 0);
  });

  it('stops reading a request body without a Content-Length header at MAX_BODY_SIZE', async () => {
    const upstream = mockUpstream();
    const endlessBody = new ReadableStream<Uint8Array>({
      pull: (controller) => controller.enqueue(new TextEncoder().encode('0'.repeat(65_536))),
    });
    // Node requires duplex for stream bodies, which Workers types omit
    const request = new Request(`https://revoke.cash/rpc/${ChainId.Ethereum}`, {
      method: 'POST',
      headers: { Origin: 'https://revoke.cash', 'CF-Connecting-IP': '203.0.113.7' },
      body: endlessBody,
      duplex: 'half',
    } as RequestInit);
    const response = await handleRequest(request, createEnv());

    assert.equal(response.status, 413);
    assert.equal(upstream.mock.callCount(), 0);
  });

  it('answers disallowed methods with one JSON-RPC error per call and does not forward them', async () => {
    const upstream = mockUpstream();
    const body = [
      { jsonrpc: '2.0', id: 1, method: 'eth_blockNumber', params: [] },
      { jsonrpc: '2.0', id: 2, method: 'eth_getBlockReceipts', params: ['latest'] },
    ];
    const response = await handleRequest(createRequest({ body, clientIp: '203.0.113.20' }), createEnv());
    const errors = (await response.json()) as Array<{ id: number; error: { code: number; message: string } }>;

    assert.equal(upstream.mock.callCount(), 0);
    assert.deepEqual(
      errors.map(({ id, error }) => [id, error.code]),
      [
        [1, -32601],
        [2, -32601],
      ],
    );
    assert.match(errors[1].error.message, /eth_getBlockReceipts/);
  });

  it('allows eth_getBlockByNumber with full transactions (for waitForTransactionReceipt) with weight 10', async () => {
    const upstream = mockUpstream();
    const limit = mock.fn(async (_options: RateLimitOptions) => ({ success: true }));
    const body = { jsonrpc: '2.0', id: 1, method: 'eth_getBlockByNumber', params: ['latest', true] };
    const response = await handleRequest(createRequest({ body }), createEnv({ IP_RATE_LIMITER: { limit } }));

    assert.equal(response.status, 200);
    assert.equal(upstream.mock.callCount(), 1);
    assert.deepEqual(limit.mock.calls[0].arguments[0], { key: '203.0.113.7', delta: 10 });
  });

  it('refuses state overrides on eth_call and eth_estimateGas', async () => {
    const upstream = mockUpstream();
    const transaction = { to: DUMMY_ADDRESS, data: '0x95d89b41' };
    const stateOverride = { [DUMMY_ADDRESS]: { balance: '0x1' } };

    for (const method of ['eth_call', 'eth_estimateGas']) {
      const body = { jsonrpc: '2.0', id: 1, method, params: [transaction, 'latest', stateOverride] };
      const response = await handleRequest(
        createRequest({ body, clientIp: `203.0.113.${method.length}` }),
        createEnv(),
      );
      const { error } = (await response.json()) as { error: { code: number } };

      assert.equal(error.code, -32602, method);
    }

    assert.equal(upstream.mock.callCount(), 0);
  });

  it('refuses eth_call with oversized data', async () => {
    const upstream = mockUpstream();
    const body = {
      jsonrpc: '2.0',
      id: 1,
      method: 'eth_call',
      params: [{ to: DUMMY_ADDRESS, data: `0x${'ab'.repeat(MAX_ETH_CALL_DATA_LENGTH / 2)}` }, 'latest'],
    };
    const response = await handleRequest(createRequest({ body, clientIp: '203.0.113.26' }), createEnv());
    const { error } = (await response.json()) as { error: { code: number } };

    assert.equal(error.code, -32602);
    assert.equal(upstream.mock.callCount(), 0);
  });

  it('allows viem deployless Multicall3 eth_call and refuses arbitrary deployless eth_call', async () => {
    const upstream = mockUpstream();

    const arbitraryDeploylessBody = {
      jsonrpc: '2.0',
      id: 1,
      method: 'eth_call',
      params: [{ data: '0x6080604052600080fd' }, 'latest'],
    };
    const rejectedResponse = await handleRequest(
      createRequest({ body: arbitraryDeploylessBody, clientIp: '203.0.113.27' }),
      createEnv(),
    );
    const { error } = (await rejectedResponse.json()) as { error: { code: number } };
    assert.equal(error.code, -32602);
    assert.equal(upstream.mock.callCount(), 0);

    // Block 1 triggers deployless Multicall3 on Ethereum
    const [capturedBody] = await captureViemRequestBodies(2, 1n);

    assert.ok(capturedBody);
    const allowedUpstream = mockUpstream();
    const allowedResponse = await handleRequest(createRequest({ body: capturedBody }), createEnv());

    assert.equal(allowedResponse.status, 200);
    assert.equal(allowedUpstream.mock.callCount(), 1);
  });

  it('accepts a full batch of the largest multicall chunks that viem makes', async () => {
    // Viem chunks multicall at 1,024 bytes of calldata (256 no-arg reads); block 1 triggers deployless mode
    const cases = [
      { blockNumber: undefined, largestEthCallDataLength: 98_442 },
      { blockNumber: 1n, largestEthCallDataLength: 110_750 },
    ];

    for (const { blockNumber, largestEthCallDataLength } of cases) {
      const [requestBody, ...otherRequestBodies] = await captureViemRequestBodies(256, blockNumber);
      const [largestCall] = [JSON.parse(requestBody)].flat() as Array<{ params: [{ data: string }] }>;
      const fullBatch = Array.from({ length: RPC_BATCH_SIZE }, (_, index) => ({ ...largestCall, id: index }));

      const upstream = mockUpstream();
      const response = await handleRequest(createRequest({ body: fullBatch }), createEnv());

      assert.equal(otherRequestBodies.length, 0);
      assert.equal(largestCall.params[0].data.length, largestEthCallDataLength);
      assert.equal(response.status, 200);
      assert.equal(upstream.mock.callCount(), 1);
    }
  });

  it('refuses eth_estimateGas without a target address', async () => {
    const upstream = mockUpstream();
    const body = { jsonrpc: '2.0', id: 1, method: 'eth_estimateGas', params: [{ data: '0x6080604052600080fd' }] };
    const response = await handleRequest(createRequest({ body, clientIp: '203.0.113.28' }), createEnv());
    const { error } = (await response.json()) as { error: { code: number } };

    assert.equal(error.code, -32602);
    assert.equal(upstream.mock.callCount(), 0);
  });

  it('answers static chain ID calls locally without calling upstream or consuming rate limit', async () => {
    const upstream = mockUpstream();
    const ipLimit = mock.fn(async () => ({ success: true }));
    const env = createEnv({ IP_RATE_LIMITER: { limit: ipLimit } });

    const singleResponse = await handleRequest(
      createRequest({
        path: `/rpc/${ChainId.Polygon}`,
        body: { jsonrpc: '2.0', id: 7, method: 'eth_chainId', params: [] },
      }),
      env,
    );
    assert.deepEqual(await singleResponse.json(), { jsonrpc: '2.0', id: 7, result: '0x89' });

    const batchResponse = await handleRequest(
      createRequest({
        path: `/rpc/${ChainId.Polygon}`,
        body: [
          { jsonrpc: '2.0', id: 1, method: 'eth_chainId', params: [] },
          { jsonrpc: '2.0', id: 2, method: 'net_version', params: [] },
        ],
      }),
      env,
    );
    assert.deepEqual(await batchResponse.json(), [
      { jsonrpc: '2.0', id: 1, result: '0x89' },
      { jsonrpc: '2.0', id: 2, result: '137' },
    ]);

    assert.equal(upstream.mock.callCount(), 0);
    assert.equal(ipLimit.mock.callCount(), 0);
  });

  it('refuses bodies that are not JSON-RPC and batches that are too large', async () => {
    const tooLargeBatch = Array.from({ length: 11 }, (_, index) => ({ id: index, method: 'eth_blockNumber' }));
    for (const body of [{ id: 1 }, [], tooLargeBatch, 'not json']) {
      const response = await handleRequest(createRequest({ body }), createEnv());
      assert.equal(response.status, 400);
    }
  });

  it('only logs clients over the rate limit in log mode', async () => {
    mockUpstream();
    const log = mock.method(console, 'log', () => {});
    const response = await handleRequest(
      createRequest({ clientIp: '203.0.113.30' }),
      createEnv({ isUnderLimit: false }),
    );

    assert.equal(response.status, 200);
    assert.equal(log.mock.callCount(), 1);
    assert.match(String(log.mock.calls[0].arguments[0]), /rate_limit_exceeded/);
  });

  it('answers clients over the rate limit with 429 in enforce mode', async () => {
    const upstream = mockUpstream();
    mock.method(console, 'log', () => {});
    const response = await handleRequest(
      createRequest({ clientIp: '203.0.113.40' }),
      createEnv({ isUnderLimit: false, RATE_LIMIT_MODE: 'enforce' }),
    );

    assert.equal(response.status, 429);
    assert.equal(upstream.mock.callCount(), 0);
  });

  it('refuses log scans', async () => {
    const upstream = mockUpstream();
    mock.method(console, 'log', () => {});
    const body = { jsonrpc: '2.0', id: 1, method: 'eth_getLogs', params: [{ fromBlock: '0x0' }] };
    const response = await handleRequest(createRequest({ body, clientIp: '203.0.113.50' }), createEnv());
    const { error } = (await response.json()) as { error: { code: number } };

    assert.equal(error.code, -32601);
    assert.equal(upstream.mock.callCount(), 0);
  });

  it('counts weighted calls in a batch for the rate limit', async () => {
    mockUpstream();
    const limit = mock.fn(async (_options: RateLimitOptions) => ({ success: true }));
    const body = [
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'eth_call',
        params: [{ to: DUMMY_ADDRESS, data: '0x95d89b41' }, 'latest'],
      },
      { jsonrpc: '2.0', id: 2, method: 'eth_estimateGas', params: [] },
      { jsonrpc: '2.0', id: 3, method: 'eth_getBalance', params: [DUMMY_ADDRESS] },
      { jsonrpc: '2.0', id: 4, method: 'eth_getTransactionByHash', params: ['0x01'] },
      { jsonrpc: '2.0', id: 5, method: 'eth_getTransactionCount', params: [DUMMY_ADDRESS] },
    ];
    const response = await handleRequest(createRequest({ body }), createEnv({ IP_RATE_LIMITER: { limit } }));

    assert.equal(response.status, 200);
    // 1 (eth_call) + 1 (eth_estimateGas) + 5 (eth_getBalance) + 5 (eth_getTransactionByHash) + 5 (eth_getTransactionCount)
    assert.deepEqual(limit.mock.calls[0].arguments[0], { key: '203.0.113.7', delta: 17 });
  });

  it('logs the network and country of the client', async () => {
    mockUpstream();
    const log = mock.method(console, 'log', () => {});
    const cf = { country: 'NL', asn: 64500, asOrganization: 'Example Hosting' };
    const request = Object.assign(createRequest({ clientIp: '203.0.113.70' }), { cf });
    await handleRequest(request, createEnv({ isUnderLimit: false }));

    const logEntry = JSON.parse(String(log.mock.calls[0].arguments[0]));
    assert.deepEqual(
      [logEntry.event, logEntry.country, logEntry.asn, logEntry.networkName],
      ['rate_limit_exceeded', 'NL', 64500, 'Example Hosting'],
    );
  });

  it('counts IPv4 clients per address and IPv6 clients per /64 block', () => {
    assert.equal(getRateLimitKey('203.0.113.7'), '203.0.113.7');
    assert.equal(getRateLimitKey('::ffff:203.0.113.7'), '203.0.113.7');
    assert.equal(getRateLimitKey('2a12:da85:5274:a74f:89a6:1151:58d0:5731'), '2a12:da85:5274:a74f::/64');
    assert.equal(getRateLimitKey('2a12:DA85:5274:A74F::1'), '2a12:da85:5274:a74f::/64');
    assert.equal(getRateLimitKey('2a12:0da8::1'), '2a12:da8:0:0::/64');
  });
});
