// Empaqueta cada endpoint de `api/_src/` en un único archivo autocontenido en
// `api/`. Vercel recoge las funciones de `api/` ANTES del build y las ejecuta
// sin empaquetar (ESM de Node), así que un import relativo sin extensión como
// `./_lib/core` revienta en producción con ERR_MODULE_NOT_FOUND. El bundle no
// tiene imports relativos: solo `node:*` y el paquete `@vercel/blob`.
//
// El resultado se commitea (Vercel solo despliega lo que ya está en el repo):
// después de tocar la API hay que ejecutar `bun run build:api`.
import { build } from 'esbuild'
import { rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const entries = ['menu', 'session', 'upload']

for (const name of entries) rmSync(new URL(`../api/${name}.js`, import.meta.url), { force: true })

const result = await build({
  absWorkingDir: root,
  entryPoints: entries.map((name) => `api/_src/${name}.ts`),
  outdir: 'api',
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node22',
  // Se queda como import dinámico; Vercel lo resuelve desde node_modules.
  external: ['@vercel/blob'],
  banner: { js: '// Generado por scripts/build-api.mjs — no editar a mano.' },
  legalComments: 'none',
  logLevel: 'warning',
})

if (result.errors.length > 0) {
  console.error(result.errors)
  process.exit(1)
}

console.log(`API empaquetada: ${entries.map((n) => `api/${n}.js`).join(', ')}`)
