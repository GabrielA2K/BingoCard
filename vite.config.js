import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [react(), VitePWA({
    registerType: 'autoUpdate',
    includeAssets: ['icon-192.png'],
    manifest: {
      name: 'Bingo Cards', short_name: 'Bingo', display: 'standalone',
      background_color: '#12343b', theme_color: '#12343b',
      icons: [192, 512].map(s => ({ src: `icon-${s}.png`, sizes: `${s}x${s}`, type: 'image/png' })),
    },
  })],
})
