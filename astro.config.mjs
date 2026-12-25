import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL || 'https://alexcerium.github.io',
  base: process.env.BASE_PATH ?? '/AlexDEV',
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
});
