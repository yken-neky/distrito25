import { createReadStream } from 'node:fs'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { extname, resolve, sep } from 'node:path'
import { stat } from 'node:fs/promises'

import type { Plugin } from 'vite'

import { handleApi } from '../api/_lib/core'
import type { ApiRequest } from '../api/_lib/http'

// ---------------------------------------------------------------------------
// Solo en desarrollo: sirve /api/* con la misma lógica que las Functions de
// Vercel y guarda la carta y las fotos en .local-data/. Así el panel se puede
// probar completo con `bun run dev`, sin cuenta de Vercel ni token de Blob.

const LOCAL_DIR = resolve(process.cwd(), '.local-data')
const UPLOADS_DIR = resolve(LOCAL_DIR, 'uploads')
const MAX_BODY = 6 * 1024 * 1024

const CONTENT_TYPES: Record<string, string> = {
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.avif': 'image/avif',
}

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolveBody, reject) => {
    const chunks: Buffer[] = []
    let size = 0
    req.on('data', (chunk: Buffer) => {
      size += chunk.length
      if (size > MAX_BODY) {
        reject(new Error('El cuerpo de la petición es demasiado grande'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => resolveBody(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

async function serveUpload(pathname: string, res: ServerResponse, next: () => void): Promise<void> {
  const name = decodeURIComponent(pathname.replace(/^\/uploads\//, ''))
  const file = resolve(UPLOADS_DIR, name)
  if (!file.startsWith(UPLOADS_DIR + sep)) {
    res.statusCode = 403
    res.end('Prohibido')
    return
  }
  try {
    const info = await stat(file)
    if (!info.isFile()) return next()
    res.statusCode = 200
    res.setHeader('content-type', CONTENT_TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream')
    res.setHeader('cache-control', 'no-cache')
    createReadStream(file).pipe(res)
  } catch {
    next()
  }
}

export function localApi(): Plugin {
  return {
    name: 'distrito25-local-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = new URL(req.url ?? '/', 'http://localhost')

        if (url.pathname.startsWith('/uploads/')) {
          void serveUpload(url.pathname, res, next)
          return
        }

        if (!url.pathname.startsWith('/api/')) {
          next()
          return
        }

        void (async () => {
          try {
            const method = (req.method ?? 'GET').toUpperCase()
            const headers: Record<string, string | undefined> = {}
            for (const [key, value] of Object.entries(req.headers)) {
              headers[key.toLowerCase()] = Array.isArray(value) ? value.join(', ') : value
            }
            const query: Record<string, string> = {}
            url.searchParams.forEach((value, key) => {
              query[key] = value
            })

            const body = method === 'GET' || method === 'HEAD' ? '' : await readBody(req)
            const request: ApiRequest = { method, path: url.pathname, query, headers, body }
            const response = await handleApi(request)

            res.statusCode = response.status
            for (const [key, value] of Object.entries(response.headers)) res.setHeader(key, value)
            res.end(response.body)
          } catch (error) {
            res.statusCode = 500
            res.setHeader('content-type', 'application/json; charset=utf-8')
            res.end(JSON.stringify({ error: error instanceof Error ? error.message : 'Error inesperado' }))
          }
        })()
      })
    },
  }
}
