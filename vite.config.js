import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// base: './' => rutas relativas, funciona en GitHub Pages y en el dominio propio sin configurar nada más.
export default defineConfig({
  base: './',
  // Puerto fijo propio para no chocar con otros proyectos Vite (5173 es el puerto por defecto).
  server: { port: 5180, strictPort: true },
  preview: { port: 4180, strictPort: true },
  plugins: [
    VitePWA({
      // 'prompt' + registro propio (src/pwa.js): la versión nueva se aplica cuando no hay
      // una partida en curso, y se busca cada vez que la app vuelve a primer plano.
      registerType: 'prompt',
      injectRegister: false,
      includeAssets: ['icons/apple-touch-icon.png', 'icons/favicon-64.png'],
      manifest: {
        name: 'Match Perfecto 💘',
        short_name: 'Match Perfecto',
        description: 'Descubre tu tipo de chico ideal con el algoritmo del amor.',
        lang: 'es',
        start_url: './',
        scope: './',
        display: 'standalone',
        orientation: 'portrait',
        theme_color: '#ff3d7f',
        background_color: '#fff0f5',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Controla la página desde la primera visita (las versiones nuevas igual esperan a src/pwa.js).
        clientsClaim: true,
        // Todo se guarda en el celular al abrirla la primera vez: funciona sin internet.
        // Solo .woff2 (los navegadores actuales); se omiten los .woff antiguos.
        globPatterns: ['**/*.{html,js,css,webp,png,woff2}'],
      },
    }),
  ],
})
