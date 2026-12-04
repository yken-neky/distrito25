import type { IncomingMessage, ServerResponse } from 'node:http'

import type { ApiRequest, ApiResponse } from './http'

// Adaptador entre Vercel Functions (req/res de Node) y el contrato interno.

type VercelRequest = IncomingMessage & {
  body?: unknown
  query?: Record<string, string | string[]>
}

export function toApiRequest(req: VercelRequest): ApiRequest {
  const url = new URL(req.url ?? '/', 'http://localhost')
  const query: Record<string, string> = {}
  for (const [key, value] of url.searchParams) query[key] = value

  const headers: Record<string, string | undefined> = {}
  for (const [key, value] of Object.entries(req.headers)) {
    headers[key.toLowerCase()] = Array.isArray(value) ? value.join(', ') : value
  }

  let body = ''
  if (typeof req.body === 'string') body = req.body
  else if (req.body !== undefined && req.body !== null) body = JSON.stringify(req.body)

  return {
    method: (req.method ?? 'GET').toUpperCase(),
    path: url.pathname,
    query,
    headers,
    body,
  }
}

export function sendApiResponse(res: ServerResponse, response: ApiResponse): void {
  res.statusCode = response.status
  for (const [key, value] of Object.entries(response.headers)) res.setHeader(key, value)
  res.end(response.body)
}

/**
 * Handler de Vercel listo para `export default`. Si algo revienta fuera de la
 * lógica (que ya captura sus errores), devuelve JSON legible en vez del 500
 * opaco de la plataforma: así el fallo se ve desde el navegador.
 */
export function serve(handle: (req: ApiRequest) => Promise<ApiResponse>) {
  return async (req: VercelRequest, res: ServerResponse): Promise<void> => {
    try {
      sendApiResponse(res, await handle(toApiRequest(req)))
    } catch (error) {
      console.error('[api] fallo inesperado', error)
      const message = error instanceof Error ? error.message : 'Error inesperado'
      if (res.headersSent) {
        res.end()
        return
      }
      sendApiResponse(res, {
        status: 500,
        headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
        body: JSON.stringify({ error: message }),
      })
    }
  }
}
