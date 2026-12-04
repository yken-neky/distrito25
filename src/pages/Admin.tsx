import { ArrowLeft, Check, ImagePlus, LogOut, Pencil, Plus, Search, Trash2, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react'

import { buttonClass } from '../components/Button'
import { cx } from '../lib/hooks'
import type { MenuFile, MenuItem, PhotoVariant } from '../lib/menu-types'
import { MENU_SEED, money } from '../menu'

// ---------------------------------------------------------------------------
// Panel privado de la carta: /admin. Lee y guarda en /api/menu y sube fotos ya
// redimensionadas a /api/upload. Todas las escrituras requieren la cookie de
// sesión que emite /api/session con la contraseña de ADMIN_PASSWORD.

type StorageMode = 'blob' | 'local' | 'unconfigured'

interface Session {
  authenticated: boolean
  configured: boolean
  storage: StorageMode
}

interface Draft {
  mode: 'new' | 'edit'
  section: string
  slug: string
  name: string
  price: string
  unit: string
  photo: string
  variants: PhotoVariant[]
}

// ---------------------------------------------------------------------------
// Utilidades

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
}

function uniqueSlug(base: string, menu: MenuFile): string {
  const taken = new Set(menu.sections.flatMap((s) => s.items.map((i) => i.slug)))
  const root = base || 'plato'
  if (!taken.has(root)) return root
  let n = 2
  while (taken.has(`${root}-${n}`)) n += 1
  return `${root}-${n}`
}

async function toBase64(blob: Blob): Promise<string> {
  const bytes = new Uint8Array(await blob.arrayBuffer())
  let binary = ''
  const chunk = 0x8000
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk))
  }
  return btoa(binary)
}

/** Redimensiona en el propio móvil: la API solo recibe WebP ya livianos. */
async function resizePhoto(file: File): Promise<{ w: number; data: string }[]> {
  const bitmap = await createImageBitmap(file)
  const maxWidth = Math.min(1080, bitmap.width)
  const widths = [...new Set([320, 640].filter((w) => w < maxWidth).concat(maxWidth))].sort((a, b) => a - b)
  const out: { w: number; data: string }[] = []

  for (const w of widths) {
    const h = Math.max(1, Math.round((bitmap.height * w) / bitmap.width))
    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('Este navegador no puede procesar la imagen')
    ctx.drawImage(bitmap, 0, 0, w, h)
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/webp', 0.85))
    if (!blob) throw new Error('No se pudo convertir la foto a WebP')
    out.push({ w, data: await toBase64(blob) })
  }

  bitmap.close()
  return out
}

