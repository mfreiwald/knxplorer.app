// @ts-check
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  site: 'https://knxplorer.app',
  adapter: cloudflare(),
  output: 'static',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de'],
    routing: { prefixDefaultLocale: false },
  },
  redirects: {
    '/impressum': '/de/impressum',
    '/de/legal': '/de/impressum',
    '/en': '/',
    '/en/privacy': '/privacy',
    '/en/support': '/support',
    '/en/legal': '/legal',
  },
});
