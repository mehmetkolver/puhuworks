// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// https://docs.astro.build
export default defineConfig({
  // TODO(yayın): gerçek alan adı. hreflang, canonical ve OG adresleri buradan üretilir.
  site: 'https://puhusoftware.com',
  integrations: [react()],
  i18n: {
    defaultLocale: 'tr',
    locales: ['tr', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