const dateLabel = (iso: string) => {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return 'sin fecha'
  return date.toLocaleString('es-ES', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
}

// ---------------------------------------------------------------------------
// Página

export function AdminPage() {
  const [session, setSession] = useState<Session | null>(null)
  const [menu, setMenu] = useState<MenuFile | null>(null)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('todo')
  const [draft, setDraft] = useState<Draft | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [uploading, setUploading] = useState(false)
  const editorRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    document.title = 'Panel · Distrito 25'
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]')
    if (!robots) {
      robots = document.createElement('meta')
      robots.name = 'robots'
      document.head.appendChild(robots)
    }
    robots.content = 'noindex, nofollow'
  }, [])

  useEffect(() => {
    let alive = true
    void (async () => {
      try {
        const res = await fetch('/api/session', { headers: { accept: 'application/json' } })
        const data = (await res.json()) as Session
        if (!alive) return
        setSession(data)
        if (data.authenticated) await loadMenu()
      } catch {
        if (alive) setError('No pudimos contactar con el servidor del panel.')
      }
    })()
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function loadMenu() {
    try {
      const res = await fetch('/api/menu', { headers: { accept: 'application/json' } })
      if (res.status === 404) {
        // Todavía no se ha publicado nada: se parte de la carta del código.
        setMenu(MENU_SEED)
        return
      }
      if (!res.ok) throw new Error('No se pudo leer la carta')
      setMenu((await res.json()) as MenuFile)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudo leer la carta')
    }
  }

  const filtered = useMemo(() => {
    if (!menu) return []
    const q = query.trim().toLowerCase()
    return menu.sections
      .filter((s) => filter === 'todo' || s.id === filter)
      .map((s) => ({
        ...s,
        items: s.items.filter((i) => !q || i.name.toLowerCase().includes(q) || i.slug.includes(q)),
      }))
      .filter((s) => s.items.length > 0)
  }, [menu, query, filter])

  const total = menu ? menu.sections.reduce((n, s) => n + s.items.length, 0) : 0

  // -------------------------------------------------------------------------
  // Sesión

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const value = new FormData(form).get('password')
    const password = typeof value === 'string' ? value : ''

    setBusy(true)
    setError(null)
    try {
      const res = await fetch('/api/session', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      const data = (await res.json()) as Session & { error?: string }
      if (!res.ok) throw new Error(data.error ?? 'Contraseña incorrecta')
      form.reset()
      setSession(data)
      await loadMenu()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudo entrar')
    } finally {
      setBusy(false)
    }
  }

  async function logout() {
    await fetch('/api/session', { method: 'DELETE' })
    setSession({ authenticated: false, configured: true, storage: 'blob' })
    setMenu(null)
    setDraft(null)
  }

  // -------------------------------------------------------------------------
  // Carta

  async function persist(next: MenuFile) {
    setBusy(true)
    setError(null)
    try {
      const res = await fetch('/api/menu', {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ sections: next.sections }),
      })
      const data = (await res.json()) as MenuFile & { error?: string }
      if (!res.ok) throw new Error(data.error ?? 'No se pudo guardar')
      setMenu(data)
      setNotice(`Guardado a las ${new Date(data.updatedAt).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}`)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudo guardar')
    } finally {
      setBusy(false)
    }
  }

  function openNew(sectionId: string) {
    setDraft({ mode: 'new', section: sectionId, slug: '', name: '', price: '', unit: '', photo: '', variants: [] })
    setError(null)
    requestAnimationFrame(() => editorRef.current?.scrollIntoView({ block: 'start' }))
  }

  function openEdit(item: MenuItem) {
    setDraft({
      mode: 'edit',
      section: item.section,
      slug: item.slug,
      name: item.name,
      price: String(item.price),
      unit: item.unit,
      photo: item.photo,
      variants: item.variants ?? [],
    })
    setError(null)
    requestAnimationFrame(() => editorRef.current?.scrollIntoView({ block: 'start' }))
  }

  async function saveDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!menu || !draft) return

    const name = draft.name.trim()
    const price = Number(draft.price.replace(',', '.'))
    if (!name) {
      setError('Ponle un nombre al plato.')
      return
    }
    if (!Number.isFinite(price) || price < 0) {
      setError('El precio tiene que ser un número mayor o igual a cero.')
      return
    }

    const slug = draft.slug || uniqueSlug(slugify(name), menu)
    const item: MenuItem = {
      slug,
      name,
      price: Math.round(price),
      unit: draft.unit.trim(),
      photo: draft.photo,
      section: draft.section,
      ...(draft.variants.length > 0 ? { variants: draft.variants } : {}),
    }

    const sections = menu.sections.map((section) => {
      const without = section.items.filter((i) => i.slug !== slug)
      if (section.id !== draft.section) return { ...section, items: without }
      const exists = section.items.some((i) => i.slug === slug)
      return { ...section, items: exists ? section.items.map((i) => (i.slug === slug ? item : i)) : [...without, item] }
    })

    await persist({ ...menu, sections })
    setDraft(null)
  }

  async function removeItem(item: MenuItem) {
    if (!menu) return
    const ok = window.confirm(`¿Eliminar «${item.name}» de la carta? Esta acción no se puede deshacer.`)
    if (!ok) return
    const sections = menu.sections.map((section) => ({
      ...section,
      items: section.items.filter((i) => i.slug !== item.slug),
    }))
    await persist({ ...menu, sections })
  }

  async function onPickPhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file || !draft) return

    setUploading(true)
    setError(null)
    try {
      const base = draft.slug || slugify(draft.name) || 'plato'
      const sizes = await resizePhoto(file)
      const uploaded: PhotoVariant[] = []

      for (const size of sizes) {
        const res = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ filename: `${base}-${size.w}`, contentType: 'image/webp', data: size.data }),
        })
        const data = (await res.json()) as { url?: string; error?: string }
        if (!res.ok || !data.url) throw new Error(data.error ?? 'No se pudo subir la foto')
        uploaded.push({ w: size.w, url: data.url })
      }

      uploaded.sort((a, b) => a.w - b.w)
      const main = uploaded[uploaded.length - 1].url
      setDraft((current) => (current ? { ...current, photo: main, variants: uploaded } : current))
      setNotice('Foto lista. Pulsa «Guardar plato» para publicarla.')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudo subir la foto')
    } finally {
      setUploading(false)
    }
  }

  // -------------------------------------------------------------------------
  // Render

  return (
    <div className="min-h-dvh bg-paper">
      <header className="on-dark sticky top-0 z-30 bg-forest text-white">
        <div className="container-page flex h-16 items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <a href="/" aria-label="Volver al sitio" className="round grid size-9 shrink-0 place-items-center rounded-full border border-white/30 hover:bg-white/10">
              <ArrowLeft className="size-4" aria-hidden />
            </a>
            <div className="min-w-0">
              <p className="truncate text-[15px] leading-tight font-semibold">Panel de la carta</p>
              <p className="text-[12px] text-on-forest-muted">Distrito 25 · Calle 25, Vedado</p>
            </div>
          </div>
          {session?.authenticated && (
            <button type="button" onClick={logout} className="round inline-flex h-9 items-center gap-1.5 rounded-full border border-white/35 px-3 text-[13px] hover:bg-white/10">
              <LogOut className="size-4" aria-hidden /> Salir
            </button>
          )}
        </div>
      </header>

      <main className="container-page py-6 sm:py-8">
        {session === null && !error && <p className="py-16 text-center text-[15px] text-muted">Comprobando la sesión…</p>}

        {session && !session.authenticated && (
          <form onSubmit={login} className="mx-auto mt-6 w-full max-w-[440px] rounded-[var(--radius-md)] border bg-white p-6 sm:mt-10">
            <h1 className="font-display text-[26px] leading-tight font-semibold">Entra al panel</h1>
            <p className="mt-2 text-[14px] leading-relaxed text-muted">
              Desde aquí cambias nombres, precios y fotos de la carta. Los cambios se publican al instante en el sitio.
            </p>

            {!session.configured && (
              <p className="mt-4 rounded-[var(--radius-sm)] bg-sun-soft p-3 text-[13px] leading-relaxed text-ink">
                Falta configurar <code className="font-semibold">ADMIN_PASSWORD</code> y <code className="font-semibold">AUTH_SECRET</code> en
                las variables de entorno del proyecto en Vercel.
              </p>
            )}

            <label className="mt-5 block text-[13px] font-medium">
              Contraseña
              <input
                type="password"
                name="password"
                required
                autoComplete="current-password"
                className="round mt-1 h-11 w-full rounded-[10px] border bg-paper px-3 text-[15px] focus:border-forest focus:outline-none"
              />
            </label>

            {error && (
              <p role="alert" className="mt-3 rounded-[var(--radius-sm)] bg-tomato/10 p-3 text-[13px] text-tomato-ink">
                {error}
              </p>
            )}

            <button type="submit" disabled={busy} className={buttonClass('sun', 'md', 'mt-4 w-full')}>
              {busy ? 'Entrando…' : 'Entrar'}
            </button>
          </form>
        )}

        {session?.authenticated && !menu && !error && <p className="py-16 text-center text-[15px] text-muted">Cargando la carta…</p>}

        {session?.authenticated && menu && (
          <>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h1 className="font-display text-[clamp(1.7rem,1.3rem+1.4vw,2.2rem)] leading-tight font-semibold">Carta en vivo</h1>
                <p className="mt-1 text-[13px] text-muted">
                  {total} platos · {menu.sections.length} secciones · guardada {dateLabel(menu.updatedAt)}
                </p>
              </div>
              <button type="button" onClick={() => openNew(menu.sections[0]?.id ?? 'bebidas')} className={buttonClass('leaf', 'sm')}>
                <Plus className="size-4" aria-hidden /> Nuevo plato
              </button>
            </div>

            {session.storage === 'unconfigured' && (
              <p className="mt-4 rounded-[var(--radius-sm)] bg-sun-soft p-3 text-[13px] leading-relaxed text-ink">
                Vercel Blob no está conectado: los cambios no se pueden guardar todavía. Créalo en el proyecto de Vercel (Storage → Blob) y
                vuelve a desplegar; el token se inyecta solo.
              </p>
            )}

            {error && (
              <p role="alert" className="mt-4 rounded-[var(--radius-sm)] bg-tomato/10 p-3 text-[13px] text-tomato-ink">
                {error}
              </p>
            )}
            {notice && !error && (
              <p role="status" className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-lime-soft px-3 py-1.5 text-[13px] text-forest">
                <Check className="size-4" aria-hidden /> {notice}
              </p>
            )}

            {draft && (
              <form ref={editorRef} onSubmit={saveDraft} className="scroll-mt-20 rounded-[var(--radius-md)] border bg-white p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-[19px] font-semibold">{draft.mode === 'new' ? 'Nuevo plato' : 'Editar plato'}</h2>
                  <button type="button" onClick={() => setDraft(null)} aria-label="Cerrar el formulario" className="round grid size-8 place-items-center rounded-full bg-card hover:bg-card-2">
                    <X className="size-4" aria-hidden />
                  </button>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <label className="block text-[13px] font-medium">
                    Nombre
                    <input
                      value={draft.name}
                      onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                      required
                      autoFocus
                      className="round mt-1 h-11 w-full rounded-[10px] border bg-paper px-3 text-[15px] focus:border-forest focus:outline-none"
                    />
                  </label>
                  <label className="block text-[13px] font-medium">
                    Precio (CUP)
                    <input
                      value={draft.price}
                      onChange={(e) => setDraft({ ...draft, price: e.target.value })}
                      inputMode="decimal"
                      required
                      className="round mt-1 h-11 w-full rounded-[10px] border bg-paper px-3 text-[15px] tabular-nums focus:border-forest focus:outline-none"
                    />
                  </label>
                  <label className="block text-[13px] font-medium">
                    Unidad o porción
                    <input
                      value={draft.unit}
                      onChange={(e) => setDraft({ ...draft, unit: e.target.value })}
                      placeholder="120 g, 1 pza, 350 ml"
                      className="round mt-1 h-11 w-full rounded-[10px] border bg-paper px-3 text-[15px] focus:border-forest focus:outline-none"
                    />
                  </label>
                  <label className="block text-[13px] font-medium">
                    Sección
                    <select
                      value={draft.section}
                      onChange={(e) => setDraft({ ...draft, section: e.target.value })}
                      className="round mt-1 h-11 w-full rounded-[10px] border bg-paper px-3 text-[15px] focus:border-forest focus:outline-none"
                    >
                      {menu.sections.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-3 rounded-[var(--radius-sm)] bg-card p-3">
                  <div className="img-ph grid size-16 shrink-0 place-items-center overflow-hidden rounded-[10px] bg-white">
                    {draft.photo ? (
                      <img src={draft.photo} alt="" className="size-full object-cover" />
                    ) : (
                      <ImagePlus className="size-5 text-faint" aria-hidden />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <label
                      className={cx(
                        'round inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3 text-[13px] font-medium text-white',
                        uploading ? 'bg-forest/60' : 'bg-forest hover:bg-leaf',
                      )}
                    >
                      <ImagePlus className="size-4" aria-hidden />
                      {uploading ? 'Subiendo…' : draft.photo ? 'Cambiar foto' : 'Subir foto'}
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/avif"
                        className="sr-only"
                        onChange={onPickPhoto}
                        disabled={uploading}
                      />
                    </label>
                    <p className="mt-1 text-[12px] leading-snug text-muted">El móvil la reduce a 1080, 640 y 320 px en WebP antes de subirla.</p>
                  </div>
                  {draft.photo && (
                    <button
                      type="button"
                      onClick={() => setDraft({ ...draft, photo: '', variants: [] })}
                      className="round h-9 rounded-full px-3 text-[13px] font-medium text-tomato-ink hover:bg-white"
                    >
                      Quitar foto
                    </button>
                  )}
                </div>

                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <button type="submit" disabled={busy || uploading} className={buttonClass('leaf', 'md', 'w-full sm:w-auto')}>
                    {busy ? 'Guardando…' : 'Guardar plato'}
                  </button>
                  <button type="button" onClick={() => setDraft(null)} className={buttonClass('outline', 'md', 'w-full sm:w-auto')}>
                    Cancelar
                  </button>
                </div>
              </form>
            )}

            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative sm:max-w-[360px] sm:flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" aria-hidden />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar un plato…"
                  aria-label="Buscar un plato"
                  className="round h-11 w-full rounded-full border bg-white pr-4 pl-10 text-[15px] focus:border-forest focus:outline-none"
                />
              </div>
              <div className="no-scrollbar -mx-(--page-pad) flex gap-2 overflow-x-auto px-(--page-pad) sm:mx-0 sm:px-0">
                <button
                  type="button"
                  onClick={() => setFilter('todo')}
                  aria-pressed={filter === 'todo'}
                  className={chipClass(filter === 'todo')}
                >
                  Todo
                </button>
                {menu.sections.map((s) => (
                  <button key={s.id} type="button" onClick={() => setFilter(s.id)} aria-pressed={filter === s.id} className={chipClass(filter === s.id)}>
                    {s.name}
                  </button>
                ))}
              </div>
            </div>

            {filtered.length === 0 && <p className="mt-8 text-center text-[14px] text-muted">No hay platos que coincidan con «{query}».</p>}

            {filtered.map((section) => (
              <section key={section.id} className="mt-7">
                <div className="flex items-center justify-between gap-2 border-b pb-2">
                  <h2 className="font-display text-[18px] font-semibold">
                    {section.name} <span className="text-[13px] font-normal text-muted">· {section.items.length}</span>
                  </h2>
                  <button type="button" onClick={() => openNew(section.id)} className="round inline-flex h-8 items-center gap-1 rounded-full px-2.5 text-[13px] font-medium text-forest hover:bg-lime-soft">
                    <Plus className="size-3.5" aria-hidden /> Añadir
                  </button>
                </div>
                <ul className="divide-y divide-line">
                  {section.items.map((item) => (
                    <li key={item.slug} className="flex items-center gap-3 py-2.5">
                      <div className="img-ph size-12 shrink-0 overflow-hidden rounded-[10px] bg-white">
                        {item.photo ? (
                          <img src={item.photo} alt="" loading="lazy" className="size-full object-cover" />
                        ) : (
                          <img src="/images/distrito/logo.svg" alt="" className="size-full object-contain p-1 opacity-40" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[14px] font-semibold">{item.name}</p>
                        <p className="truncate text-[12px] text-muted">
                          {money(item.price)}
                          {item.unit ? ` · ${item.unit}` : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => openEdit(item)}
                        aria-label={`Editar ${item.name}`}
                        className="round grid size-9 shrink-0 place-items-center rounded-full border text-muted hover:border-forest hover:bg-lime-soft hover:text-forest"
                      >
                        <Pencil className="size-4" aria-hidden />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(item)}
                        aria-label={`Eliminar ${item.name}`}
                        className="round grid size-9 shrink-0 place-items-center rounded-full border text-muted hover:border-tomato hover:bg-tomato/10 hover:text-tomato-ink"
                      >
                        <Trash2 className="size-4" aria-hidden />
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </>
        )}

        {error && !session && (
          <p role="alert" className="mx-auto mt-6 max-w-[440px] rounded-[var(--radius-sm)] bg-tomato/10 p-3 text-[13px] text-tomato-ink">
            {error}
          </p>
        )}
      </main>
    </div>
  )
}

function chipClass(selected: boolean): string {
  return cx(
    'round inline-flex h-10 shrink-0 items-center rounded-full border px-4 text-[14px] font-medium transition-colors active:scale-[0.97]',
    selected ? 'border-forest bg-forest text-white' : 'border-line-strong bg-white text-ink hover:border-forest hover:bg-lime-soft',
  )
}
