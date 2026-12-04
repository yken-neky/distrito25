import { ArrowRight, ArrowUpRight, Check, Clock, Flame, Leaf, Mail, MapPin, Sun, UtensilsCrossed } from 'lucide-react'
import { motion } from 'motion/react'
import { useState, type ReactNode } from 'react'

import { AddControl } from '../components/AddControl'
import { ButtonLink } from '../components/Button'
import { Badge, Photo, Reveal, SectionHeading, SmartImage, Stars } from '../components/Display'
import {
  CATEGORIES,
  FACTS,
  FAVORITES,
  HERO,
  LOCAL,
  MENU,
  REVIEWS,
  SITE,
  STORY,
  TAG_LABELS,
  VISIT,
  bySlug,
  type CategoryId,
  type Dish,
} from '../data'
import { cx } from '../lib/hooks'
import { useMenuData } from '../lib/menu-data'

const money = (n: number) => `${n.toLocaleString('es-ES')} $`

const ease = [0.22, 1, 0.36, 1] as const

// ---------------------------------------------------------------------------
// Portada

const FACT_ICONS = { pin: MapPin, clock: Clock, utensils: UtensilsCrossed, sun: Sun } as const

function Hero() {
  return (
    <section id="inicio" className="on-dark doodles relative overflow-hidden bg-forest text-white">
      <div className="container-page relative grid gap-8 pt-8 pb-12 sm:gap-12 sm:pt-10 sm:pb-16 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:pt-16 lg:pb-20">
        <div className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-1.5 text-[12px] font-medium tracking-[0.16em] uppercase"
          >
            <Sun className="size-3.5 text-sun" aria-hidden />
            {HERO.eyebrow}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease }}
            className="font-display mt-5 text-[clamp(2.6rem,1.25rem+5.6vw,5.4rem)] leading-[1.02] font-semibold tracking-[-0.03em] sm:mt-6 sm:leading-[0.98]"
          >
            <span className="text-sun">{HERO.titleAccent}</span>
            <br />
            {HERO.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease }}
            className="mt-5 max-w-[490px] text-[15.5px] leading-[1.7] text-on-forest-muted sm:mt-7 sm:text-[16px] sm:leading-[1.75]"
          >
            {HERO.body}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease }}
            className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <ButtonLink href="#carta" size="lg" className="w-full sm:w-auto" iconRight={<ArrowRight className="size-5" aria-hidden />}>
              {HERO.primaryCta}
            </ButtonLink>
            <ButtonLink href={SITE.mapsUrl} target="_blank" rel="noreferrer" variant="outline-light" size="lg" className="w-full sm:w-auto" iconRight={<ArrowUpRight className="size-4" aria-hidden />}>
              {HERO.secondaryCta}
            </ButtonLink>
          </motion.div>
          <p className="mt-5 text-[13px] text-on-forest-muted sm:mt-6">{HERO.note}</p>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="absolute aspect-square w-[86%] rounded-full bg-[radial-gradient(closest-side,rgb(240_178_60/0.30),transparent)]" aria-hidden />
          <motion.div
            initial={{ opacity: 0, scale: 0.92, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
            className="relative w-full max-w-[430px]"
          >
            <Photo name="tacos" eager className="w-full drop-shadow-[0_40px_40px_rgb(0_0_0/0.45)] motion-safe:animate-float" />
          </motion.div>
          <motion.figure
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease }}
            className="absolute bottom-0 left-0 hidden max-w-[260px] rounded-[var(--radius-md)] bg-white p-5 text-ink shadow-[var(--shadow-float)] sm:block"
          >
            <Stars value={5} size={13} />
            <blockquote className="mt-2 text-[14px] leading-snug">“{HERO.quote}”</blockquote>
            <figcaption className="mt-2 text-[12px] text-muted">{HERO.quoteSource}</figcaption>
          </motion.figure>
        </div>
      </div>

      <div className="container-page pb-8 sm:pb-10">
        <dl className="grid grid-cols-2 gap-x-5 gap-y-6 border-t border-white/15 pt-7 sm:gap-x-6 sm:gap-y-7 sm:pt-8 lg:grid-cols-4">
          {FACTS.map((f) => {
            const Icon = FACT_ICONS[f.icon as keyof typeof FACT_ICONS]
            return (
              <div key={f.title} className="flex items-start gap-3">
                <span className="round mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-sun">
                  <Icon className="size-4" aria-hidden />
                </span>
                <div>
                  <dt className="text-[14px] font-semibold">{f.title}</dt>
                  <dd className="text-[13px] text-on-forest-muted">{f.body}</dd>
                </div>
              </div>
            )
          })}
        </dl>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Historia

