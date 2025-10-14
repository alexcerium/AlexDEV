import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://zencreate.pro', // Замените на ваш домен
  base: '/',
  outDir: './dist',
  build: {
    assets: 'assets'
  },
  vite: {
    ssr: {
      noExternal: ['*']
    }
  },
  // SEO configuration
  compressHTML: true,
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport'
  }
});
