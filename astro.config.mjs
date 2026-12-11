import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
export default defineConfig({
  site: 'https://portfolio-daysemonteiro.vercel.app',
  integrations: [tailwind()],
});
