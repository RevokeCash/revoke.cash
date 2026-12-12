const SITE_URL = 'https://revoke.cash';
const NON_DEFAULT_LOCALE_REGEX = /^\/(es|ja|ru|zh)(?=\/|$)/;
const ENGLISH_ONLY_PATHS = new Set(['/disclaimer', '/privacy-policy', '/terms']);

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: SITE_URL,
  generateIndexSitemap: false,
  autoLastmod: false,
  alternateRefs: [
    {
      href: SITE_URL,
      hreflang: 'x-default',
    },
    {
      href: SITE_URL,
      hreflang: 'en',
    },
    {
      href: `${SITE_URL}/zh`,
      hreflang: 'zh',
    },
    {
      href: `${SITE_URL}/ru`,
      hreflang: 'ru',
    },
    {
      href: `${SITE_URL}/ja`,
      hreflang: 'ja',
    },
    {
      href: `${SITE_URL}/es`,
      hreflang: 'es',
    },
  ],
  exclude: [
    // 404 pages should not be in the sitemap
    '/**404',
    // Private, authenticated, admin, and removed embed routes should not be in the sitemap
    '/private',
    '/private/**',
    '/*/private',
    '/*/private/**',
    '/account',
    '/account/**',
    '/*/account',
    '/*/account/**',
    '/admin',
    '/admin/**',
    '/embed',
    '/embed/**',
    '/*/embed',
    '/*/embed/**',
    // Images and static files should not be in the sitemap
    '**/og.jpg/**',
    '**.jpg',
    '**.png',
    '**.json',
    '**.txt',
  ],
  // Custom transform function to de-duplicate path locale strings in alternateRefs
  // Without this we get things like https://<domain>/es/es/about rather than https://<domain>/es/about
  // NOTE: This is made to work for path-based localisation scheme (https://<domain>/<locale>/<path>). It may not
  // work if you're using subdomains or separate domains for localisation.
  transform: async (config, originalPath) => {
    // Remove the leading /en/ from the default path (added for i18n in App Router + next-intl)
    const normalizedPath = `${originalPath}/`.replace(/^\/en\//, '/').replace(/\/+$/, '');
    // Preserve '/' for the English homepage so next-sitemap does not drop an empty loc
    const path = normalizedPath || '/';
    const localeIndependentPath = normalizedPath.replace(NON_DEFAULT_LOCALE_REGEX, '');

    // English-only legal docs should only appear once in the sitemap without non-English hreflang alternates
    if (ENGLISH_ONLY_PATHS.has(localeIndependentPath)) {
      if (path !== localeIndependentPath) return null;

      return {
        loc: path,
        changefreq: config.changefreq,
        priority: config.priority,
        lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
      };
    }

    // Map the locale independent path onto the locale paths
    const alternateRefs = config.alternateRefs.map((alternateRef) => ({
      ...alternateRef,
      href: `${alternateRef.href}${localeIndependentPath}`,
      hrefIsAbsolute: true,
    }));

    return {
      loc: path,
      changefreq: config.changefreq,
      priority: config.priority,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
      alternateRefs,
    };
  },
};
