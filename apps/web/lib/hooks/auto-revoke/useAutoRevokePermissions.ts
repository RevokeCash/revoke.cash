import type { AutoRevokePermission, SubscriptionPermissions } from '@revoke.cash/core/auto-revoke/permissions';
import { isNullish } from '@revoke.cash/core/utils';
import { useQuery } from '@tanstack/react-query';
import ky from 'lib/ky';
import type { Address } from 'viem';

const getAddressPermissionsQueryKey = (address: Address) => ['auto-revoke', 'permissions', address] as const;

const getSubscriptionPermissionsQueryKey = (subscriptionId?: string) =>
  ['auto-revoke', 'subscription-permissions', subscriptionId] as const;

export const useAddressAutoRevokePermissions = (address: Address, enabled: boolean) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: getAddressPermissionsQueryKey(address),
    queryFn: async () => ky.get('/api/auto-revoke/permissions').json<AutoRevokePermission[]>(),
    enabled,
    // Coming back from MetaMask after the smart account upgrade clears the warning without a reload
    refetchOnWindowFocus: (query) =>
      Boolean(query.state.data?.some((permission) => permission.isActive && !permission.accountUpgraded)),
  });

  return {
    permissions: data ?? [],
    isLoading,
    isError,
  };
};

export const useSubscriptionAutoRevokePermissions = (subscriptionId: string | undefined, enabled: boolean) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: getSubscriptionPermissionsQueryKey(subscriptionId),
    queryFn: async () =>
      ky.get(`/api/auto-revoke/subscriptions/${subscriptionId}/permissions`).json<SubscriptionPermissions>(),
    enabled: enabled && !isNullish(subscriptionId),
  });

  return {
    permissions: data?.permissions ?? [],
    optedInAddresses: data?.optedInAddresses ?? [],
    isLoading,
    isError,
  };
};
