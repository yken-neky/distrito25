import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'



export interface CartLine {
  slug: string
  name: string
  price: number
  unit: string
  photo: string
  qty: number
}

/** Lo mínimo para agregar algo al carrito: sirve tanto para /menu como para la portada. */
export interface CartInput {
  slug: string
  name: string
  price: number
  photo: string
  unit?: string
}

export const MAX_QTY = 99
const STORAGE_KEY = 'distrito25:carrito'

function clampQty(n: number) {
  return Math.min(MAX_QTY, Math.max(1, Math.round(n)))
}

// El carrito sobrevive a la navegación entre `/` y `/menu` (que recarga la
// página) porque se guarda en localStorage. Se valida al leer por si el dato
// guardado es de una versión anterior o está corrupto.
function readStored(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.flatMap((row): CartLine[] => {
      if (typeof row !== 'object' || row === null) return []
      const r = row as Record<string, unknown>
      if (typeof r.slug !== 'string' || typeof r.name !== 'string') return []
      if (typeof r.price !== 'number' || !Number.isFinite(r.price) || r.price < 0) return []
      if (typeof r.qty !== 'number') return []
      return [
        {
          slug: r.slug,
          name: r.name,
          price: r.price,
          unit: typeof r.unit === 'string' ? r.unit : '',
          photo: typeof r.photo === 'string' ? r.photo : '',
          qty: clampQty(r.qty),
        },
      ]
    })
  } catch {
    return []
  }
}

interface CartContextValue {
  items: CartLine[]
  count: number
  total: number
  open: boolean
  /** Slug del último plato agregado; se limpia solo y sirve para el «Agregado ✓». */
  lastAdded: string | null
  qtyOf: (slug: string) => number
  add: (item: CartInput) => void
  inc: (slug: string) => void
  dec: (slug: string) => void
  remove: (slug: string) => void
  clear: () => void
  openCart: () => void
  closeCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>(readStored)
  const [open, setOpen] = useState(false)
  const [lastAdded, setLastAdded] = useState<string | null>(null)
  const addedTimer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(addedTimer.current), [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Sin almacenamiento el carrito sigue funcionando en memoria.
    }
  }, [items])

  const add = useCallback((item: CartInput) => {
    setItems((prev) => {
      const found = prev.find((l) => l.slug === item.slug)
      if (found) return prev.map((l) => (l.slug === item.slug ? { ...l, qty: clampQty(l.qty + 1) } : l))
      return [...prev, { slug: item.slug, name: item.name, price: item.price, unit: item.unit ?? '', photo: item.photo, qty: 1 }]
    })
    // Confirmación breve en la tarjeta y un toque corto en el móvil.
    setLastAdded(item.slug)
    window.clearTimeout(addedTimer.current)
    addedTimer.current = window.setTimeout(() => setLastAdded(null), 1300)
    if (typeof navigator.vibrate === 'function') navigator.vibrate(10)
  }, [])

  const inc = useCallback((slug: string) => {
    setItems((prev) => prev.map((l) => (l.slug === slug ? { ...l, qty: clampQty(l.qty + 1) } : l)))
  }, [])

  const dec = useCallback((slug: string) => {
    setItems((prev) => prev.map((l) => (l.slug === slug ? { ...l, qty: clampQty(l.qty - 1) } : l)))
  }, [])

  const remove = useCallback((slug: string) => {
    setItems((prev) => prev.filter((l) => l.slug !== slug))
  }, [])

  const clear = useCallback(() => setItems([]), [])

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((n, l) => n + l.qty, 0)
    const total = items.reduce((n, l) => n + l.price * l.qty, 0)
    return {
      items,
      count,
      total,
      open,
      lastAdded,
      qtyOf: (slug) => items.find((l) => l.slug === slug)?.qty ?? 0,
      add,
      inc,
      dec,
      remove,
      clear,
      openCart: () => setOpen(true),
      closeCart: () => setOpen(false),
    }
  }, [items, open, lastAdded, add, inc, dec, remove, clear])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart debe usarse dentro de <CartProvider>')
  return ctx
}
