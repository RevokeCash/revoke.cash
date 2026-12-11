'use client';

import type { AutoRevokeRules } from '@revoke.cash/core/auto-revoke/evaluation/rules';
import type { AutoRevokePermission } from '@revoke.cash/core/auto-revoke/permissions';
import { shortenAddress } from '@revoke.cash/core/utils/formatting';
import Divider from 'components/common/Divider';
import Href from 'components/common/Href';
import NoticeBanner from 'components/common/NoticeBanner';
import type { useAddressAutoRevokeRules } from 'lib/hooks/auto-revoke/useAutoRevokeRules';
import { useAutoRevokeSupport } from 'lib/hooks/auto-revoke/useAutoRevokeSupport';
import { useTranslations } from 'next-intl';
import { type Address, isAddressEqual } from 'viem';
import AutoRevokePermissions from './AutoRevokePermissions';
import AutoRevokeRulesEditor from './AutoRevokeRulesEditor';
import AutoRevokeRulesSourceSelect from './AutoRevokeRulesSourceSelect';

interface Props {
  account: Address;
  addresses: Address[];
  permissions: AutoRevokePermission[];
  optedInAddresses: Address[];
  isAdmin: boolean;
  addressRules: ReturnType<typeof useAddressAutoRevokeRules>;
  effectiveRules: AutoRevokeRules | null;
  updateRules: (rules: Partial<AutoRevokeRules>) => void;
  isPreview?: boolean;
}

const AutoRevokeSectionContent = ({
  account,
  addresses,
  permissions,
  optedInAddresses,
  isAdmin,
  addressRules,
  effectiveRules,
  updateRules,
  isPreview = false,
}: Props) => {
  const t = useTranslations();
  const { supportsAutoRevoke } = useAutoRevokeSupport();

  const isUsingSubscriptionDefaults = !isAdmin && addressRules.rulesSource?.type === 'subscription';

  const managedByLabel =
    isUsingSubscriptionDefaults && addressRules.rulesSource?.type === 'subscription'
      ? t('account.auto_revoke.rules.managed_by', { owner: shortenAddress(addressRules.rulesSource.ownerAddress, 6) })
      : undefined;

  const connectedWalletPermissions = permissions.filter(
    (permission) => isAddressEqual(permission.address, account) && permission.isActive,
  );
  const connectedWalletNeedsSetup = connectedWalletPermissions.length === 0;
  const connectedWalletNeedsUpgrade = connectedWalletPermissions.some((permission) => !permission.accountUpgraded);

  return (
    <div className="flex flex-col gap-4">
      {connectedWalletNeedsUpgrade && !isPreview && (
        <NoticeBanner
          style="warning"
          action={
            <Href
              href="https://support.metamask.io/configure/accounts/switch-to-or-revert-from-a-smart-account"
              external
              underline="always"
              className="text-sm"
            >
              {t('common.buttons.learn_more')}
            </Href>
          }
        >
          {t('account.auto_revoke.permissions.account_not_upgraded_banner')}
        </NoticeBanner>
      )}

      {connectedWalletNeedsSetup && supportsAutoRevoke && !isPreview && (
        <NoticeBanner
          style="info"
          action={
            <Href href="/premium/automated-revoking" router underline="always" className="text-sm">
              {t('common.buttons.learn_more')}
            </Href>
          }
        >
          {t('account.auto_revoke.setup.get_started')}
        </NoticeBanner>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <AutoRevokePermissions
          addresses={addresses}
          connectedAddress={account}
          permissions={permissions}
          optedInAddresses={optedInAddresses}
          isAdmin={isAdmin}
        />

        <div className="min-w-0 flex flex-col gap-4 border-t border-zinc-200 dark:border-zinc-800 pt-4 lg:border-t-0 lg:pt-0 lg:border-l lg:pl-6">
          {!isAdmin && addressRules.rulesSource && (
            <>
              <AutoRevokeRulesSourceSelect
                rulesSource={addressRules.rulesSource}
                availableSubscriptions={addressRules.availableSubscriptions}
                onSwitchRulesSource={addressRules.switchRulesSource}
                isSwitching={addressRules.isSwitchingRulesSource}
              />
              <Divider />
            </>
          )}

          {effectiveRules && (
            <AutoRevokeRulesEditor
              rules={effectiveRules}
              onUpdate={updateRules}
              isAdmin={isAdmin}
              readOnly={isUsingSubscriptionDefaults}
              managedByLabel={managedByLabel}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default AutoRevokeSectionContent;
