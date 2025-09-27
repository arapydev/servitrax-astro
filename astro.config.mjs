import { defineConfig } from 'astro/config';
import Pwa from '@vite-pwa/astro';
// CORRECCIÓN: Usamos la nueva importación recomendada
import vercel from '@astrojs/vercel';

export default defineConfig({
  output: 'server',
  adapter: vercel(),
  integrations: [
    Pwa({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Guía FS',
        short_name: 'GuíaFS',
        description: 'Encuentra profesionales e instituciones de confianza en tu área.',
        theme_color: '#008080',
        background_color: '#ffffff',
        display: 'standalone',
        scope: '/',
        start_url: '/',
        icons: [
          { src: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icons/icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        navigateFallback: '/offline',
        globPatterns: ['**/*.{css,js,html,svg,png,ico,txt}'],
      },
      devOptions: {
        enabled: true,
        navigateFallbackAllowlist: [/^\/offline$/],
      }
    })
  ]
});