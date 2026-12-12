import { ROUNDED_DOWN_NETWORK_COUNT } from '@revoke.cash/core/chains';
import { DISCORD_URL, GITHUB_URL, TWITTER_URL } from '@revoke.cash/core/constants';
import type { BreadcrumbEntry, Person } from 'lib/types';
import { getLocalizedPath } from 'lib/utils/metadata';

const CANONICAL_ORIGIN = 'https://revoke.cash';
const ORGANIZATION_LOGO_URL = `${CANONICAL_ORIGIN}/assets/images/revoke-icon-orange-black.png`;

const ORGANIZATION_REFERENCE = {
  '@type': 'Organization',
  name: 'Revoke.cash',
  url: CANONICAL_ORIGIN,
};

const PUBLISHER_ORGANIZATION = {
  ...ORGANIZATION_REFERENCE,
  logo: {
    '@type': 'ImageObject',
    url: ORGANIZATION_LOGO_URL,
  },
  sameAs: [TWITTER_URL, GITHUB_URL, DISCORD_URL],
};

export interface FaqSchemaItem {
  question: string;
  answer: string;
}

export interface ArticleSchemaInput {
  type: 'TechArticle' | 'BlogPosting' | 'NewsArticle';
  headline: string;
  description: string;
  pathname: string;
  locale: string;
  image?: string;
  author?: Person;
  datePublished?: string | null;
  dateModified?: string | null;
}

export interface WebApplicationSchemaInput {
  name: string;
  description: string;
  pathname: string;
  locale: string;
  offers?: Array<{
    name?: string;
    price: string;
    priceCurrency: string;
  }>;
}

const toAbsoluteUrl = (pathOrUrl: string): string => {
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) return pathOrUrl;
  const normalizedPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${CANONICAL_ORIGIN}${normalizedPath === '/' ? '' : normalizedPath}`;
};

const getLocalizedAbsoluteUrl = (pathname: string, locale: string): string => {
  return toAbsoluteUrl(getLocalizedPath(pathname, locale));
};

export const buildOrganizationAndWebsiteJsonLd = (description: string): Record<string, unknown> => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      ...PUBLISHER_ORGANIZATION,
      description,
    },
    {
      '@type': 'WebSite',
      name: 'Revoke.cash',
      url: CANONICAL_ORIGIN,
      description,
      publisher: ORGANIZATION_REFERENCE,
    },
  ],
});

export const buildBreadcrumbListJsonLd = (pages: BreadcrumbEntry[], locale: string): Record<string, unknown> => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Revoke.cash',
      item: getLocalizedAbsoluteUrl('/', locale),
    },
    ...pages.map((page, index) => ({
      '@type': 'ListItem',
      position: index + 2,
      name: page.name,
      ...(page.href ? { item: getLocalizedAbsoluteUrl(page.href, locale) } : {}),
    })),
  ],
});

export const buildArticleJsonLd = ({
  type,
  headline,
  description,
  pathname,
  locale,
  image,
  author,
  datePublished,
  dateModified,
}: ArticleSchemaInput): Record<string, unknown> => {
  const url = getLocalizedAbsoluteUrl(pathname, locale);

  return {
    '@context': 'https://schema.org',
    '@type': type,
    headline,
    description,
    url,
    inLanguage: locale,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    ...(image ? { image: [toAbsoluteUrl(image)] } : {}),
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
    author: author
      ? {
          '@type': 'Person',
          name: author.name,
          ...(author.url ? { url: author.url } : {}),
        }
      : ORGANIZATION_REFERENCE,
    publisher: PUBLISHER_ORGANIZATION,
  };
};

export const buildFaqPageJsonLd = (items: FaqSchemaItem[]): Record<string, unknown> | null => {
  const validItems = items.filter((item) => item.question.trim() && item.answer.trim());
  if (validItems.length === 0) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: validItems.map((item) => ({
      '@type': 'Question',
      name: item.question.trim(),
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer.trim(),
      },
    })),
  };
};

export const buildMarkdownFaqPageJsonLd = (markdown: string): Record<string, unknown> | null => {
  const faqItemPattern = /^:::faq-item\{question="([^"]+)"\}\s*\n([\s\S]*?)^:::\s*$/gm;
  const items = [...markdown.matchAll(faqItemPattern)].map((match) => ({
    question: match[1]?.trim() ?? '',
    answer: stripMarkdownFormatting(match[2] ?? ''),
  }));

  return buildFaqPageJsonLd(items);
};

export const buildWebApplicationJsonLd = ({
  name,
  description,
  pathname,
  locale,
  offers,
}: WebApplicationSchemaInput): Record<string, unknown> => ({
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name,
  description,
  url: getLocalizedAbsoluteUrl(pathname, locale),
  inLanguage: locale,
  applicationCategory: 'SecurityApplication',
  operatingSystem: 'Web',
  provider: PUBLISHER_ORGANIZATION,
  offers: offers
    ? offers.map((offer) => ({
        '@type': 'Offer',
        ...(offer.name ? { name: offer.name } : {}),
        price: offer.price,
        priceCurrency: offer.priceCurrency,
      }))
    : {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
});

export const stripRichTextTags = (text: string): string => {
  return text
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
};

const stripMarkdownFormatting = (markdown: string): string => {
  return markdown
    .replace(/:network-count/g, String(ROUNDED_DOWN_NETWORK_COUNT))
    .replace(/:nofollow\[([^\]]+)\]/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/[*_~]+/g, '')
    .replace(/^\s*[-+]\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
};
