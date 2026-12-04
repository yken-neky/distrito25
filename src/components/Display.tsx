import { Star } from 'lucide-react'
import { motion } from 'motion/react'
import type { ReactNode } from 'react'

import { PHOTOS, type PhotoKey } from '../data'
import { IMAGE_META } from '../generated/images'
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
// Imagen con srcset: usa las variantes AVIF/WebP que genera
// scripts/build-images.mjs y deja el original como respaldo. Si una foto no
// tiene variantes, se sirve tal cual.

export function SmartImage({
  src,
  alt = '',
  className,
  sizes = '100vw',
  eager,
  width,
  height,
  variants,
}: {
  src: string
  alt?: string
  className?: string
  sizes?: string
  eager?: boolean
  width?: number
  height?: number
  /** Variantes ya optimizadas (fotos subidas desde el panel). */
  variants?: { w: number; url: string }[]
}) {
  const meta = IMAGE_META[src]
  const base = src.replace(/\.(jpe?g|png|webp)$/i, '')
  const loading = eager ? 'eager' : 'lazy'

  if (variants && variants.length > 1) {
    const sorted = [...variants].sort((a, b) => a.w - b.w)
    return (
      <img
        src={src}
        srcSet={sorted.map((v) => `${v.url} ${v.w}w`).join(', ')}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        className={className}
        draggable={false}
        loading={loading}
        decoding="async"
      />
    )
  }

  if (!meta || meta.variants.length === 0) {
    return (
      <img
        src={src}
        alt={alt}
        width={width ?? meta?.w}
        height={height ?? meta?.h}
        className={className}
        draggable={false}
        loading={loading}
        decoding="async"
      />
    )
  }

  const srcSet = (ext: string) =>
    [...meta.variants.map((w) => `${base}-${w}.${ext} ${w}w`), `${src} ${meta.w}w`].join(', ')

  return (
    <picture className="contents">
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet('webp')} sizes={sizes} />
      <img
        src={src}
        alt={alt}
        width={width ?? meta.w}
        height={height ?? meta.h}
        className={className}
        draggable={false}
        loading={loading}
        decoding="async"
      />
    </picture>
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
  sizes,
}: {
  name: PhotoKey
  className?: string
  alt?: string
  fit?: 'contain' | 'cover'
  eager?: boolean
  sizes?: string
}) {
  const p = PHOTOS[name]
  return (
    <SmartImage
      src={p.src}
      alt={alt ?? p.alt}
      sizes={sizes ?? '100vw'}
      eager={eager}
      className={cx('select-none', fit === 'contain' ? 'object-contain' : 'object-cover', className)}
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
