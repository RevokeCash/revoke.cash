// RPC endpoints of providers that need an API key. The key is added where the URL is used: servers add their own
// key, and the browser (which has no keys) sends its calls through the RPC proxy in apps/rpc-proxy.
export type RpcProvider = 'alchemy' | 'drpc';

export interface ProviderRpc {
  provider: RpcProvider;
  network: string;
}

export type RpcProviderApiKeys = Partial<Record<RpcProvider, string>>;

export const alchemyRpc = (network: string): ProviderRpc => ({ provider: 'alchemy', network });

export const drpcRpc = (network: string): ProviderRpc => ({ provider: 'drpc', network });

export const buildProviderRpcUrl = (
  { provider, network }: ProviderRpc,
  apiKeys: RpcProviderApiKeys,
): string | undefined => {
  const apiKey = apiKeys[provider];
  if (!apiKey) return undefined;

  if (provider === 'alchemy') return `https://${network}.g.alchemy.com/v2/${apiKey}`;
  return `https://lb.drpc.live/${network}/${apiKey}`;
};
