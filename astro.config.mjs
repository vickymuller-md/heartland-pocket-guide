import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import AstroPWA from '@vite-pwa/astro';

export default defineConfig({
  site: 'https://guide.heartlandprotocol.org',
  trailingSlash: 'never',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    AstroPWA({
      registerType: 'autoUpdate',
      includeManifestIcons: false, // The glob below already covers every icon and figure.
      manifest: {
        name: 'Rural HF Pocket Guide',
        short_name: 'Pocket Guide',
        description:
          'Offline educational implementation-support resource for HEARTLAND.',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        orientation: 'portrait',
        theme_color: '#0f2544',
        background_color: '#faf6ee',
        icons: [
          { src: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: '/icons/icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          {
            src: '/icons/icon-maskable-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        // The reviewed 45-page protocol is just over the Workbox 2 MiB default.
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
        globPatterns: ['**/*.{html,js,css,png,jpg,svg,woff2,md,pdf,xlsx}'],
        // Directory pages have clean routes. Preserve standalone HTML downloads
        // verbatim so the profiles card is never rewritten to /resources.
        manifestTransforms: [async (entries) => ({
          manifest: entries.map(entry => ({
            ...entry,
            url: entry.url === 'index.html' ? '/' : entry.url.replace(/\/index\.html$/, ''),
          })),
          warnings: [],
        })],
        navigateFallback: '/',
        cleanupOutdatedCaches: true,
      },
      devOptions: {
        enabled: false,
      },
    }),
  ],
});
