import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import { MENU_SEED } from '../menu'
import type { MenuFile, MenuItem, MenuSection } from './menu-types'

// La carta se pide a /api/menu y se guarda en localStorage para que la segunda
// visita pinte al instante. Mientras no haya respuesta (o si la API falla), se
// usa la copia empaquetada en el build: la página nunca se queda sin carta.

const CACHE_KEY = 'distrito25:carta:v1'

function readCache(): MenuFile | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as MenuFile
    return Array.isArray(parsed?.sections) && parsed.sections.length > 0 ? parsed : null
  } catch {
    return null
  }
}

function writeCache(menu: MenuFile): void {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(menu))
  } catch {
    // Sin espacio o modo privado: seguimos con la copia en memoria.
  }
}

export async function fetchMenu(): Promise<MenuFile> {
  const res = await fetch('/api/menu', { headers: { accept: 'application/json' } })
  if (!res.ok) throw new Error(`La carta no está disponible (${res.status})`)
  const data = (await res.json()) as MenuFile
  if (!Array.isArray(data?.sections) || data.sections.length === 0) throw new Error('La carta llegó vacía')
  return data
}

interface MenuContextValue {
  menu: MenuFile
  sections: MenuSection[]
  items: MenuItem[]
  count: number
  updatedAt: string
  priceOf: (slug: string) => number | undefined
  photoOf: (slug: string) => string | undefined
  refresh: () => void
}

const MenuContext = createContext<MenuContextValue | null>(null)

export function MenuProvider({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState<MenuFile>(() => readCache() ?? MENU_SEED)
  const [nonce, setNonce] = useState(0)

  useEffect(() => {
    let alive = true
    fetchMenu()
      .then((fresh) => {
        if (!alive) return
        setMenu(fresh)
        writeCache(fresh)
      })
      .catch(() => {
        // Sin API (o sin red): la carta empaquetada ya está en pantalla.
      })
    return () => {
      alive = false
    }
  }, [nonce])

  const refresh = useCallback(() => setNonce((n) => n + 1), [])

  const value = useMemo<MenuContextValue>(() => {
    const items = menu.sections.flatMap((s) => s.items)
    const bySlug = new Map(items.map((i) => [i.slug, i]))
    return {
      menu,
      sections: menu.sections,
      items,
      count: items.length,
      updatedAt: menu.updatedAt,
      priceOf: (slug) => bySlug.get(slug)?.price,
      photoOf: (slug) => bySlug.get(slug)?.photo,
      refresh,
    }
  }, [menu, refresh])

  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>
}

export function useMenuData(): MenuContextValue {
  const ctx = useContext(MenuContext)
  if (!ctx) throw new Error('useMenuData necesita estar dentro de <MenuProvider>')
  return ctx
}
