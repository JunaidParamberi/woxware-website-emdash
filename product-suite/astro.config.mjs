import { fileURLToPath } from 'node:url';
import cloudflare from '@astrojs/cloudflare';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { defineConfig } from 'astro/config';

// Vercel sets VERCEL during its builds. Everywhere else builds for Cloudflare.
const onVercel = !!process.env.VERCEL;
const store = `./src/lib/store.${onVercel ? 'vercel' : 'cloudflare'}.ts`;

export default defineConfig({
  site: onVercel && process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://woxware.io',
  adapter: onVercel ? vercel() : cloudflare({ imageService: 'passthrough' }),
  integrations: [preact(), sitemap()],
  vite: { resolve: { alias: { '#store': fileURLToPath(new URL(store, import.meta.url)) } } },
});
