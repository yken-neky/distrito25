import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// El plugin de Cloudflare compila el Worker en `build`. En `dev` se omite para
// que el servidor local no dependa del runtime de workerd: la página es
// estática y no llama a la API en desarrollo.
export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss(), ...(command === 'build' ? [cloudflare()] : [])],
  server: { port: 5308, strictPort: false },
}))
