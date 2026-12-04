import type { MenuFile } from '../../src/lib/menu-types'

// ---------------------------------------------------------------------------
// Dónde vive la carta:
//   - Vercel con Blob conectado → Vercel Blob (OIDC o BLOB_READ_WRITE_TOKEN).
//   - Desarrollo local        → .local-data/ en el proyecto (ignorado por git).
//   - Vercel sin Blob         → error claro; nunca se escribe en el disco de
//                               la función, que es de solo lectura.

const MENU_PATH = 'data/menu.json'
const LOCAL_DIR = '.local-data'

export type StorageMode = 'blob' | 'local' | 'unconfigured'

export function storageMode(): StorageMode {
  // Vercel autentica el SDK de dos formas: OIDC (BLOB_STORE_ID + el
  // VERCEL_OIDC_TOKEN que rota solo) o un token estático. Al conectar el
  // almacén al proyecto basta con que exista una de las dos.
  if (process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID) return 'blob'
  return process.env.VERCEL ? 'unconfigured' : 'local'
}

async function blob() {
  return import('@vercel/blob')
}

async function fs() {
  return import('node:fs/promises')
}

async function path() {
  return import('node:path')
}

// ---------------------------------------------------------------------------
// Carta

export async function readMenu(): Promise<MenuFile | null> {
  const mode = storageMode()

  if (mode === 'blob') {
    const { list } = await blob()
    const { blobs } = await list({ prefix: MENU_PATH, limit: 1 })
    if (blobs.length === 0) return null
    // El `?v=` evita que el CDN sirva la versión anterior tras un guardado.
    const res = await fetch(`${blobs[0].url}?v=${Date.now()}`, { cache: 'no-store' })
    if (!res.ok) return null
    return (await res.json()) as MenuFile
  }

  if (mode === 'local') {
    const [nodeFs, nodePath] = await Promise.all([fs(), path()])
    const file = nodePath.resolve(process.cwd(), LOCAL_DIR, 'menu.json')
    try {
      return JSON.parse(await nodeFs.readFile(file, 'utf8')) as MenuFile
    } catch {
      return null
    }
  }

  return null
}

export async function writeMenu(menu: MenuFile): Promise<void> {
  const mode = storageMode()

  if (mode === 'blob') {
    const { put } = await blob()
    await put(MENU_PATH, JSON.stringify(menu, null, 2), {
      access: 'public',
      contentType: 'application/json',
      addRandomSuffix: false,
      allowOverwrite: true,
    })
    return
  }

  if (mode === 'local') {
    const [nodeFs, nodePath] = await Promise.all([fs(), path()])
    const dir = nodePath.resolve(process.cwd(), LOCAL_DIR)
    await nodeFs.mkdir(dir, { recursive: true })
    await nodeFs.writeFile(nodePath.join(dir, 'menu.json'), JSON.stringify(menu, null, 2))
    return
  }

  throw new Error('Falta conectar Vercel Blob: no hay dónde guardar la carta.')
}

// ---------------------------------------------------------------------------
// Fotos. Se suben ya redimensionadas desde el navegador, así que aquí solo se
// persisten los bytes: nada de procesarlas en la función.

export async function putPhoto(name: string, bytes: Uint8Array, contentType: string): Promise<string> {
  const mode = storageMode()

  if (mode === 'blob') {
    const { put } = await blob()
    const result = await put(`productos/${name}`, Buffer.from(bytes), { access: 'public', contentType })
    return result.url
  }

  if (mode === 'local') {
    const [nodeFs, nodePath] = await Promise.all([fs(), path()])
    const dir = nodePath.resolve(process.cwd(), LOCAL_DIR, 'uploads')
    await nodeFs.mkdir(dir, { recursive: true })
    await nodeFs.writeFile(nodePath.join(dir, name), bytes)
    return `/uploads/${name}`
  }

  throw new Error('Falta conectar Vercel Blob: no hay dónde guardar las fotos.')
}
