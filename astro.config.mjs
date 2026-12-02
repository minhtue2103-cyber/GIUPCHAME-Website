import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://giupchame.info.vn',
  output: 'static',
  integrations: [sitemap()],
  build: {
    format: 'directory'
  }
});

