import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://bingliangli.github.io',
  base: '/',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  redirects: {
    '/about': '/',
    '/resume': '/cv/',
  },
  build: {
    assets: '_astro',
  },
  devToolbar: {
    enabled: false,
  },
});
