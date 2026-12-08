import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

const DEFAULT_FORMSPREE_ENDPOINT = 'https://formspree.io/f/xnpvnbqw';
const FORMSPREE_PATTERN = /^https:\/\/formspree\.io\/f\/[\w-]+\/?$/;

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const configuredEndpoint = process.env.FORMSPREE_ENDPOINT || env.FORMSPREE_ENDPOINT;
  const isPlaceholder = /your-form-id/.test(configuredEndpoint || '');
  const formspreeEndpoint =
    FORMSPREE_PATTERN.test(configuredEndpoint || '') && !isPlaceholder
      ? configuredEndpoint
      : DEFAULT_FORMSPREE_ENDPOINT;

  if (configuredEndpoint && formspreeEndpoint !== configuredEndpoint) {
    console.warn('FORMSPREE_ENDPOINT is missing or invalid. Using the default form endpoint.');
  }

  const siteUrl = (process.env.SITE_URL || process.env.URL || env.SITE_URL || '').replace(/\/+$/, '');
  const socialImage = siteUrl ? `${siteUrl}/og-image.jpg` : '/og-image.jpg';

  const metadata = {
    name: 'kamal-site-metadata',
    transformIndexHtml(html) {
      return html
        .replaceAll('%SITE_URL%', siteUrl)
        .replaceAll('%OG_IMAGE%', socialImage)
        .replaceAll('%CANONICAL%', siteUrl ? `<link rel="canonical" href="${siteUrl}/" />` : '')
        .replaceAll('%OG_URL%', siteUrl ? `<meta property="og:url" content="${siteUrl}/" />` : '')
        .replaceAll('%SCHEMA_URL_LINE%', siteUrl ? `"url": "${siteUrl}/",` : '');
    },
  };

  const robotsAndSitemap = {
    name: 'kamal-robots-sitemap',
    apply: 'build',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n${siteUrl ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : ''}`,
      });
      if (siteUrl) {
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${siteUrl}/</loc>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`,
        });
      }
    },
  };

  return {
    plugins: [react(), metadata, robotsAndSitemap],
    define: {
      __FORMSPREE_ENDPOINT__: JSON.stringify(formspreeEndpoint),
    },
    server: {
      allowedHosts: ['.prod-runtime.all-hands.dev'],
    },
    preview: {
      allowedHosts: ['.prod-runtime.all-hands.dev'],
    },
    build: {
      target: 'es2020',
      cssCodeSplit: false,
    },
  };
});
