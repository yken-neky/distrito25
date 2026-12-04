import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

import { localApi } from './scripts/dev-api'

// El plugin de Cloudflare compila el Worker en `build`. En `dev` se cambia por
// un middleware que sirve /api/* con la misma lógica de api/_lib, de modo que
// el panel /admin funcione en local sin token de Vercel Blob.
export default defineConfig(({ command, mode }) => {
  // En desarrollo, .env alimenta la API (contraseña y secreto de sesión).
  if (command === 'serve') Object.assign(process.env, loadEnv(mode, process.cwd(), ''))

  return {
    plugins: [react(), tailwindcss(), ...(command === 'build' ? [cloudflare()] : [localApi()])],
    server: { port: 5308, strictPort: false },
  }
})
