import SharedLayout from 'app/layouts/SharedLayout';
import JsonLd from 'components/common/JsonLd';
import AutomatedRevokingPageContent from 'components/premium/automated-revoking/AutomatedRevokingPageContent';
import { getSeoMetadata } from 'lib/utils/metadata';
import { getOpenGraphImageUrl } from 'lib/utils/og';
import { buildArticleJsonLd } from 'lib/utils/structured-data';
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
    title: t('premium.automated_revoking.meta.title'),
    description: t('premium.automated_revoking.meta.description'),
    ...getSeoMetadata('/premium/automated-revoking', locale),
    openGraph: {
      images: getOpenGraphImageUrl('/premium', locale),
    },
  };
};

const AutomatedRevokingPage: NextPage<Props> = async ({ params }) => {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale });
  const articleJsonLd = buildArticleJsonLd({
    type: 'TechArticle',
    headline: t('premium.automated_revoking.meta.title'),
    description: t('premium.automated_revoking.meta.description'),
    pathname: '/premium/automated-revoking',
    locale,
    image: getOpenGraphImageUrl('/premium', locale),
  });

  return (
    <SharedLayout padding>
      <JsonLd data={articleJsonLd} />
      <AutomatedRevokingPageContent />
    </SharedLayout>
  );
};

export default AutomatedRevokingPage;
