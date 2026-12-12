import { ROUNDED_DOWN_NETWORK_COUNT } from '@revoke.cash/core/chains';
import SharedLayout from 'app/layouts/SharedLayout';
import Breadcrumb from 'components/common/Breadcrumb';
import ContentPageHero from 'components/common/ContentPageHero';
import JsonLd from 'components/common/JsonLd';
import NetworkDirectory from 'components/common/NetworkDirectory';
import { getSeoMetadata } from 'lib/utils/metadata';
import { getOpenGraphImageUrl } from 'lib/utils/og';
import { buildWebApplicationJsonLd } from 'lib/utils/structured-data';
import type { Metadata, NextPage } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import TokenApprovalCheckerSearchBox from './[slug]/TokenApprovalCheckerSearchBox';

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
    title: t('token_approval_checker.hub.title'),
    description: t('token_approval_checker.hub.description', { networkCount: ROUNDED_DOWN_NETWORK_COUNT }),
    ...getSeoMetadata('/token-approval-checker', locale),
    openGraph: {
      images: getOpenGraphImageUrl('/token-approval-checker', locale),
    },
  };
};

const TokenApprovalCheckerHubPage: NextPage<Props> = async ({ params }) => {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale });

  const webApplicationJsonLd = buildWebApplicationJsonLd({
    name: t('token_approval_checker.hub.title'),
    description: t('token_approval_checker.hub.description', { networkCount: ROUNDED_DOWN_NETWORK_COUNT }),
    pathname: '/token-approval-checker',
    locale,
  });

  return (
    <SharedLayout padding>
      <JsonLd data={webApplicationJsonLd} />
      <div className="max-w-5xl w-full mx-auto flex flex-col gap-8">
        <Breadcrumb pages={[{ name: t('token_approval_checker.hub.title') }]} />
        <div className="flex flex-col items-center gap-6">
          <ContentPageHero
            title={t('token_approval_checker.hub.title')}
            subtitle={t('token_approval_checker.hub.subtitle', { networkCount: ROUNDED_DOWN_NETWORK_COUNT })}
            className="py-0"
          />
          <TokenApprovalCheckerSearchBox chainId={1} placeholder={t('common.nav.search')} />
        </div>
        <NetworkDirectory basePath="/token-approval-checker" />
      </div>
    </SharedLayout>
  );
};

export default TokenApprovalCheckerHubPage;
