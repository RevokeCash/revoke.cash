const withBundleAnalyzer = require('@next/bundle-analyzer')({ enabled: process.env.ANALYZE === 'true' });
const withNextIntl = require('next-intl/plugin')('./lib/i18n/request.tsx');

/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NEXT_DIST_DIR,
  reactStrictMode: true,
  productionBrowserSourceMaps: true,
  // Turbopack-compatible way to keep native HyperSync bindings external.
  // pdfkit reads its built-in font data from disk at runtime, so it must stay unbundled too.
  serverExternalPackages: ['@envio-dev/hypersync-client', 'pdfkit'],
  outputFileTracingIncludes: {
    // The invoice header embeds the logo via an fs read from public/
    '/api/admin/revenue/invoice': ['./public/assets/images/revoke-icon-orange-black.png'],
  },
  images: {
    qualities: [25, 50, 75, 100],
    unoptimized: process.env.NODE_ENV === 'development',
  },
  allowedDevOrigins: ['10.0.2.2'], // Android Chrome localhost
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  headers: async () => {
    // Add extra security headers to the admin pages and API endpoints
    const adminSecurityHeaders = [
      { key: 'X-Frame-Options', value: 'DENY' },
      {
        key: 'Content-Security-Policy',
        value: "frame-ancestors 'none'; object-src 'none'; base-uri 'none'",
      },
      { key: 'Referrer-Policy', value: 'no-referrer' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
    ];

    return [
      { source: '/admin/:path*', headers: adminSecurityHeaders },
      { source: '/api/admin/:path*', headers: adminSecurityHeaders },
    ];
  },
  rewrites: async () => {
    return [
      // The public label API keeps its whois path; the routes live under /api/labels
      { source: '/generated/:path*', destination: '/api/labels/:path*' },
    ];
  },
  redirects: async () => {
    return [
      // whois.revoke.cash serves only the /generated label routes, every other path goes to the site
      {
        source: '/:path((?!generated/).*)',
        has: [{ type: 'host', value: 'whois.revoke.cash' }],
        destination: 'https://revoke.cash/:path',
        permanent: false,
      },
      {
        source: '/:locale(en|es|ja|ru|zh)/faq',
        destination: '/:locale/learn/faq',
        permanent: true,
      },
      {
        source: '/faq',
        destination: '/learn/faq',
        permanent: true,
      },
      {
        source: '/:locale(en|es|ja|ru|zh)/learn/approvals/testnet-token-approvals',
        destination: '/:locale/learn/approvals/what-are-token-approvals',
        permanent: true,
      },
      {
        source: '/learn/approvals/testnet-token-approvals',
        destination: '/learn/approvals/what-are-token-approvals',
        permanent: true,
      },
      // The embedded versions (Safe, Ledger, World App, Farcaster) were removed, old links go to the homepage
      {
        source: '/embed/:path*',
        destination: '/',
        permanent: true,
      },
      // Some images are somehow being requested (probably by other websites). We redirect them to a placeholder image.
      {
        source: '/erc20.png',
        destination: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/SNice.svg',
        permanent: true,
      },
      {
        source: '/assets/images/fallback-token-image.png',
        destination: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/SNice.svg',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
module.exports = withNextIntl(module.exports);
module.exports = withBundleAnalyzer(module.exports);
