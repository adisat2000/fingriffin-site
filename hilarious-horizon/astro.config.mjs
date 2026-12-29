// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Must match the address visitors actually land on. Search engines read it from every page.
  site: 'https://www.fingriffin.com',
  integrations: [sitemap()],
});
