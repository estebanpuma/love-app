import { defineConfig } from 'vite'

// base: './' => rutas relativas, funciona en GitHub Pages (usuario.github.io/repo/) sin configurar nada más.
export default defineConfig({
  base: './',
  // Puerto fijo propio para no chocar con otros proyectos Vite (5173 es el puerto por defecto).
  server: { port: 5180, strictPort: true },
  preview: { port: 4180, strictPort: true },
})
