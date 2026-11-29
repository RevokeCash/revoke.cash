'use client';

import NavigationTab from 'components/common/NavigationTab';
import NavigationTabs from 'components/common/NavigationTabs';
import { useAddress } from 'lib/hooks/page-context/AddressIdentityContext';
import { useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import type { ComponentProps } from 'react';

const AddressNavigation = () => {
  const t = useTranslations();
  const { addressOrName } = useParams() as { addressOrName: string };
  const { isPremium } = useAddress();

  const basePath = `/address/${addressOrName}`;
  const historyPath = `${basePath}/history`;
  const delegationsPath = `${basePath}/delegations`;
  const exploitsPath = `${basePath}/exploits`;

  return (
    <NavigationTabs className="my-4">
      <RetainedParamsNavigationTab name={t('address.navigation.allowances')} href={basePath} />
      <RetainedParamsNavigationTab name={t('address.navigation.history')} href={historyPath} />
      <RetainedParamsNavigationTab name={t('address.navigation.delegations')} href={delegationsPath} />
      {isPremium && <RetainedParamsNavigationTab name={t('address.navigation.exploits')} href={exploitsPath} />}
    </NavigationTabs>
  );
};

export default AddressNavigation;

const RetainedParamsNavigationTab = ({ name, href }: ComponentProps<typeof NavigationTab>) => {
  return <NavigationTab name={name} href={href} retainSearchParams={['chainId', 'free']} />;
};
