// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// Plain static pages: the build output in dist/ can be uploaded to GoDaddy as is.
export default defineConfig({
  output: 'static',
  build: { inlineStylesheets: 'always' },
  integrations: [react()],

  // Tailwind is used only by the cloth rail (src/components/rail)
  vite: { plugins: [tailwindcss()] },
});