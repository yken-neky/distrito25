import { Check, Minus, Plus } from 'lucide-react'

import { useCart, type CartInput } from '../lib/cart'
import { cx } from '../lib/hooks'

// Control de cantidad de una tarjeta: «Agregar» la primera vez y, en cuanto el
// plato está en el pedido, un stepper − n + sin salir de la tarjeta.
export function AddControl({
  item,
  className,
  size = 'md',
}: {
  item: CartInput
  className?: string
  size?: 'sm' | 'md'
}) {
  const { add, inc, dec, qtyOf, lastAdded } = useCart()
  const qty = qtyOf(item.slug)
  const justAdded = lastAdded === item.slug
  const height = size === 'sm' ? 'h-9' : 'h-10'
  const step = size === 'sm' ? 'size-8' : 'size-9'

  if (qty === 0 || justAdded) {
    return (
      <button
        type="button"
        onClick={() => add(item)}
        aria-label={`Agregar ${item.name} al pedido`}
        className={cx(
          'round inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium text-white shadow-[0_8px_18px_-10px_rgb(0_0_0/0.9)] transition-[background-color,transform] duration-[var(--duration-fast)] active:scale-95',
          height,
          justAdded ? 'bg-leaf' : 'bg-forest hover:bg-leaf',
          className,
        )}
      >
        {justAdded ? <Check className="size-4" aria-hidden /> : <Plus className="size-4" aria-hidden />}
        {justAdded ? 'Agregado' : 'Agregar'}
      </button>
    )
  }

  return (
    <div
      role="group"
      aria-label={`Cantidad de ${item.name}`}
      className={cx(
        'round inline-flex shrink-0 items-center gap-0.5 rounded-full bg-forest p-0.5 text-white shadow-[0_8px_18px_-10px_rgb(0_0_0/0.9)]',
        className,
      )}
    >
      <button
        type="button"
        onClick={() => dec(item.slug)}
        disabled={qty <= 1}
        aria-label={`Quitar una unidad de ${item.name}`}
        className={cx('round grid place-items-center rounded-full transition-colors active:bg-white/25 disabled:opacity-40', step)}
      >
        <Minus className="size-4" aria-hidden />
      </button>
      <span aria-live="polite" className="min-w-5 text-center text-[13px] font-semibold tabular-nums">
        {qty}
      </span>
      <button
        type="button"
        onClick={() => inc(item.slug)}
        aria-label={`Agregar una unidad de ${item.name}`}
        className={cx('round grid place-items-center rounded-full transition-colors active:bg-white/25', step)}
      >
        <Plus className="size-4" aria-hidden />
      </button>
    </div>
  )
}
