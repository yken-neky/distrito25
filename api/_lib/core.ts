import type { MenuFile, MenuItem, MenuSection } from '../../src/lib/menu-types'
import {
  authConfigured,
  checkPassword,
  clearAttempts,
  clearSessionCookie,
  createSessionCookie,
  isAuthenticated,
  registerFailedAttempt,
  tooManyAttempts,
} from './auth'
import { errorJson, isSameOrigin, json, readJson, type ApiRequest, type ApiResponse } from './http'
import { siteIsOpen } from './site-mode'
import { putPhoto, readMenu, storageMode, writeMenu } from './store'

// ---------------------------------------------------------------------------
// Toda la lógica del panel vive aquí, sin depender del runtime: la ejecuta el
// adaptador de Vercel en producción y el middleware de Vite en desarrollo.

const MAX_ITEMS = 500
const MAX_IMAGE_BYTES = 2.5 * 1024 * 1024
const IMAGE_TYPES = new Set(['image/webp', 'image/jpeg', 'image/png', 'image/avif'])

export async function handleApi(req: ApiRequest): Promise<ApiResponse> {
  // Con el sitio cerrado la API no hace nada: ni lee la carta ni deja entrar.
  if (!siteIsOpen()) return errorJson(503, 'El sitio está cerrado por ahora', { closed: true })

  const route = req.path.replace(/^\/api\/?/, '').replace(/\/+$/, '')
  try {
    switch (route) {
      case 'menu':
        if (req.method === 'GET') return getMenu()
        if (req.method === 'PUT') return putMenu(req)
        return errorJson(405, 'Método no permitido')
      case 'session':
        if (req.method === 'GET') return getSession(req)
        if (req.method === 'POST') return postSession(req)
        if (req.method === 'DELETE') return deleteSession()
        return errorJson(405, 'Método no permitido')
      case 'upload':
        if (req.method === 'POST') return uploadPhoto(req)
        return errorJson(405, 'Método no permitido')
      default:
        return errorJson(404, 'Ruta no encontrada')
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Error inesperado'
    console.error('[api]', route, message)
    return errorJson(500, message)
  }
}

// ---------------------------------------------------------------------------
// Carta

async function getMenu(): Promise<ApiResponse> {
  const menu = await readMenu()
  if (!menu) return errorJson(404, 'Todavía no hay una carta publicada', { fallback: true })
  return json(200, menu)
}

async function putMenu(req: ApiRequest): Promise<ApiResponse> {
  if (!auth(req)) return errorJson(401, 'Sesión caducada: vuelve a entrar')
  if (!isSameOrigin(req)) return errorJson(403, 'Origen no permitido')

  const body = readJson<{ sections?: unknown }>(req)
  const sections = sanitizeSections(body?.sections)
  if (!sections) return errorJson(422, 'La carta enviada no tiene un formato válido')

  const menu: MenuFile = { version: 1, updatedAt: new Date().toISOString(), sections }
  await writeMenu(menu)
  return json(200, menu)
}

/** Normaliza la carta que llega del panel: nada de campos raros ni infinitos. */
function sanitizeSections(input: unknown): MenuSection[] | null {
  if (!Array.isArray(input) || input.length === 0) return null
  const seen = new Set<string>()
  const sections: MenuSection[] = []

  for (const rawSection of input) {
    if (!rawSection || typeof rawSection !== 'object') return null
    const section = rawSection as Record<string, unknown>
    const id = cleanId(section.id)
    const name = cleanText(section.name, 80)
    if (!id || !name) return null
    if (!Array.isArray(section.items)) return null

    const items: MenuItem[] = []
    for (const rawItem of section.items) {
      if (!rawItem || typeof rawItem !== 'object') return null
      const item = rawItem as Record<string, unknown>
      const slug = cleanId(item.slug) ?? `plato-${items.length + 1}`
      if (seen.has(slug)) return null
      seen.add(slug)

      const itemName = cleanText(item.name, 120)
      const price = Number(item.price)
      if (!itemName || !Number.isFinite(price) || price < 0 || price > 1_000_000) return null

      const photo = cleanPhotoUrl(item.photo)
      const variants = Array.isArray(item.variants)
        ? item.variants
            .map((v) => {
              if (!v || typeof v !== 'object') return null
              const variant = v as Record<string, unknown>
              const url = cleanPhotoUrl(variant.url)
              const w = Number(variant.w)
              if (!url || !Number.isFinite(w) || w <= 0 || w > 4000) return null
              return { w: Math.round(w), url }
            })
            .filter((v): v is { w: number; url: string } => v !== null)
        : []

      items.push({
        slug,
        name: itemName,
        price: Math.round(price),
        unit: cleanText(item.unit, 40),
        photo,
        ...(variants.length > 0 ? { variants } : {}),
        section: id,
      })
    }

    if (items.length > MAX_ITEMS) return null
    sections.push({
      id,
      name,
      blurb: cleanText(section.blurb, 160),
      items,
    })
  }

  const total = sections.reduce((n, s) => n + s.items.length, 0)
  return total > MAX_ITEMS ? null : sections
}

function cleanText(value: unknown, max: number): string {
  if (typeof value !== 'string') return ''
  return value.replace(/\s+/g, ' ').trim().slice(0, max)
}

function cleanId(value: unknown): string {
  if (typeof value !== 'string') return ''
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
}

/** Solo URLs propias del sitio o de Vercel Blob. */
function cleanPhotoUrl(value: unknown): string {
  if (typeof value !== 'string' || value.length === 0) return ''
  if (value.startsWith('/images/') || value.startsWith('/uploads/')) return value
  try {
    const url = new URL(value)
    if (url.protocol === 'https:' && url.hostname.endsWith('.public.blob.vercel-storage.com')) return value
  } catch {
    return ''
  }
  return ''
}

// ---------------------------------------------------------------------------
// Sesión

function auth(req: ApiRequest): boolean {
  return isAuthenticated(req.headers)
}

function clientIp(req: ApiRequest): string {
  const forwarded = req.headers['x-forwarded-for']
  if (forwarded) return forwarded.split(',')[0].trim()
  return req.headers['x-real-ip'] ?? 'local'
}

function getSession(req: ApiRequest): ApiResponse {
  return json(200, {
    authenticated: auth(req),
    configured: authConfigured(),
    storage: storageMode(),
  })
}

async function postSession(req: ApiRequest): Promise<ApiResponse> {
  if (!authConfigured()) {
    return errorJson(503, 'Falta configurar ADMIN_PASSWORD y AUTH_SECRET en Vercel')
  }
  if (!isSameOrigin(req)) return errorJson(403, 'Origen no permitido')

  const ip = clientIp(req)
  if (tooManyAttempts(ip)) return errorJson(429, 'Demasiados intentos. Espera 15 minutos.')

  const body = readJson<{ password?: unknown }>(req)
  const password = typeof body?.password === 'string' ? body.password : ''
  if (!checkPassword(password)) {
    registerFailedAttempt(ip)
    // Pequeña espera para encarecer la fuerza bruta.
    await new Promise((resolve) => setTimeout(resolve, 450))
    return errorJson(401, 'Contraseña incorrecta')
  }

  clearAttempts(ip)
  return json(
    200,
    { authenticated: true, configured: true, storage: storageMode() },
    { 'set-cookie': createSessionCookie() },
  )
}

function deleteSession(): ApiResponse {
  return json(200, { authenticated: false }, { 'set-cookie': clearSessionCookie() })
}

// ---------------------------------------------------------------------------
// Fotos

async function uploadPhoto(req: ApiRequest): Promise<ApiResponse> {
  if (!auth(req)) return errorJson(401, 'Sesión caducada: vuelve a entrar')
  if (!isSameOrigin(req)) return errorJson(403, 'Origen no permitido')

  const body = readJson<{ filename?: unknown; contentType?: unknown; data?: unknown }>(req)
  const contentType = typeof body?.contentType === 'string' ? body.contentType : ''
  const data = typeof body?.data === 'string' ? body.data : ''

  if (!IMAGE_TYPES.has(contentType)) return errorJson(415, 'Formato de imagen no admitido')
  if (!data) return errorJson(422, 'Falta la imagen')

  let bytes: Buffer
  try {
    bytes = Buffer.from(data, 'base64')
  } catch {
    return errorJson(422, 'La imagen no se pudo decodificar')
  }
  if (bytes.byteLength === 0 || bytes.byteLength > MAX_IMAGE_BYTES) {
    return errorJson(413, 'La imagen debe pesar menos de 2,5 MB')
  }

  const base = cleanId(body?.filename) || 'foto'
  const extension = contentType === 'image/jpeg' ? 'jpg' : contentType.split('/')[1]
  const name = `${base}-${Date.now().toString(36)}.${extension}`
  const url = await putPhoto(name, bytes, contentType)

  return json(200, { url, bytes: bytes.byteLength })
}
