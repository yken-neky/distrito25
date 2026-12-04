// Contrato mínimo entre la lógica de la API y el adaptador que la ejecuta
// (Vercel Functions en producción, un middleware de Vite en desarrollo).

export interface ApiRequest {
  method: string
  /** Ruta sin query, p. ej. `/api/menu`. */
  path: string
  query: Record<string, string>
  /** Cabeceras en minúsculas. */
  headers: Record<string, string | undefined>
  /** Cuerpo en texto ('' si no hay). */
  body: string
}

export interface ApiResponse {
  status: number
  headers: Record<string, string>
  body: string
}

export function json(status: number, data: unknown, headers: Record<string, string> = {}): ApiResponse {
  return {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers },
    body: JSON.stringify(data),
  }
}

export function errorJson(status: number, message: string, extra: Record<string, unknown> = {}): ApiResponse {
  return json(status, { error: message, ...extra })
}

/** Cuerpo JSON de la petición, o `null` si no es JSON válido. */
export function readJson<T = unknown>(req: ApiRequest): T | null {
  if (!req.body) return null
  try {
    const parsed = JSON.parse(req.body)
    return (parsed ?? null) as T | null
  } catch {
    return null
  }
}

export function parseCookies(header: string | undefined): Record<string, string> {
  const out: Record<string, string> = {}
  if (!header) return out
  for (const part of header.split(';')) {
    const i = part.indexOf('=')
    if (i < 0) continue
    const name = part.slice(0, i).trim()
    if (!name) continue
    try {
      out[name] = decodeURIComponent(part.slice(i + 1).trim())
    } catch {
      out[name] = part.slice(i + 1).trim()
    }
  }
  return out
}

/** Comprueba que una mutación venga del mismo origen (defensa CSRF básica). */
export function isSameOrigin(req: ApiRequest): boolean {
  const origin = req.headers.origin
  if (!origin) return true // peticiones del propio sitio sin Origin (GET, curl)
  const host = req.headers['x-forwarded-host'] ?? req.headers.host
  if (!host) return false
  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}
