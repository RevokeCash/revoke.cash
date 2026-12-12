import { getChainIdFromSlug, getChainName, getChainSlug, SUPPORTED_CHAINS } from '@revoke.cash/core/chains';
import LearnLayout from 'app/layouts/LearnLayout';
import ChainDescription from 'components/common/ChainDescription';
import Divider from 'components/common/Divider';
import Prose from 'components/common/Prose';
import AddNetworkFaqSection from 'components/learn/AddNetworkFaqSection';
import AddNetworkWalletsSection from 'components/learn/AddNetworkWalletsSection';
import { locales } from 'lib/i18n/routing';
import { getSidebar } from 'lib/utils/markdown-content';
import { getSeoMetadata } from 'lib/utils/metadata';
import { getOpenGraphImageUrl } from 'lib/utils/og';
import type { Metadata, NextPage } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import AddNetworkChainSelect from './AddNetworkChainSelect';
import AddNetworkForm from './AddNetworkForm';

interface Props {
  params: Promise<Params>;
}

interface Params {
  locale: string;
  slug: string;
}

export const dynamic = 'error';
export const dynamicParams = false;

export const generateStaticParams = () => {
  const slugs = SUPPORTED_CHAINS.map(getChainSlug);
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
};

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const { locale, slug } = await params;

  const t = await getTranslations({ locale });
  const chainId = getChainIdFromSlug(slug);
  const chainName = getChainName(chainId);

  return {
    title: t('learn.add_network.title', { chainName }),
    description: t('learn.add_network.description', { chainName }),
    ...getSeoMetadata(`/learn/wallets/add-network/${slug}`, locale),
    openGraph: {
      images: getOpenGraphImageUrl(`/learn/wallets/add-network/${slug}`, locale),
    },
  };
};

const AddNewChainPage: NextPage<Props> = async ({ params }) => {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const chainId = getChainIdFromSlug(slug);
  const sidebar = await getSidebar(locale, 'learn');
  const t = await getTranslations({ locale });

  const chainName = getChainName(chainId);
  const breadcrumbs = [
    { name: t('common.nav.learn'), href: '/learn' },
    { name: t('learn.sidebar.wallets'), href: '/learn/wallets' },
    { name: t('learn.add_network.sidebar_title'), href: '/learn/wallets/add-network' },
    { name: chainName },
  ];

  const meta = {
    title: t('learn.add_network.title', { chainName }),
    sidebarTitle: t('learn.add_network.title', { chainName }),
    description: t('learn.add_network.description', { chainName }),
    language: locale,
    coverImage: getOpenGraphImageUrl(`/learn/wallets/add-network/${slug}`, locale),
  };

  return (
    <LearnLayout sidebarEntries={sidebar} slug={['wallets', 'add-network']} breadcrumbs={breadcrumbs} meta={meta}>
      <Prose>
        <h1>{meta.title}</h1>
        <Divider className="my-4" />
        <div className="flex flex-col sm:flex-row items-center gap-2 my-4">
          <p className="m-0">{t('learn.add_network.select_network')}</p>
          <div className="not-prose shrink-0">
            <AddNetworkChainSelect chainId={chainId} />
          </div>
        </div>
        <ChainDescription chainId={chainId} headingElement="h2" />
        <h2>{t('learn.add_network.steps_heading', { chainName })}</h2>
        <p>{t('learn.add_network.intro_paragraph', { chainName })}</p>
        <div>
          <h3>{t('learn.add_network.step_1.title')}</h3>
          <div className="flex flex-col sm:flex-row gap-x-4 max-sm:max-w-sm">
            <p>
              <Image
                src="/assets/images/learn/wallets/add-network/metamask-add-network-1.png"
                alt={`${meta.title} - ${t('learn.add_network.step_1.title')}`}
                width={712}
                height={784}
                priority
                fetchPriority="high"
              />
            </p>
            <p>
              <Image
                src="/assets/images/learn/wallets/add-network/metamask-add-network-2.png"
                alt={`${meta.title} - ${t('learn.add_network.step_2.title')}`}
                width={712}
                height={784}
                priority
                fetchPriority="high"
              />
            </p>
          </div>
        </div>
        <AddNetworkForm chainId={chainId} />
        <AddNetworkWalletsSection chainId={chainId} />
        <AddNetworkFaqSection chainId={chainId} />
      </Prose>
    </LearnLayout>
  );
};

export default AddNewChainPage;
