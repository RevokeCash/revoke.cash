import LearnLayout from 'app/layouts/LearnLayout';
import JsonLd from 'components/common/JsonLd';
import MarkdownProse from 'components/common/MarkdownProse';
import { locales } from 'lib/i18n/routing';
import {
  getAllContentSlugs,
  getAvailableContentLocales,
  getSidebar,
  readAndParseContentFile,
} from 'lib/utils/markdown-content';
import { getSeoMetadata } from 'lib/utils/metadata';
import { buildArticleJsonLd, buildMarkdownFaqPageJsonLd } from 'lib/utils/structured-data';
import type { Metadata, NextPage } from 'next';
import { setRequestLocale } from 'next-intl/server';

interface Props {
  params: Promise<Params>;
}

interface Params {
  locale: string;
  slug: string[];
}

export const dynamic = 'error';
export const dynamicParams = false;

export const generateStaticParams = () => {
  const slugs = getAllContentSlugs('learn');
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
};

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const { locale, slug } = await params;

  const { meta } = readAndParseContentFile(slug, locale, 'learn')!;

  return {
    title: meta.title,
    description: meta.description,
    ...getSeoMetadata(`/learn/${slug.join('/')}`, locale, getAvailableContentLocales(slug, 'learn')),
    openGraph: {
      images: meta.coverImage,
    },
  };
};

const LearnDocumentPage: NextPage<Props> = async ({ params }) => {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const { content, meta } = readAndParseContentFile(slug, locale, 'learn')!;
  const sidebar = await getSidebar(locale, 'learn');

  const articleJsonLd = buildArticleJsonLd({
    type: 'TechArticle',
    headline: meta.title,
    description: meta.description,
    pathname: `/learn/${slug.join('/')}`,
    locale,
    image: meta.coverImage,
    author: meta.author,
    datePublished: meta.date,
    dateModified: meta.updatedAt,
  });
  const faqJsonLd = buildMarkdownFaqPageJsonLd(content);

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={faqJsonLd} />
      <LearnLayout sidebarEntries={sidebar} slug={slug} meta={meta}>
        <MarkdownProse meta={meta} content={content} />
      </LearnLayout>
    </>
  );
};

export default LearnDocumentPage;
