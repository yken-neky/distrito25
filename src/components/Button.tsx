import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

import { cx } from '../lib/hooks'

export type ButtonVariant = 'sun' | 'leaf' | 'white' | 'outline' | 'outline-light' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'round relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-[background-color,color,border-color,box-shadow,transform] duration-[var(--duration-fast)] ease-[var(--ease-out)] prs:translate-y-px prs:scale-[0.98] disabled:pointer-events-none disabled:opacity-45'

const variants: Record<ButtonVariant, string> = {
  sun: 'bg-sun text-ink hov:bg-sun-2 hov:shadow-[0_10px_24px_-10px_rgb(240_178_60/0.9)] prs:bg-[#e0a32c]',
  leaf: 'bg-leaf text-white hov:bg-leaf-2 prs:bg-forest-2',
  white: 'bg-white text-ink shadow-[0_6px_18px_-8px_rgb(0_0_0/0.35)] hov:bg-card prs:bg-card-2',
  outline: 'border-[1.5px] border-leaf text-leaf hov:bg-leaf hov:text-white prs:bg-forest-2 prs:text-white',
  'outline-light': 'on-dark border-[1.5px] border-white/85 text-white hov:bg-white hov:text-forest prs:bg-white/85 prs:text-forest',
  ghost: 'text-ink hov:bg-card prs:bg-card-2',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-10 px-4 text-[14px]',
  md: 'h-12 px-6 text-[15px]',
  lg: 'h-14 px-8 text-[17px]',
}

export function buttonClass(variant: ButtonVariant = 'sun', size: ButtonSize = 'md', className?: string) {
  return cx(base, variants[variant], sizes[size], className)
}

type Common = { variant?: ButtonVariant; size?: ButtonSize; icon?: ReactNode; iconRight?: ReactNode }

export function Button({
  variant = 'sun',
  size = 'md',
  icon,
  iconRight,
  className,
  children,
  type = 'button',
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={buttonClass(variant, size, className)} {...rest}>
      {icon}
      <span>{children}</span>
      {iconRight}
    </button>
  )
}

export function ButtonLink({ variant = 'sun', size = 'md', icon, iconRight, className, children, ...rest }: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={buttonClass(variant, size, className)} {...rest}>
      {icon}
      <span>{children}</span>
      {iconRight}
    </a>
  )
}
