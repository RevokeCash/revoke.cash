import ContentPageLayout from 'app/layouts/ContentPageLayout';
import MarkdownProse from 'components/common/MarkdownProse';
import { getAvailableContentLocales, readAndParseContentFile } from 'lib/utils/markdown-content';
import { getSeoMetadata } from 'lib/utils/metadata';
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
    title: t('common.meta.terms.title'),
    description: t('common.meta.terms.description'),
    ...getSeoMetadata('/terms', locale, getAvailableContentLocales('terms', 'docs')),
  };
};

const TermsAndConditionsPage: NextPage<Props> = async ({ params }) => {
  const { locale } = await params;
  setRequestLocale(locale);

  const { content } = readAndParseContentFile('terms', locale, 'docs')!;

  return (
    <ContentPageLayout>
      <MarkdownProse content={content} />
    </ContentPageLayout>
  );
};

export default TermsAndConditionsPage;
