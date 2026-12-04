import { ArrowRight, ArrowUpRight, Clock, MapPin, Search, UtensilsCrossed, X } from 'lucide-react'
import { useEffect, useMemo, useState, type ReactNode } from 'react'

import { AddControl } from '../components/AddControl'
import { ButtonLink } from '../components/Button'
import { Reveal, SmartImage } from '../components/Display'
import { SITE } from '../data'
import { cx } from '../lib/hooks'
import { useMenuData } from '../lib/menu-data'
import { money, type MenuItem } from '../menu'

// ---------------------------------------------------------------------------
// Tarjeta de producto

function ItemCard({ item }: { item: MenuItem }) {
  return (
    <article className="group flex items-center gap-3 rounded-[var(--radius-md)] border bg-white p-2.5 transition-[background-color,box-shadow,transform] duration-[var(--duration-base)] ease-[var(--ease-out)] active:bg-card-2 sm:flex-col sm:items-stretch sm:gap-0 sm:p-3 sm:active:bg-white sm:hover:-translate-y-1 sm:hover:shadow-[var(--shadow-card)]">
      <div className="img-ph relative size-[88px] shrink-0 overflow-hidden rounded-[var(--radius-sm)] bg-card-2 sm:size-auto sm:aspect-square sm:w-full">
        {item.photo ? (
          <SmartImage
            src={item.photo}
            alt={item.name}
            variants={item.variants}
            sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 88px"
            className="size-full object-cover transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out)] sm:group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex size-full items-center justify-center">
            <img src="/images/distrito/logo.svg" alt="" className="size-[52%] opacity-40" />
          </div>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col self-stretch sm:mt-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-[15px] leading-snug font-semibold">{item.name}</h3>
          <span className="hidden shrink-0 text-[15px] font-semibold tabular-nums sm:block">{money(item.price)}</span>
        </div>
        {item.unit && <p className="mt-0.5 line-clamp-1 text-[12px] text-muted sm:mt-1">{item.unit}</p>}
        <div className="mt-auto flex items-center justify-between gap-2 pt-2 sm:justify-end">
          <span className="text-[15px] font-semibold tabular-nums sm:hidden">{money(item.price)}</span>
          <AddControl item={item} size="sm" />
        </div>
      </div>
    </article>
  )
}

// ---------------------------------------------------------------------------
// Filtro de categorías

function FilterChip({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cx(
        'round inline-flex h-11 shrink-0 items-center rounded-full border px-4 text-[14px] font-medium transition-colors duration-[var(--duration-fast)] active:scale-[0.97] sm:h-10',
        selected ? 'border-forest bg-forest text-white' : 'border-line-strong bg-white text-ink hover:border-forest hover:bg-lime-soft',
      )}
    >
      {children}
    </button>
  )
}

// ---------------------------------------------------------------------------
// Página

export function MenuPage() {
  const [active, setActive] = useState<string>('todo')
  const [query, setQuery] = useState('')
  const { sections: allSections, count: totalCount } = useMenuData()

  useEffect(() => {
    document.title = 'Menú · Distrito 25, Vedado, La Habana'
  }, [])

  const q = query.trim().toLowerCase()
  const shown = useMemo(() => {
    return allSections
      .filter((s) => active === 'todo' || s.id === active)
      .map((s) => (q ? { ...s, items: s.items.filter((i) => i.name.toLowerCase().includes(q)) } : s))
      .filter((s) => s.items.length > 0)
  }, [active, q, allSections])
  const results = shown.reduce((n, s) => n + s.items.length, 0)

  return (
    <>
      <section className="on-dark doodles relative overflow-hidden bg-forest text-white">
        <div className="container-page relative grid gap-8 pt-8 pb-10 sm:gap-10 sm:pt-10 sm:pb-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:pt-14 lg:pb-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-1.5 text-[12px] font-medium tracking-[0.16em] uppercase">
              <UtensilsCrossed className="size-3.5 text-sun" aria-hidden />
              La carta completa
            </p>
            <h1 className="font-display mt-5 text-[clamp(2.8rem,1.5rem+4vw,4.6rem)] leading-[1] font-semibold tracking-[-0.03em]">
              Menú
            </h1>
            <p className="mt-4 max-w-[520px] text-[15.5px] leading-[1.7] text-on-forest-muted sm:mt-5 sm:text-[16px] sm:leading-[1.75]">
              Todo lo que sale de la cocina de Distrito 25: entrantes, tacos, burritos, platos fuertes, mariscos, pizzas y
              bebidas. {totalCount} platos en total, servidos todos los días hasta la medianoche.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
              <ButtonLink href={SITE.mapsUrl} target="_blank" rel="noreferrer" size="lg" className="w-full sm:w-auto" iconRight={<ArrowUpRight className="size-4" aria-hidden />}>
                Cómo llegar
              </ButtonLink>
              <ButtonLink href="/#carta" variant="outline-light" size="lg" className="w-full sm:w-auto" iconRight={<ArrowRight className="size-4" aria-hidden />}>
                Los imperdibles
              </ButtonLink>
            </div>
            <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-on-forest-muted">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-4 text-sun" aria-hidden /> {SITE.hoursShort}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-4 text-sun" aria-hidden /> {SITE.addressShort}
              </span>
            </p>
          </div>

          <div className="hidden justify-center lg:flex">
            <div className="relative">
              <div className="absolute inset-0 -m-10 rounded-full bg-[radial-gradient(closest-side,rgb(240_178_60/0.28),transparent)]" aria-hidden />
              <img
                src="/images/distrito/logo.svg"
                alt="Sello de Distrito 25: grill & tacos, hecho en Cuba"
                className="relative w-[300px] motion-safe:animate-float drop-shadow-[0_30px_40px_rgb(0_0_0/0.45)]"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="sticky top-16 z-30 border-b bg-paper/95 backdrop-blur sm:top-[84px]">
        <div className="container-page flex flex-col gap-2 py-2.5 sm:py-3">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar un plato…"
              aria-label="Buscar un plato en la carta"
              aria-describedby="busqueda-resultados"
              enterKeyHint="search"
              className="round h-10 w-full rounded-full border bg-white pr-10 pl-10 text-[15px] placeholder:text-muted/80 focus:border-forest focus:outline-none sm:h-11"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Borrar la búsqueda"
                className="round absolute top-1/2 right-1.5 grid size-8 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-card hover:text-ink"
              >
                <X className="size-4" aria-hidden />
              </button>
            )}
          </div>
          <div className="no-scrollbar -mx-(--page-pad) flex gap-2 overflow-x-auto px-(--page-pad)">
            <FilterChip selected={active === 'todo'} onClick={() => setActive('todo')}>
              Todo
            </FilterChip>
            {allSections.map((s) => (
              <FilterChip key={s.id} selected={active === s.id} onClick={() => setActive(s.id)}>
                {s.name}
              </FilterChip>
            ))}
          </div>
        </div>
      </div>

      <div className="container-page py-8 sm:py-12 md:py-16">
        <p id="busqueda-resultados" aria-live="polite" className={cx('-mt-2 mb-6 text-[13px] text-muted', !q && 'sr-only')}>
          {q ? `${results} ${results === 1 ? 'plato' : 'platos'} con “${query.trim()}”` : ''}
        </p>
        {q && shown.length === 0 && (
          <div className="rounded-[var(--radius-md)] border bg-white px-5 py-10 text-center">
            <p className="font-display text-[20px] font-semibold">No encontramos ese plato</p>
            <p className="mt-2 text-[14px] leading-relaxed text-muted">
              Prueba con otra palabra o mira la carta completa: {totalCount} platos, de los entrantes al postre.
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="round mt-4 inline-flex h-11 items-center rounded-full border border-line-strong px-4 text-[14px] font-medium hover:border-forest hover:bg-lime-soft"
            >
              Ver toda la carta
            </button>
          </div>
        )}
        {shown.map((section) => (
          <section key={section.id} id={section.id} className="cv-auto scroll-mt-[214px] not-last:mb-10 sm:scroll-mt-[196px] sm:not-last:mb-14">
            <div className="flex flex-wrap items-end justify-between gap-2 border-b pb-3 sm:gap-3 sm:pb-4">
              <div>
                <h2 className="font-display text-[clamp(1.55rem,1.2rem+1.2vw,2.1rem)] font-semibold">{section.name}</h2>
                <p className="mt-1 text-[13px] text-muted sm:text-[14px]">{section.blurb}</p>
              </div>
              <p className="text-[13px] text-muted">{section.items.length} platos</p>
            </div>
            <div className="mt-4 grid gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
              {section.items.map((item, i) => (
                <Reveal key={item.slug} delay={q ? 0 : (i % 4) * 0.04}>
                  <ItemCard item={item} />
                </Reveal>
              ))}
            </div>
          </section>
        ))}

        <div className="mt-6 rounded-[var(--radius-md)] bg-lime-soft p-5 text-[13px] leading-relaxed text-forest">
          Precios en pesos cubanos (CUP). La carta y la disponibilidad pueden cambiar según el día; consulta en el local por
          las sugerencias de la casa.
        </div>
      </div>

      <section className="on-dark doodles bg-forest text-white">
        <div className="container-page flex flex-col items-start gap-6 py-12 sm:py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-[clamp(1.8rem,1.3rem+1.6vw,2.4rem)] font-semibold">¿Reservamos mesa?</h2>
            <p className="mt-2 max-w-[520px] text-[15px] leading-relaxed text-on-forest-muted">
              Estamos en la Calle 25 entre M y N, Vedado, a dos minutos del Habana Libre. Para grupos de más de seis
              personas, escríbenos con un día de antelación.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <ButtonLink href={`mailto:${SITE.email}`} size="lg" className="w-full sm:w-auto">
              Escribir para reservar
            </ButtonLink>
            <ButtonLink href="/" variant="outline-light" size="lg" className="w-full sm:w-auto">
              Volver al inicio
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
