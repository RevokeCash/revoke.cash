import { AUTO_REVOKE_SUPPORTED_CHAINS } from '@revoke.cash/core/auto-revoke/config';
import SharedLayout from 'app/layouts/SharedLayout';
import JsonLd from 'components/common/JsonLd';
import PremiumPricingPageContent from 'components/premium/pricing/PremiumPricingPageContent';
import { TIER_MAX_ADDRESSES } from 'components/premium/pricing/pricing-data';
import NextIntlClientProvider from 'lib/i18n/NextIntlClientProvider';
import { getSeoMetadata } from 'lib/utils/metadata';
import { getOpenGraphImageUrl } from 'lib/utils/og';
import { buildFaqPageJsonLd, buildWebApplicationJsonLd, stripRichTextTags } from 'lib/utils/structured-data';
import type { Metadata, NextPage } from 'next';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';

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
    title: t('premium.pricing.meta.title'),
    description: t('premium.pricing.meta.description'),
    ...getSeoMetadata('/premium', locale),
    openGraph: {
      images: getOpenGraphImageUrl('/premium', locale),
    },
  };
};

const PremiumPricingPage: NextPage<Props> = async ({ params }) => {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale });
  const messages = await getMessages({ locale });

  const pricingJsonLd = buildWebApplicationJsonLd({
    name: `Revoke.cash ${t('premium.pricing.meta.title')}`,
    description: t('premium.pricing.meta.description'),
    pathname: '/premium',
    locale,
    offers: [
      { name: t('premium.pricing.tiers.free.name'), price: '0', priceCurrency: 'USD' },
      { name: t('premium.pricing.tiers.premium.name'), price: '99', priceCurrency: 'USD' },
      { name: t('premium.pricing.tiers.ultimate.name'), price: '199', priceCurrency: 'USD' },
    ],
  });

  const faqJsonLd = buildFaqPageJsonLd([
    {
      question: t('premium.pricing.faq.supported_wallets.question'),
      answer: stripRichTextTags(
        String(t.raw('premium.pricing.faq.supported_wallets.answer')).replace(
          '{count}',
          String(AUTO_REVOKE_SUPPORTED_CHAINS.length),
        ),
      ),
    },
    {
      question: t('premium.pricing.faq.best_effort.question'),
      answer: stripRichTextTags(String(t.raw('premium.pricing.faq.best_effort.answer'))),
    },
    {
      question: t('premium.pricing.faq.multiple_wallets.question'),
      answer: stripRichTextTags(
        String(t.raw('premium.pricing.faq.multiple_wallets.answer')).replace(
          '{count}',
          String(TIER_MAX_ADDRESSES.premium),
        ),
      ),
    },
    {
      question: t('premium.pricing.faq.subscription_expiry.question'),
      answer: stripRichTextTags(String(t.raw('premium.pricing.faq.subscription_expiry.answer'))),
    },
  ]);

  return (
    <SharedLayout padding>
      <JsonLd data={pricingJsonLd} />
      <JsonLd data={faqJsonLd} />
      <NextIntlClientProvider messages={{ common: messages.common, premium: messages.premium }}>
        <PremiumPricingPageContent />
      </NextIntlClientProvider>
    </SharedLayout>
  );
};

export default PremiumPricingPage;
