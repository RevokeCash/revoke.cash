import { getChainConfig } from '@revoke.cash/core/chains';
import { deduplicateArray } from '@revoke.cash/core/utils';
import { getRateLimitKey } from '@revoke.cash/core/utils/rate-limit';
import {
  createStaticResponseBody,
  findDisallowedCalls,
  getRateLimitWeight,
  type JsonRpcRequest,
  MAX_BODY_SIZE,
  PARSE_ERROR_BODY,
  parseJsonRpcRequest,
} from './json-rpc';
import { logThrottled } from './logging';

// "log" only logs what would be refused, "enforce" also refuses it
export type ProtectionMode = 'log' | 'enforce';

// Forwards JSON-RPC calls from the revoke.cash web app to the keyed RPC providers (Alchemy, dRPC), so their API keys
// never reach the browser. Requests go to POST /rpc/<chainId>.
export interface Env {
  ALCHEMY_API_KEY: string;
  DRPC_API_KEY: string;
  RATE_LIMIT_MODE: ProtectionMode;
  IP_RATE_LIMITER: RateLimit;
}

// The Origin header is easy to fake, so it only stops casual direct reuse. The method allowlist, Cloudflare edge
// bot/WAF rules, and the per-IP rate limit are the real protection.
const ALLOWED_ORIGINS = ['https://revoke.cash', 'http://localhost:3000', 'https://localhost:3443'];
const VERCEL_PREVIEW_ORIGIN_PATTERN = /^https:\/\/revoke-cash-[a-z0-9-]+-lahana\.vercel\.app$/;
const RPC_PATH_PATTERN = /^\/rpc\/(\d+)$/;

export const handleRequest = async (request: Request, env: Env): Promise<Response> => {
  const origin = request.headers.get('Origin');
  if (!origin || !isAllowedOrigin(origin)) return new Response('Origin not allowed', { status: 403 });

  const corsHeaders = getCorsHeaders(origin);
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: corsHeaders });
  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: corsHeaders });

  const chainId = parseChainId(new URL(request.url).pathname);
  const upstreamUrl = chainId
    ? getChainConfig(chainId)?.getProviderRpcUrl({ alchemy: env.ALCHEMY_API_KEY, drpc: env.DRPC_API_KEY })
    : undefined;
  if (!chainId || !upstreamUrl) {
    return new Response('Chain not served by this proxy', { status: 404, headers: corsHeaders });
  }

  const body = await readRequestBody(request);
  if (body === undefined) return new Response('Payload too large', { status: 413, headers: corsHeaders });

  const jsonRpcRequest = parseJsonRpcRequest(body);
  if (!jsonRpcRequest) return jsonResponse(PARSE_ERROR_BODY, 400, corsHeaders);

  const clientKey = getRateLimitKey(request.headers.get('CF-Connecting-IP') ?? 'unknown');
  const logDetails = { chainId, ...getClientNetwork(request) };

  const disallowedCalls = await findDisallowedCalls(jsonRpcRequest);
  if (disallowedCalls) {
    logThrottled('method_not_allowed', clientKey, { ...logDetails, disallowedMethods: disallowedCalls.labels });
    return jsonResponse(disallowedCalls.responseBody, 200, corsHeaders);
  }

  const staticResponseBody = createStaticResponseBody(jsonRpcRequest, chainId);
  if (staticResponseBody) return jsonResponse(staticResponseBody, 200, corsHeaders);

  if (await isOverRateLimit(env, clientKey, logDetails, jsonRpcRequest)) {
    return new Response('Too many requests', { status: 429, headers: corsHeaders });
  }

  const upstreamResponse = await fetch(upstreamUrl, {
    method: 'POST',
    // Without this, dRPC answers with zstd, and the Workers runtime cuts those answers off at their compressed length
    headers: { 'Content-Type': 'application/json', 'Accept-Encoding': 'gzip, br' },
    body,
  });

  return new Response(upstreamResponse.body, {
    status: upstreamResponse.status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
};

export default { fetch: handleRequest };

const isAllowedOrigin = (origin: string): boolean => {
  return ALLOWED_ORIGINS.includes(origin) || VERCEL_PREVIEW_ORIGIN_PATTERN.test(origin);
};

const parseChainId = (pathname: string): number | undefined => {
  const match = pathname.match(RPC_PATH_PATTERN);
  return match ? Number(match[1]) : undefined;
};

// Stream and stop at MAX_BODY_SIZE so chunked requests without Content-Length cannot OOM the Worker
const readRequestBody = async (request: Request): Promise<string | undefined> => {
  if (Number(request.headers.get('Content-Length')) > MAX_BODY_SIZE) return undefined;
  if (!request.body) return '';

  let body = '';
  for await (const chunk of request.body.pipeThrough(new TextDecoderStream())) {
    body += chunk;
    if (body.length > MAX_BODY_SIZE) return undefined;
  }

  return body;
};

const getCorsHeaders = (origin: string): Record<string, string> => ({
  'Access-Control-Allow-Origin': origin,
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400',
  Vary: 'Origin',
});

// Shows which networks abuse comes from, so we can block a hosting company with a Cloudflare rule
const getClientNetwork = (request: Request) => {
  const cloudflareDetails = request.cf as IncomingRequestCfProperties | undefined;

  return {
    country: cloudflareDetails?.country,
    asn: cloudflareDetails?.asn,
    networkName: cloudflareDetails?.asOrganization,
  };
};

// Every call in a batch counts (with higher weight for expensive methods), so batches do not raise the limit. In "log"
// mode we only log clients over the limit, so the limit can be tuned on real traffic before it blocks anyone.
const isOverRateLimit = async (
  env: Env,
  rateLimitKey: string,
  logDetails: Record<string, unknown>,
  jsonRpcRequest: JsonRpcRequest,
): Promise<boolean> => {
  const rateLimitWeight = getRateLimitWeight(jsonRpcRequest.calls);
  const { success } = await env.IP_RATE_LIMITER.limit({ key: rateLimitKey, delta: rateLimitWeight });
  if (success) return false;

  logThrottled('rate_limit_exceeded', rateLimitKey, {
    mode: env.RATE_LIMIT_MODE,
    ...logDetails,
    callCount: jsonRpcRequest.calls.length,
    rateLimitWeight,
    methods: getUniqueMethods(jsonRpcRequest),
  });

  return env.RATE_LIMIT_MODE === 'enforce';
};

const getUniqueMethods = (jsonRpcRequest: JsonRpcRequest) => {
  return deduplicateArray(jsonRpcRequest.calls.map((call) => call.method));
};

const jsonResponse = (body: string, status: number, headers: Record<string, string>): Response => {
  return new Response(body, { status, headers: { ...headers, 'Content-Type': 'application/json' } });
};
