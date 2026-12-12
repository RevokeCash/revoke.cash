import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'es', 'ja', 'ru', 'zh'],
  defaultLocale: 'en',
  localePrefix: 'as-needed',
  // Emit accurate per-page hreflang links via generateMetadata rather than blind middleware Link headers
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
export const locales = routing.locales;
export const defaultLocale = routing.defaultLocale;
