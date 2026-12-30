import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  base: '/trivial-sportsuit/',
  plugins: [
    vue(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Trivial Sportsuit',
        short_name: 'Sportsuit',
        description: 'Retrouve tous les clubs, équipes et pilotes des grandes compétitions',
        lang: 'fr',
        display: 'standalone',
        background_color: '#1C1C1F',
        theme_color: '#1C1C1F',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,webp}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\//,
            handler: 'CacheFirst',
            options: { cacheName: 'google-fonts', cacheableResponse: { statuses: [0, 200] } },
          },
        ],
      },
    }),
  ],
  css: {
    preprocessorOptions: {
      scss: {
        // Makes variables and mixins available in every component
        loadPaths: [fileURLToPath(new URL('./src/styles', import.meta.url))],
        additionalData: `@use "variables" as *;\n@use "fonts" as *;\n`,
      },
    },
  },
})
