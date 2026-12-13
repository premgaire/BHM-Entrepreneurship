// @ts-check
import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { SITE_CONFIG } from './src/config/site.ts';
import { rehypeBasePaths } from './src/lib/rehype-base-paths.mjs';
import { pwaPrecache } from './src/lib/pwa-precache.mjs';

export default defineConfig({
  site: SITE_CONFIG.siteUrl,
  base: SITE_CONFIG.base,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [preact(), sitemap(), pwaPrecache()],
  markdown: {
    rehypePlugins: [[rehypeBasePaths, { base: SITE_CONFIG.base }]],
  },
  vite: { plugins: [tailwindcss()] },
});
