// Astro configuration. Docs: https://docs.astro.build/en/reference/configuration-reference/
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // The live address. Used for the sitemap, canonical links and share previews.
  site: 'https://plettlagoonestate.com',
  integrations: [sitemap()],
  // 'static' means every page is built to plain HTML at build time. No server needed.
  output: 'static',
  // The old Developers page now lives on The Estate page.
  redirects: { '/developers': '/estate#contact', '/toplis-estate': '/estate' },
  vite: {
    plugins: [tailwindcss()],
  },
});
