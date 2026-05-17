import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://pixelpotts.github.io',
  base: '/phoenix-solar-clean',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
