import { ArrowUpRight, Clock, Mail, MapPin, Menu as MenuIcon, ShoppingBag, UtensilsCrossed, X } from 'lucide-react'
import { useEffect, useState } from 'react'

import { FOOTER, NAV, SITE } from '../data'
import { useCart } from '../lib/cart'
import { money } from '../menu'
import { cx } from '../lib/hooks'
import { ButtonLink } from './Button'
import { Logo } from './Display'

export function Nav({ page = 'home' }: { page?: 'home' | 'menu' }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { count, total, openCart } = useCart()
  // En la página de menú los enlaces llevan de vuelta a la portada.
  const base = page === 'menu' ? '/' : ''

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className={cx('on-dark sticky top-0 z-40 bg-forest transition-shadow duration-[var(--duration-base)]', scrolled && 'shadow-[0_10px_30px_-18px_rgb(0_0_0/0.6)]')}>
      <a href="#contenido" className="sr-only rounded-full bg-sun px-4 py-2 text-ink focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50">
        Ir al contenido
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-3 sm:h-[84px] sm:gap-6">
        <a href={page === 'menu' ? '/' : '#inicio'} aria-label="Distrito 25, inicio" className="rounded-[10px]">
          <Logo className="size-12 sm:size-16" />
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={`${base}${n.href}`}
              className="relative inline-flex h-10 items-center text-[15px] text-white/85 transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-sun after:transition-transform after:duration-[var(--duration-base)] hover:text-white hover:after:scale-x-100"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openCart}
            aria-label={count > 0 ? `Abrir el carrito: ${count} ${count === 1 ? 'producto' : 'productos'}` : 'Abrir el carrito'}
            className="round relative inline-flex size-10 items-center justify-center rounded-full border-[1.5px] border-white/45 text-white transition-colors hover:bg-white hover:text-forest"
          >
            <ShoppingBag className="size-5" aria-hidden />
            {count > 0 && (
              <span className="absolute -top-1.5 -right-1.5 grid size-5 place-items-center rounded-full bg-sun text-[11px] font-bold text-ink tabular-nums">
                {count}
              </span>
            )}
          </button>
          <ButtonLink
            href="/menu"
            aria-current={page === 'menu' ? 'page' : undefined}
            size="sm"
            className="px-5 max-sm:hidden"
            iconRight={<UtensilsCrossed className="size-4" aria-hidden />}
          >
            Menú
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Abrir menú"
            aria-expanded={open}
            className="round inline-flex size-10 items-center justify-center rounded-full border-[1.5px] border-white/70 text-white transition-colors hover:bg-white hover:text-forest lg:hidden"
          >
            <MenuIcon className="size-5" aria-hidden />
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" aria-label="Cerrar menú" onClick={() => setOpen(false)} className="absolute inset-0 bg-scrim/70" />
          <div className="absolute inset-x-3 top-[max(0.75rem,env(safe-area-inset-top))] max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain rounded-[var(--radius-lg)] bg-white p-5 shadow-[var(--shadow-float)]">
            <div className="flex items-center justify-between">
              <Logo size={52} />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar menú"
                className="round flex size-10 items-center justify-center rounded-full bg-card text-ink hover:bg-card-2"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <nav aria-label="Móvil" className="mt-4 flex flex-col">
              <a
                href="/menu"
                onClick={() => setOpen(false)}
                aria-current={page === 'menu' ? 'page' : undefined}
                className="mb-1 flex min-h-12 items-center gap-2 rounded-[var(--radius-sm)] bg-forest px-3 text-[17px] font-medium text-white"
              >
                <UtensilsCrossed className="size-4 text-sun" aria-hidden /> Menú
              </a>
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={`${base}${n.href}`}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center rounded-[var(--radius-sm)] px-3 text-[17px] font-medium hover:bg-card"
                >
                  {n.label}
                </a>
              ))}
              {count > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false)
                    openCart()
                  }}
                  className="mt-2 flex min-h-12 items-center justify-between gap-2 rounded-[var(--radius-sm)] bg-card px-3 text-[17px] font-medium text-ink"
                >
                  <span className="inline-flex items-center gap-2">
                    <ShoppingBag className="size-4 text-forest" aria-hidden /> Tu pedido
                  </span>
                  <span className="text-[15px] font-semibold text-forest tabular-nums">
                    {count} · {money(total)}
                  </span>
                </button>
              )}
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="mt-2 flex min-h-12 items-center gap-2 rounded-[var(--radius-sm)] bg-lime-soft px-3 text-[17px] font-medium text-forest"
              >
                Cómo llegar <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}

export function Footer() {
  return (
    <footer className="on-dark doodles bg-forest text-white">
      <div className="container-page grid gap-10 pt-12 pb-10 sm:gap-12 sm:pt-16 md:grid-cols-[1.4fr_2fr]">
        <div className="flex flex-col gap-5">
          <Logo size={80} />
          <p className="max-w-[340px] text-[15px] leading-relaxed text-on-forest-muted">{FOOTER.blurb}</p>
          <ul className="flex flex-col gap-1 text-[14px] text-on-forest-muted">
            <li>
              <a href={SITE.mapsUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center gap-2 hover:text-white">
                <MapPin className="size-4 shrink-0" aria-hidden /> {SITE.addressShort}
              </a>
            </li>
            <li className="inline-flex min-h-9 items-center gap-2">
              <Clock className="size-4 shrink-0" aria-hidden /> {SITE.hoursShort}
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="inline-flex min-h-9 items-center gap-2 hover:text-white">
                <Mail className="size-4 shrink-0" aria-hidden /> {SITE.email}
              </a>
            </li>
          </ul>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.4fr]">
          {FOOTER.columns.map((c) => (
            <div key={c.title}>
              <h2 className="mb-3 text-[15px] font-semibold text-sun">{c.title}</h2>
              <ul className="flex flex-col">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="inline-flex min-h-10 items-center text-[15px] text-on-forest-muted hover:text-white">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className="mb-3 text-[15px] font-semibold text-sun">Tripadvisor</h2>
            <p className="max-w-[260px] text-[14px] leading-relaxed text-on-forest-muted">Opiniones de quienes ya se sentaron a la mesa.</p>
            <a
              href={SITE.tripadvisorUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex min-h-10 items-center gap-1.5 text-[14px] font-medium text-white hover:text-sun"
            >
              Leer las reseñas <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </div>
        </div>
      </div>
      <div className="container-page flex flex-col gap-2 border-t border-white/10 py-6 text-[13px] text-on-forest-muted sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {SITE.name}. Todos los derechos reservados.</p>
        <p>{SITE.priceNote}</p>
      </div>
    </footer>
  )
}
