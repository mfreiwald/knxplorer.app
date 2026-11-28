// @ts-check
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  site: 'https://knxplorer.app',
  // Custom entrypoint adds the Accept-Language redirect (src/worker.ts); pages stay static.
  adapter: cloudflare({ workerEntryPoint: { path: 'src/worker.ts' } }),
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
