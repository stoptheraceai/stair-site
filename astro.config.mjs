// @ts-check
import { defineConfig } from 'astro/config';

// BASE_PATH lets the same build run at stoptheraceai.github.io/stair-site (BASE_PATH=/stair-site)
// during the design phase and at stoptherace.ai/ after cutover.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://stoptherace.ai',
  base: process.env.BASE_PATH ?? '/',
  build: { format: 'directory' },
});
