import { ArrowRight, ArrowUpRight, Clock, MapPin, Plus, UtensilsCrossed } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'

import { ButtonLink } from '../components/Button'
import { CartWidget } from '../components/Cart'
import { Reveal } from '../components/Display'
import { SITE } from '../data'
import { useCart } from '../lib/cart'
import { cx } from '../lib/hooks'
import { MENU_COUNT, MENU_SECTIONS, money, type MenuItem } from '../menu'

// ---------------------------------------------------------------------------
// Tarjeta de producto

function ItemCard({ item }: { item: MenuItem }) {
  const { add, qtyOf } = useCart()
  const qty = qtyOf(item.slug)

  return (
    <article className="group flex flex-col rounded-[var(--radius-md)] border bg-white p-3 transition-[box-shadow,transform] duration-[var(--duration-base)] ease-[var(--ease-out)] hover:-translate-y-1 hover:shadow-[var(--shadow-card)]">
      <div className="relative aspect-square overflow-hidden rounded-[var(--radius-sm)] bg-card-2">
        {item.photo ? (
          <img
            src={item.photo}
            alt={item.name}
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out)] group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex size-full items-center justify-center">
            <img src="/images/distrito/logo.svg" alt="" className="size-[52%] opacity-40" />
          </div>
        )}
        {qty > 0 && (
          <span className="absolute top-2 left-2 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-sun px-1.5 text-[12px] font-bold text-ink tabular-nums">
            {qty}
          </span>
        )}
        <button
          type="button"
          onClick={() => add(item)}
          aria-label={`Agregar ${item.name} al pedido`}
          className="round absolute right-2 bottom-2 inline-flex h-9 items-center gap-1.5 rounded-full bg-forest px-3 text-[13px] font-medium text-white shadow-[0_8px_18px_-10px_rgb(0_0_0/0.9)] transition-colors hover:bg-leaf active:scale-95"
        >
          <Plus className="size-4" aria-hidden /> Agregar
        </button>
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <h3 className="text-[15px] leading-snug font-semibold">{item.name}</h3>
        <span className="shrink-0 text-[15px] font-semibold tabular-nums">{money(item.price)}</span>
      </div>
      {item.unit && <p className="mt-1 text-[12px] text-muted">{item.unit}</p>}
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
        'round inline-flex h-10 shrink-0 items-center rounded-full border px-4 text-[14px] font-medium transition-colors duration-[var(--duration-fast)] active:scale-[0.97]',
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

  useEffect(() => {
    document.title = 'Menú · Distrito 25, Vedado, La Habana'
  }, [])

  const shown = active === 'todo' ? MENU_SECTIONS : MENU_SECTIONS.filter((s) => s.id === active)

  return (
    <>
      <section className="on-dark doodles relative overflow-hidden bg-forest text-white">
        <div className="container-page relative grid gap-10 pt-10 pb-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:pt-14 lg:pb-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-1.5 text-[12px] font-medium tracking-[0.16em] uppercase">
              <UtensilsCrossed className="size-3.5 text-sun" aria-hidden />
              La carta completa
            </p>
            <h1 className="font-display mt-5 text-[clamp(2.8rem,1.5rem+4vw,4.6rem)] leading-[1] font-semibold tracking-[-0.03em]">
              Menú
            </h1>
            <p className="mt-5 max-w-[520px] text-[16px] leading-[1.75] text-on-forest-muted">
              Todo lo que sale de la cocina de Distrito 25: entrantes, tacos, burritos, platos fuertes, mariscos, pizzas y
              bebidas. {MENU_COUNT} platos en total, servidos todos los días hasta la medianoche.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={SITE.mapsUrl} target="_blank" rel="noreferrer" size="lg" iconRight={<ArrowUpRight className="size-4" aria-hidden />}>
                Cómo llegar
              </ButtonLink>
              <ButtonLink href="/#carta" variant="outline-light" size="lg" iconRight={<ArrowRight className="size-4" aria-hidden />}>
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

      <div className="sticky top-[84px] z-30 border-b bg-paper/95 backdrop-blur">
        <div className="container-page no-scrollbar flex gap-2 overflow-x-auto py-3">
          <FilterChip selected={active === 'todo'} onClick={() => setActive('todo')}>
            Todo
          </FilterChip>
          {MENU_SECTIONS.map((s) => (
            <FilterChip key={s.id} selected={active === s.id} onClick={() => setActive(s.id)}>
              {s.name}
            </FilterChip>
          ))}
        </div>
      </div>

      <div className="container-page py-12 md:py-16">
        {shown.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-[150px] not-last:mb-14">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b pb-4">
              <div>
                <h2 className="font-display text-[clamp(1.6rem,1.2rem+1.2vw,2.1rem)] font-semibold">{section.name}</h2>
                <p className="mt-1 text-[14px] text-muted">{section.blurb}</p>
              </div>
              <p className="text-[13px] text-muted">{section.items.length} platos</p>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {section.items.map((item, i) => (
                <Reveal key={item.slug} delay={(i % 4) * 0.04}>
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
        <div className="container-page flex flex-col items-start gap-6 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-[clamp(1.8rem,1.3rem+1.6vw,2.4rem)] font-semibold">¿Reservamos mesa?</h2>
            <p className="mt-2 max-w-[520px] text-[15px] leading-relaxed text-on-forest-muted">
              Estamos en la Calle 25 entre M y N, Vedado, a dos minutos del Habana Libre. Para grupos de más de seis
              personas, escríbenos con un día de antelación.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={`mailto:${SITE.email}`} size="lg">
              Escribir para reservar
            </ButtonLink>
            <ButtonLink href="/" variant="outline-light" size="lg">
              Volver al inicio
            </ButtonLink>
          </div>
        </div>
      </section>

      <CartWidget />
    </>
  )
}
