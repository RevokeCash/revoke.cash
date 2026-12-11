'use client';

import AddressRow from 'components/account/AddressRow';
import StatusLabel from 'components/common/StatusLabel';
import { useTranslations } from 'next-intl';
import type { Address } from 'viem';

interface Props {
  address: Address;
}

// Members that did not opt in to the subscription's rules are listed without their permissions
const AutoRevokeOwnRulesRow = ({ address }: Props) => {
  const t = useTranslations();

  return (
    <div className="py-2">
      <AddressRow address={address}>
        <StatusLabel status="neutral" className="whitespace-nowrap">
          {t('account.auto_revoke.permissions.own_rules')}
        </StatusLabel>
      </AddressRow>
      <p className="text-xs text-zinc-500 dark:text-zinc-400">
        {t('account.auto_revoke.permissions.own_rules_description')}
      </p>
    </div>
  );
};

export default AutoRevokeOwnRulesRow;
