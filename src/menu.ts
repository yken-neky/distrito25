import seed from './menu.json'
import type { MenuFile, MenuItem, MenuSection } from './lib/menu-types'

// La carta publicada vive en Vercel Blob y la sirve /api/menu. Este JSON es la
// semilla empaquetada: la primera vez que se abre el sitio, y como red de
// seguridad si la API no responde.

export type { MenuFile, MenuItem, MenuSection, PhotoVariant } from './lib/menu-types'

export const MENU_SEED = seed as MenuFile

export const MENU_SECTIONS: MenuSection[] = MENU_SEED.sections

export const MENU_ITEMS: MenuItem[] = MENU_SECTIONS.flatMap((s) => s.items)

export const MENU_COUNT = MENU_ITEMS.length

export const money = (n: number) => `${n.toLocaleString('es-ES')} $`
