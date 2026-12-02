import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Build estático para Vercel. Se omite el plugin de Cloudflare (que genera el
// Worker y manda el cliente a `dist/client`) para que la salida sea un
// `dist-vercel/` con index.html, activos y las fotos de public/.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: { outDir: 'dist-vercel', emptyOutDir: true },
})
