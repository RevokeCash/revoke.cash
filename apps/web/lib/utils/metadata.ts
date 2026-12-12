import { defaultLocale, locales } from 'lib/i18n/routing';
import type { Metadata } from 'next';

export const getLocalizedPath = (pathname: string, locale: string): string => {
  const normalizedPath = pathname === '/' ? '' : pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (locale === defaultLocale) return normalizedPath || '/';
  return `/${locale}${normalizedPath}`;
};

export const getAlternatesMetadata = (
  pathname: string,
  locale: string,
  availableLocales: readonly string[] = locales,
): Metadata['alternates'] => {
  const isTranslated = availableLocales.includes(locale);
  const canonicalLocale = isTranslated ? locale : defaultLocale;

  const languages = Object.fromEntries(
    availableLocales.map((availableLocale) => [availableLocale, getLocalizedPath(pathname, availableLocale)]),
  );

  if (availableLocales.includes(defaultLocale)) {
    languages['x-default'] = getLocalizedPath(pathname, defaultLocale);
  }

  return {
    canonical: getLocalizedPath(pathname, canonicalLocale),
    languages,
  };
};

export const getSeoMetadata = (
  pathname: string,
  locale: string,
  availableLocales: readonly string[] = locales,
): Pick<Metadata, 'alternates' | 'robots'> => {
  const alternates = getAlternatesMetadata(pathname, locale, availableLocales);
  const isTranslated = availableLocales.includes(locale);

  if (!isTranslated) {
    return {
      alternates,
      robots: { index: false, follow: true },
    };
  }

  return { alternates };
};
