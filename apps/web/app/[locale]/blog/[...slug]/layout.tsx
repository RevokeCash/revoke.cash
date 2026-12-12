import Breadcrumb from 'components/common/Breadcrumb';
import Divider from 'components/common/Divider';
import JsonLd from 'components/common/JsonLd';
import PageNavigation from 'components/common/PageNavigation';
import type { BreadcrumbEntry } from 'lib/types';
import { getSidebar, readAndParseContentFile } from 'lib/utils/markdown-content';
import { buildArticleJsonLd, buildMarkdownFaqPageJsonLd } from 'lib/utils/structured-data';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { ReactNode } from 'react';

interface Props {
  params: Promise<Params>;
  children: ReactNode;
}

interface Params {
  locale: string;
  slug: string[];
}

const BlogLayout = async ({ params, children }: Props) => {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale });
  const { content, meta } = readAndParseContentFile(slug, locale, 'blog')!;
  const posts = await getSidebar(locale, 'blog');

  const breadcrumbs: BreadcrumbEntry[] = [{ name: t('common.nav.blog'), href: '/blog' }];
  if (meta.sidebarTitle) breadcrumbs.push({ name: meta.sidebarTitle });

  const blogPostingJsonLd = buildArticleJsonLd({
    type: 'BlogPosting',
    headline: meta.title,
    description: meta.description,
    pathname: `/blog/${slug.join('/')}`,
    locale,
    image: meta.coverImage,
    author: meta.author,
    datePublished: meta.date,
    dateModified: meta.updatedAt,
  });
  const faqJsonLd = buildMarkdownFaqPageJsonLd(content);

  return (
    <>
      <JsonLd data={blogPostingJsonLd} />
      <JsonLd data={faqJsonLd} />
      <div className="max-w-3xl mx-auto">
        <div className="pl-2 pt-2">
          <Breadcrumb pages={breadcrumbs} />
        </div>
        {children}
        <Divider className="my-6" />
        <PageNavigation currentPath={`/blog/${slug.join('/')}`} pages={[...posts].reverse()} />
      </div>
    </>
  );
};

export default BlogLayout;
