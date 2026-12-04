// La misma variable que usa el cliente, leída aquí en tiempo de ejecución:
// Vercel inyecta todas las variables del proyecto en las Functions, también
// las que empiezan por VITE_ (ese prefijo solo afecta a lo que Vite expone al
// navegador). Sin variable, producción queda cerrada y el servidor de
// desarrollo abierto.

export function siteIsOpen(): boolean {
  const mode = (process.env.VITE_SITE_MODE ?? '').trim().toLowerCase()
  if (mode) return mode === 'open'
  return !process.env.VERCEL
}
