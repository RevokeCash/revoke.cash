'use client';

import {
  type AddressData,
  type AllowanceUpdateProperties,
  applyRevokeToAllowances,
  applyUpdateToAllowances,
  type OnUpdate,
  type TokenAllowanceData,
} from '@revoke.cash/core/allowances';
import { isNullish } from '@revoke.cash/core/utils';
import { isSmartContractError, isTokenContractError, isTooMuchActivityError } from '@revoke.cash/core/utils/errors';
import { useQuery } from '@tanstack/react-query';
import { dtoKy } from 'lib/ky';
import analytics from 'lib/utils/analytics';
import { useCallback, useMemo } from 'react';
import type { Address } from 'viem';
import { queryClient } from '../QueryProvider';
import { useEnrichAllowances } from './useEnrichAllowances';

// Loads the approvals of an address on a single chain. The backend indexes the address on demand in this request
export const useAddressData = (address: Address, chainId: number) => {
  const { data, isLoading, error } = useQuery<AddressData, Error>({
    queryKey: getAddressDataQueryKey(address, chainId),
    queryFn: () => fetchAddressData(address, chainId),
    // Permanent address errors fail in the same way again, so only other errors are tried once more
    retry: (failureCount, error) => !isNonRetryableError(error) && failureCount < 1,
    enabled: !isNullish(address) && !isNullish(chainId),
  });

  const chainAllowances = useMemo(() => {
    return [{ chainId, allowances: data?.allowances ?? [] }];
  }, [chainId, data?.allowances]);

  const [enrichedAllowances] = useEnrichAllowances({ owner: address, chainAllowances });
  const allowances = data ? enrichedAllowances : undefined;

  const onUpdate: OnUpdate = useCallback(
    async (allowance: TokenAllowanceData, updatedProperties: AllowanceUpdateProperties = {}) => {
      const queryKey = getAddressDataQueryKey(address, allowance.chainId);

      queryClient.setQueryData<AddressData | undefined>(queryKey, (addressData) => {
        if (!addressData) return addressData;

        const updatedAllowances =
          !updatedProperties.amount || updatedProperties.amount === 0n
            ? applyRevokeToAllowances(addressData.allowances, allowance)
            : applyUpdateToAllowances(addressData.allowances, allowance, updatedProperties);

        return { ...addressData, allowances: updatedAllowances };
      });
    },
    [address],
  );

  return { allowances, events: data?.events, isLoading, error, onUpdate };
};

const getAddressDataQueryKey = (address: Address, chainId: number) => ['address-data', address, chainId] as const;

const isNonRetryableError = (error: Error): boolean => {
  return isTooMuchActivityError(error) || isTokenContractError(error) || isSmartContractError(error);
};

const fetchAddressData = async (address: Address, chainId: number): Promise<AddressData> => {
  const addressData = await dtoKy
    .post(`/api/${chainId}/allowances/${address}?mode=on-demand`, { retry: { limit: 3, statusCodes: [429] } })
    .json<AddressData>();

  analytics.track('Fetched Allowances', { account: address, chainId });

  return addressData;
};
