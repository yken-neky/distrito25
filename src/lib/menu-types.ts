// Tipos de la carta. Los comparten el sitio (src/) y la API (api/), de modo
// que un plato tiene exactamente la misma forma en el JSON, en el navegador y
// en el almacenamiento.

export interface PhotoVariant {
  /** Ancho en píxeles de la variante. */
  w: number
  /** URL pública de la variante ya optimizada (WebP). */
  url: string
}

export interface MenuItem {
  slug: string
  name: string
  price: number
  unit: string
  photo: string
  /** Foto en varios anchos para el srcset. Opcional: la carta original no la tiene. */
  variants?: PhotoVariant[]
  section: string
}

export interface MenuSection {
  id: string
  name: string
  blurb: string
  items: MenuItem[]
}

export interface MenuFile {
  version: number
  /** ISO-8601 del último guardado. */
  updatedAt: string
  sections: MenuSection[]
}