function Story() {
  return (
    <section id="historia" className="container-page scroll-mt-20 py-14 sm:scroll-mt-24 sm:py-20 md:py-28">
      <div className="grid gap-10 sm:gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
        <Reveal className="relative">
          <div className="overflow-hidden rounded-[var(--radius-xl)] bg-card">
            <Photo name="mesa" fit="cover" className="aspect-[4/3] w-full" />
          </div>
          <div className="absolute -right-2 -bottom-6 hidden max-w-[230px] rounded-[var(--radius-md)] bg-white p-4 shadow-[var(--shadow-float)] sm:block">
            <p className="flex items-center gap-2 text-[13px] font-semibold text-forest">
              <MapPin className="size-4 text-tomato" aria-hidden />
              Calle 25, Vedado
            </p>
            <p className="mt-1 text-[13px] leading-relaxed text-muted">{VISIT.landmark}</p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <SectionHeading eyebrow={STORY.eyebrow} title={STORY.title} />
          <p className="mt-5 text-[16px] leading-relaxed font-medium sm:mt-6 sm:text-[17px]">{STORY.lead}</p>
          {STORY.body.map((p) => (
            <p key={p} className="mt-4 text-[15px] leading-relaxed text-muted">
              {p}
            </p>
          ))}
          <ul className="mt-7 grid gap-5 border-t border-line pt-7 sm:mt-8 sm:grid-cols-3 sm:gap-4 sm:pt-8">
            {STORY.values.map((v, i) => (
              <li key={v.title}>
                <span className="text-[12px] font-semibold text-tomato-ink">0{i + 1}</span>
                <h3 className="mt-1 text-[15px] font-semibold">{v.title}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">{v.body}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Platos

function DishCard({ dish }: { dish: Dish }) {
  const isFavorite = dish.tags.includes('favorito')
  const tags = dish.tags.filter((t) => t !== 'favorito')
  return (
    <article className="group flex flex-col rounded-[var(--radius-md)] bg-card p-3 transition-[background-color,transform,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-out)] sm:p-5 sm:hover:-translate-y-1 sm:hover:bg-card-2 sm:hover:shadow-[var(--shadow-card)]">
      <div className="img-ph relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[var(--radius-sm)] bg-white sm:aspect-square">
        <SmartImage
          src={dish.photo}
          alt=""
          sizes="(min-width: 640px) 45vw, 100vw"
          className="size-full object-cover transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out)] sm:group-hover:scale-[1.05]"
        />
        {isFavorite && (
          <span className="absolute top-2 left-2 sm:top-3 sm:left-3">
            <Badge tone="sun">Favorito</Badge>
          </span>
        )}
        <AddControl
          item={{ slug: dish.slug, name: dish.name, price: dish.price, photo: dish.photo }}
          className="absolute right-2 bottom-2"
        />
      </div>
      <div className="mt-3 flex items-start justify-between gap-3 sm:mt-4">
        <h3 className="text-[17px] leading-snug font-semibold sm:text-[18px]">{dish.name}</h3>
        <span className="shrink-0 text-[17px] font-semibold tabular-nums sm:text-[18px]">{money(dish.price)}</span>
      </div>
      <p className="mt-1.5 flex-1 text-[13.5px] leading-relaxed text-muted sm:text-[14px]">{dish.description}</p>
      {tags.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <li key={t}>
              <Badge tone="leaf">
                {t === 'picante' && <Flame className="size-3" aria-hidden />}
                {t === 'vegetariano' && <Leaf className="size-3" aria-hidden />}
                {t === 'sin gluten' && <Check className="size-3" aria-hidden />}
                {TAG_LABELS[t]}
              </Badge>
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}

function Favorites() {
  const { priceOf } = useMenuData()
  // El precio manda la carta publicada; la portada solo elige qué platos luce.
  const dishes = FAVORITES.map(bySlug)
    .filter((d): d is Dish => Boolean(d))
    .map((d) => ({ ...d, price: priceOf(d.slug) ?? d.price }))
  return (
    <section className="bg-lime" aria-labelledby="imperdibles">
      <div className="container-page py-12 sm:py-16 md:py-20">
        <SectionHeading
          align="split"
          eyebrow="Los imperdibles"
          title={<span id="imperdibles">Si es tu primera vez, empieza por aquí</span>}
          body="Los tres platos que más salen de la cocina: un taco, un burrito y el batido que todos piden."
          action={
            <a href="#carta" className="inline-flex min-h-10 items-center gap-1.5 text-[15px] font-medium text-forest hover:underline">
              Ver la carta completa <ArrowRight className="size-4" aria-hidden />
            </a>
          }
        />
        <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 md:grid-cols-3">
          {dishes.map((d, i) => (
            <Reveal key={d.slug} delay={i * 0.07}>
              <div className="h-full rounded-[var(--radius-md)] bg-white p-2">
                <DishCard dish={d} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function MenuSection() {
  const [active, setActive] = useState<CategoryId | 'todo'>('todo')
  const { priceOf } = useMenuData()
  const base = active === 'todo' ? MENU : MENU.filter((d) => d.category === active)
  const dishes = base.map((d) => ({ ...d, price: priceOf(d.slug) ?? d.price }))
  const current = CATEGORIES.find((c) => c.id === active)

  return (
    <section id="carta" className="container-page scroll-mt-20 py-14 sm:scroll-mt-24 sm:py-20 md:py-28">
      <SectionHeading
        align="split"
        eyebrow="La carta"
        title={<span id="carta-title">Para picar, compartir y repetir</span>}
        body="Tacos en tortilla de maíz, burritos bien cargados y platos para quedarse un rato. Todo se prepara al momento."
        action={
          <ButtonLink href="/menu" variant="outline" size="sm" className="self-start" iconRight={<ArrowRight className="size-4" aria-hidden />}>
            Ver el menú completo
          </ButtonLink>
        }
      />

      <div className="no-scrollbar -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 pb-2 sm:mt-10 md:mx-0 md:flex-wrap md:px-0">
        <FilterChip selected={active === 'todo'} onClick={() => setActive('todo')}>
          Todo
        </FilterChip>
        {CATEGORIES.map((c) => (
          <FilterChip key={c.id} selected={active === c.id} onClick={() => setActive(c.id)}>
            {c.name}
          </FilterChip>
        ))}
      </div>

      <p aria-live="polite" className="mt-4 min-h-5 text-[14px] text-muted">
        {current ? current.blurb : 'Una muestra de la casa, de la entrada al postre.'}
      </p>

      <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {dishes.map((d, i) => (
          <Reveal key={`${active}-${d.slug}`} delay={(i % 3) * 0.05}>
            <DishCard dish={d} />
          </Reveal>
        ))}
      </div>

      <p className="mt-6 text-[13px] text-muted sm:mt-8">{SITE.priceNote} Consulta la pizarra del local para las sugerencias del día.</p>
    </section>
  )
}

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
// El local

function Local() {
  return (
    <section id="local" className="scroll-mt-24 bg-card">
      <div className="container-page grid gap-10 py-14 sm:gap-12 sm:py-20 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
        <div className="grid grid-cols-[1.6fr_1fr] gap-3 sm:gap-4">
          <Reveal className="overflow-hidden rounded-[var(--radius-lg)]">
            <Photo name="terraza" fit="cover" className="size-full" />
          </Reveal>
          <div className="flex flex-col gap-4">
            <Reveal delay={0.06} className="overflow-hidden rounded-[var(--radius-lg)]">
              <Photo name="mesa" fit="cover" className="aspect-square w-full" />
            </Reveal>
            <Reveal delay={0.12} className="flex flex-1 flex-col justify-center rounded-[var(--radius-lg)] bg-tomato p-4 text-white sm:p-5">
              <span className="font-display text-[34px] leading-none">25</span>
              <p className="mt-2 text-[13px] leading-snug">Calle 25, entre M y N. Vedado, La Habana.</p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.08}>
          <SectionHeading eyebrow={LOCAL.eyebrow} title={LOCAL.title} />
          <p className="mt-6 text-[16px] leading-relaxed text-muted">{LOCAL.body}</p>

          <figure className="mt-8 rounded-[var(--radius-md)] border-l-[3px] border-tomato bg-white p-6">
            <Stars value={5} size={14} />
            <blockquote className="font-display mt-3 text-[20px] leading-snug">
              “Un ambiente cálido y acogedor, en el corazón del Vedado.”
            </blockquote>
            <figcaption className="mt-3 text-[13px] text-muted">Opinión de un cliente · Tripadvisor</figcaption>
          </figure>

          <p className="mt-6 text-[14px] leading-relaxed text-muted">{LOCAL.note}</p>
        </Reveal>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Reseñas

function Reviews() {
  return (
    <section id="resenas" className="container-page scroll-mt-20 py-14 sm:scroll-mt-24 sm:py-20 md:py-28">
      <SectionHeading
        align="split"
        eyebrow="Reseñas"
        title={<span id="resenas-title">Lo que se dice de la mesa</span>}
        body="Citas de opiniones publicadas por clientes en Tripadvisor. Cada viajero cuenta su experiencia."
        action={
          <ButtonLink href={SITE.tripadvisorUrl} target="_blank" rel="noreferrer" variant="outline" size="sm" iconRight={<ArrowUpRight className="size-4" aria-hidden />} className="self-start">
            Ver todas las opiniones
          </ButtonLink>
        }
      />
      <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 md:grid-cols-3">
        {REVIEWS.map((r, i) => (
          <Reveal key={r.title} delay={i * 0.06}>
            <figure className="flex h-full flex-col gap-4 rounded-[var(--radius-md)] border bg-white p-5 sm:p-6">
              <Stars value={r.rating} size={15} />
              <h3 className="font-display text-[20px] leading-tight font-semibold">{r.title}</h3>
              <blockquote className="flex-1 text-[15px] leading-relaxed text-muted">{r.body}</blockquote>
              <figcaption className="border-t border-line pt-4">
                <p className="text-[14px] font-semibold">{r.name}</p>
                <p className="text-[12px] text-muted">{r.meta}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Visita

function Visit() {
  return (
    <section id="visita" className="on-dark doodles scroll-mt-20 bg-forest text-white sm:scroll-mt-24">
      <div className="container-page grid gap-10 py-14 sm:gap-12 sm:py-20 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <SectionHeading
            eyebrow={VISIT.eyebrow}
            title={<span className="text-white">{VISIT.title}</span>}
            eyebrowClassName="text-sun"
          />
          <p className="mt-5 max-w-[500px] text-[16px] leading-relaxed text-on-forest-muted">{VISIT.body}</p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[14px]">
            <MapPin className="size-4 text-sun" aria-hidden />
            {VISIT.landmark}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
            <ButtonLink href={SITE.mapsUrl} target="_blank" rel="noreferrer" size="lg" className="w-full sm:w-auto" iconRight={<ArrowUpRight className="size-4" aria-hidden />}>
              Abrir en Google Maps
            </ButtonLink>
            <ButtonLink href={`mailto:${SITE.email}`} variant="outline-light" size="lg" className="w-full sm:w-auto" icon={<Mail className="size-4" aria-hidden />}>
              Escribir para reservar
            </ButtonLink>
          </div>
          <p className="mt-5 text-[13px] text-on-forest-muted">{VISIT.bookingNote}</p>
        </div>

        <div className="rounded-[var(--radius-lg)] bg-white p-5 text-ink shadow-[var(--shadow-float)] sm:p-7">
          <h3 className="font-display text-[24px] font-semibold">Información práctica</h3>
          <dl className="mt-6 flex flex-col divide-y divide-line">
            <div className="flex gap-4 py-4">
              <MapPin className="mt-0.5 size-5 shrink-0 text-tomato" aria-hidden />
              <div>
                <dt className="text-[12px] font-semibold tracking-[0.12em] text-muted uppercase">{VISIT.addressLabel}</dt>
                <dd className="mt-1 text-[15px]">
                  <a href={SITE.mapsUrl} target="_blank" rel="noreferrer" className="hover:underline">
                    {SITE.address}
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex gap-4 py-4">
              <Clock className="mt-0.5 size-5 shrink-0 text-tomato" aria-hidden />
              <div>
                <dt className="text-[12px] font-semibold tracking-[0.12em] text-muted uppercase">{VISIT.hoursLabel}</dt>
                {SITE.hours.map((h) => (
                  <dd key={h.days} className="mt-1 flex flex-wrap justify-between gap-x-6 text-[15px]">
                    <span>{h.days}</span>
                    <span className="tabular-nums">{h.time}</span>
                  </dd>
                ))}
              </div>
            </div>
            <div className="flex gap-4 py-4">
              <Mail className="mt-0.5 size-5 shrink-0 text-tomato" aria-hidden />
              <div>
                <dt className="text-[12px] font-semibold tracking-[0.12em] text-muted uppercase">{VISIT.contactLabel}</dt>
                <dd className="mt-1 text-[15px]">
                  <a href={`mailto:${SITE.email}`} className="break-all hover:underline">
                    {SITE.email}
                  </a>
                </dd>
              </div>
            </div>
          </dl>
          <div className="mt-2 rounded-[var(--radius-sm)] bg-lime-soft p-4 text-[13px] leading-relaxed text-forest">
            Servicio de mesa para comidas y cenas. Terraza disponible; capacidad limitada los fines de semana.
          </div>
        </div>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------

export function Home() {
  return (
    <>
      <Hero />
      <Story />
      <Favorites />
      <MenuSection />
      <Local />
      <Reviews />
      <Visit />
    </>
  )
}
