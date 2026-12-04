// Un solo interruptor decide si el sitio se publica o no, y Vite lo resuelve
// en el build: `import.meta.env.VITE_SITE_MODE` se sustituye por su valor, así
// que el bundle desplegado ya sabe en qué modo está. La misma variable la lee
// la API en tiempo de ejecución (api/_lib/site-mode.ts), de modo que no hay que
// configurar nada por duplicado.
//
//   open   → la web normal, con carta y panel.
//   closed → pantalla de «sitio cerrado» y /api responde 503.
//
// Sin variable, cualquier build queda cerrado (Vercel no despliega la web por
// olvido) y `bun run dev` queda abierto, para no estorbar al desarrollar.

const raw = String(import.meta.env.VITE_SITE_MODE ?? '')
  .trim()
  .toLowerCase()

export type SiteMode = 'open' | 'closed'

export const SITE_MODE: SiteMode = raw === 'open' ? 'open' : raw === 'closed' ? 'closed' : import.meta.env.DEV ? 'open' : 'closed'

export const siteIsOpen = SITE_MODE === 'open'
