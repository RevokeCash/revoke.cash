import { ROUNDED_DOWN_NETWORK_COUNT } from '@revoke.cash/core/chains';
import SharedLayout from 'app/layouts/SharedLayout';
import Divider from 'components/common/Divider';
import JsonLd from 'components/common/JsonLd';
import FeaturesShowcase from 'components/landing/FeaturesShowcase';
import HeroSection from 'components/landing/HeroSection';
import HowTo from 'components/landing/HowTo';
import LandingPageFaq from 'components/landing/LandingPageFaq';
import PremiumSection from 'components/landing/PremiumSection';
import StatsBar from 'components/landing/StatsBar';
import { getSeoMetadata } from 'lib/utils/metadata';
import { buildOrganizationAndWebsiteJsonLd } from 'lib/utils/structured-data';
import type { Metadata, NextPage } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

interface Props {
  params: Promise<Params>;
}

interface Params {
  locale: string;
}

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const { locale } = await params;

  const t = await getTranslations({ locale });

  return {
    title: t('common.meta.title', { networkCount: ROUNDED_DOWN_NETWORK_COUNT }),
    description: t('common.meta.description', { chainName: 'Ethereum', networkCount: ROUNDED_DOWN_NETWORK_COUNT }),
    ...getSeoMetadata('/', locale),
  };
};

const LandingPage: NextPage<Props> = async ({ params }) => {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale });
  const description = t('common.meta.description', {
    chainName: 'Ethereum',
    networkCount: ROUNDED_DOWN_NETWORK_COUNT,
  });
  const organizationJsonLd = buildOrganizationAndWebsiteJsonLd(description);

  return (
    <>
      <JsonLd data={organizationJsonLd} />
      <SharedLayout searchBar>
        <div className="flex flex-col items-center gap-12">
          <HeroSection />
          <StatsBar />
          <FeaturesShowcase />
          <HowTo />
          <PremiumSection />
          <Divider className="my-4" />
          <LandingPageFaq />
        </div>
      </SharedLayout>
    </>
  );
};

export default LandingPage;
