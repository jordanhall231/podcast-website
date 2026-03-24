import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://yourusername.github.io',
  base: '/podcast-website',
  output: 'static',
  integrations: [sitemap()],
  build: {
    assets: '_assets',
  },
});
