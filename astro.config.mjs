import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://kontraktorbatam.web.id',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
    assets: '_astro',
    // Semua CSS di-inline ke HTML: menghilangkan 2 request render-blocking
    // (index.css + BaseLayout.css) yang dilaporkan PageSpeed.
    inlineStylesheets: 'always',
  },
  i18n: {
    defaultLocale: 'id',
    locales: ['id'],
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/blog/draft-'),
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
    }),
  ],
  scopedStyleStrategy: 'class',
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
});
