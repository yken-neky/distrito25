import { Star } from 'lucide-react'
import { motion } from 'motion/react'
import type { ReactNode } from 'react'

import { PHOTOS, type PhotoKey } from '../data'
import { cx } from '../lib/hooks'

// ---------------------------------------------------------------------------
// Logotipo

export function Logo({ size = 64, className }: { size?: number; className?: string }) {
  return (
    <img
      src="/images/distrito/logo.svg"
      alt="Distrito 25"
      width={size}
      height={size}
      className={cx('shrink-0 select-none', className)}
      draggable={false}
    />
  )
}

// ---------------------------------------------------------------------------
// Foto: cada imagen pasa por PHOTOS en data.ts

export function Photo({
  name,
  className,
  alt,
  fit = 'contain',
  eager,
}: {
  name: PhotoKey
  className?: string
  alt?: string
  fit?: 'contain' | 'cover'
  eager?: boolean
}) {
  const p = PHOTOS[name]
  return (
    <img
      src={p.src}
      alt={alt ?? p.alt}
      className={cx('select-none', fit === 'contain' ? 'object-contain' : 'object-cover', className)}
      draggable={false}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}

// ---------------------------------------------------------------------------
// Estrellas

export function Stars({ value, size = 14, className }: { value: number; size?: number; className?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-0.5', className)} role="img" aria-label={`Valorado con ${value} de 5`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star
          key={i}
          className={i < Math.round(value) ? 'text-sun' : 'text-line-strong'}
          style={{ width: size, height: size }}
          fill="currentColor"
          strokeWidth={0}
          aria-hidden
        />
      ))}
    </span>
  )
}

// ---------------------------------------------------------------------------
// Etiqueta

export function Badge({ children, tone = 'neutral', className }: { children: ReactNode; tone?: 'sun' | 'leaf' | 'tomato' | 'neutral'; className?: string }) {
  return (
    <span
      className={cx(
        'inline-flex h-6 items-center gap-1 rounded-[8px] px-2 text-[12px] font-semibold leading-none whitespace-nowrap',
        tone === 'sun' && 'bg-sun text-ink',
        tone === 'leaf' && 'bg-lime-soft text-forest',
        tone === 'tomato' && 'bg-tomato text-white',
        tone === 'neutral' && 'bg-card-2 text-muted',
        className,
      )}
    >
      {children}
    </span>
  )
}

// ---------------------------------------------------------------------------
// Encabezado de sección

export function SectionHeading({
  title,
  body,
  align = 'left',
  action,
  className,
  as: As = 'h2',
  eyebrow,
  eyebrowClassName,
}: {
  title: ReactNode
  body?: ReactNode
  align?: 'left' | 'center' | 'split'
  action?: ReactNode
  className?: string
  as?: 'h1' | 'h2'
  eyebrow?: string
  eyebrowClassName?: string
}) {
  if (align === 'split')
    return (
      <div className={cx('flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-12', className)}>
        <div>
          {eyebrow && <p className={cx('mb-3 text-[12px] font-semibold tracking-[0.18em] uppercase', eyebrowClassName ?? 'text-tomato-ink')}>{eyebrow}</p>}
          <As className="font-display max-w-[540px] text-[clamp(2rem,1.3rem+2vw,2.9rem)] leading-[1.08] font-semibold">{title}</As>
        </div>
        {(body || action) && (
          <div className="flex max-w-[420px] flex-col gap-4">
            {body && <p className="text-[15px] leading-relaxed text-muted">{body}</p>}
            {action}
          </div>
        )}
      </div>
    )
  return (
    <div className={cx('flex flex-col gap-3', align === 'center' && 'items-center text-center', className)}>
      {eyebrow && <p className={cx('text-[12px] font-semibold tracking-[0.18em] uppercase', eyebrowClassName ?? 'text-tomato-ink')}>{eyebrow}</p>}
      <As className="font-display text-[clamp(2rem,1.3rem+2vw,2.9rem)] leading-[1.08] font-semibold">{title}</As>
      {body && <p className={cx('text-[16px] leading-relaxed text-muted', align !== 'center' && 'max-w-[560px]')}>{body}</p>}
      {action}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Aparición al desplazar

export function Reveal({ children, delay = 0, className, y = 18 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
