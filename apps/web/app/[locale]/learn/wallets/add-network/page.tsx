import { ROUNDED_DOWN_NETWORK_COUNT } from '@revoke.cash/core/chains';
import LearnLayout from 'app/layouts/LearnLayout';
import ContentPageHero from 'components/common/ContentPageHero';
import NetworkDirectory from 'components/common/NetworkDirectory';
import { getSidebar } from 'lib/utils/markdown-content';
import { getSeoMetadata } from 'lib/utils/metadata';
import { getOpenGraphImageUrl } from 'lib/utils/og';
import type { Metadata, NextPage } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

interface Props {
  params: Promise<Params>;
}

interface Params {
  locale: string;
}

export const dynamic = 'error';

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return {
    title: t('learn.add_network.sidebar_title'),
    description: t('learn.add_network.hub_description', { networkCount: ROUNDED_DOWN_NETWORK_COUNT }),
    ...getSeoMetadata('/learn/wallets/add-network', locale),
    openGraph: {
      images: getOpenGraphImageUrl('/learn/wallets/add-network', locale),
    },
  };
};

const AddNetworkHubPage: NextPage<Props> = async ({ params }) => {
  const { locale } = await params;
  setRequestLocale(locale);

  const sidebar = await getSidebar(locale, 'learn');
  const t = await getTranslations({ locale });

  const meta = {
    title: t('learn.add_network.sidebar_title'),
    sidebarTitle: t('learn.add_network.sidebar_title'),
    description: t('learn.add_network.hub_description', { networkCount: ROUNDED_DOWN_NETWORK_COUNT }),
    language: locale,
    coverImage: getOpenGraphImageUrl('/learn/wallets/add-network', locale),
  };

  return (
    <LearnLayout sidebarEntries={sidebar} slug={['wallets', 'add-network']} meta={meta}>
      <ContentPageHero
        title={t('learn.add_network.sidebar_title')}
        subtitle={t('learn.add_network.hub_description', { networkCount: ROUNDED_DOWN_NETWORK_COUNT })}
        align="left"
        className="py-0 mb-6"
      />
      <NetworkDirectory basePath="/learn/wallets/add-network" showChainId />
    </LearnLayout>
  );
};

export default AddNetworkHubPage;
