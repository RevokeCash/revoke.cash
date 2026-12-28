import { getChainConfig, getChainLogsRpcUrl, isBackendSupportedChain } from '@revoke.cash/core/chains';
import { SupportType } from '@revoke.cash/core/chains/Chain';
import { DivideAndConquerLogsProvider, type DivideAndConquerOptions } from './DivideAndConquerLogsProvider';
import type { LogsProvider } from './LogsProvider';
import { ScriptLogsProvider } from './ScriptLogsProvider';
import { SingleTopic0LogsProvider, type SingleTopic0Options } from './SingleTopic0LogsProvider';
import { ViemLogsProvider } from './ViemLogsProvider';

export { DatabaseLogsProvider } from './DatabaseLogsProvider';
export { DivideAndConquerLogsProvider } from './DivideAndConquerLogsProvider';
export type { LogsProvider } from './LogsProvider';
export { ScriptLogsProvider } from './ScriptLogsProvider';
export { SingleTopic0LogsProvider, type SingleTopic0Options } from './SingleTopic0LogsProvider';
export { ViemLogsProvider } from './ViemLogsProvider';

const EXPLORER_SUPPORT_TYPES = [SupportType.ETHERSCAN, SupportType.BLOCKSCOUT, SupportType.ROUTESCAN];

export const getScriptLogsProvider = (chainId: number): LogsProvider => {
  if (isBackendSupportedChain(chainId)) {
    return withSingleTopic0Requests(
      new DivideAndConquerLogsProvider(new ScriptLogsProvider(chainId), { splitOnRequestSize: true }),
    );
  }

  return getRpcLogsProvider(chainId, { splitOnRequestSize: true });
};

// Explorer APIs cannot take a list of topic0s, while RPCs, HyperSync and Covalent can
export const withSingleTopic0Requests = (logsProvider: LogsProvider, options?: SingleTopic0Options): LogsProvider => {
  const isExplorerChain = EXPLORER_SUPPORT_TYPES.includes(getChainConfig(logsProvider.chainId).type);
  return isExplorerChain ? new SingleTopic0LogsProvider(logsProvider, options) : logsProvider;
};

export const getRpcLogsProvider = (
  chainId: number,
  divideAndConquerOptions?: DivideAndConquerOptions,
): LogsProvider => {
  return new DivideAndConquerLogsProvider(
    new ViemLogsProvider(chainId, getChainLogsRpcUrl(chainId)),
    divideAndConquerOptions,
  );
};
