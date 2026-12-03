import { CheckCircle2, CreditCard, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { MAX_QTY, useCart } from '../lib/cart'
import { money } from '../menu'
import { Button } from './Button'

// ---------------------------------------------------------------------------
// Aviso flotante (toast)

function Toast({ text, title }: { text: string; title: string }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] z-[60] flex justify-center px-4">
      <motion.div
        role="status"
        aria-live="polite"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="flex w-full max-w-[420px] items-start gap-3 rounded-[var(--radius-md)] bg-forest px-5 py-4 text-white shadow-[var(--shadow-float)]"
      >
        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-sun" aria-hidden />
        <div>
          <p className="text-[15px] font-semibold">{title}</p>
          <p className="mt-0.5 text-[14px] leading-snug text-on-forest-muted">{text}</p>
        </div>
      </motion.div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Carrito: botón flotante, panel y toast de pago

export function CartWidget() {
  const { items, count, total, open, openCart, closeCart, inc, dec, remove, clear } = useCart()
  const [toast, setToast] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, closeCart])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(false), 3800)
    return () => window.clearTimeout(timer)
  }, [toast])

  return (
    <>
      <AnimatePresence>
        {count > 0 && !open && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={openCart}
            aria-label={`Ver el pedido: ${count} ${count === 1 ? 'producto' : 'productos'}, total ${money(total)}`}
            className="round fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex h-14 items-center justify-between gap-3 rounded-full bg-forest pr-5 pl-4 text-white shadow-[var(--shadow-float)] transition-colors hover:bg-forest-2 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:justify-start"
          >
            <span className="relative inline-flex">
              <ShoppingBag className="size-5" aria-hidden />
              <span className="absolute -top-2 -right-2 grid size-5 place-items-center rounded-full bg-sun text-[11px] font-bold text-ink tabular-nums">
                {count}
              </span>
            </span>
            <span className="text-[15px] font-medium">Ver pedido</span>
            <span className="text-[15px] font-semibold tabular-nums">{money(total)}</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50">
            <motion.button
              type="button"
              aria-label="Cerrar el pedido"
              onClick={closeCart}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-scrim/65"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-labelledby="carrito-titulo"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 right-0 flex w-full max-w-[430px] flex-col bg-paper shadow-[var(--shadow-drawer)]"
            >
              <header className="flex items-start justify-between gap-4 border-b px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-4 sm:py-5">
                <div>
                  <h2 id="carrito-titulo" className="font-display text-[24px] font-semibold">
                    Tu pedido
                  </h2>
                  <p className="mt-1 text-[13px] text-muted">
                    {count === 0 ? 'Todavía no has agregado nada' : `${count} ${count === 1 ? 'producto' : 'productos'} en el carrito`}
                  </p>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={closeCart}
                  aria-label="Cerrar el pedido"
                  className="round flex size-10 shrink-0 items-center justify-center rounded-full bg-card text-ink transition-colors hover:bg-card-2"
                >
                  <X className="size-5" aria-hidden />
                </button>
              </header>

              {items.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                  <img src="/images/distrito/logo.svg" alt="" className="size-24 opacity-30" />
                  <p className="font-display mt-5 text-[21px] font-semibold">Tu carrito está vacío</p>
                  <p className="mt-2 max-w-[280px] text-[15px] leading-relaxed text-muted">
                    Toca «Agregar» en cualquier plato de la carta y aparecerá aquí.
                  </p>
                  <Button variant="outline" className="mt-6" onClick={closeCart}>
                    Seguir viendo la carta
                  </Button>
                </div>
              ) : (
                <>
                  <ul className="flex-1 overflow-y-auto overscroll-contain px-5">
                    {items.map((line) => (
                      <li key={line.slug} className="flex gap-3 border-b py-4 last:border-b-0">
                        {line.photo ? (
                          <img
                            src={line.photo}
                            alt=""
                            loading="lazy"
                            className="size-16 shrink-0 rounded-[var(--radius-xs)] bg-card-2 object-cover"
                          />
                        ) : (
                          <span className="grid size-16 shrink-0 place-items-center rounded-[var(--radius-xs)] bg-card-2">
                            <img src="/images/distrito/logo.svg" alt="" className="size-9 opacity-40" />
                          </span>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-[14px] leading-snug font-semibold">{line.name}</p>
                            <button
                              type="button"
                              onClick={() => remove(line.slug)}
                              aria-label={`Quitar ${line.name} del pedido`}
                              className="round -mt-1 flex size-10 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-card hover:text-tomato-ink sm:size-8"
                            >
                              <Trash2 className="size-4" aria-hidden />
                            </button>
                          </div>
                          <p className="mt-0.5 line-clamp-1 text-[12px] text-muted">
                            {line.unit ? `${line.unit} · ` : ''}
                            {money(line.price)} c/u
                          </p>
                          <div className="mt-2 flex items-center justify-between gap-2">
                            <div className="inline-flex items-center rounded-full border bg-white">
                              <button
                                type="button"
                                onClick={() => dec(line.slug)}
                                disabled={line.qty <= 1}
                                aria-label={`Quitar una unidad de ${line.name}`}
                                className="round flex size-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-card disabled:opacity-35 sm:size-8"
                              >
                                <Minus className="size-3.5" aria-hidden />
                              </button>
                              <span className="min-w-7 text-center text-[14px] font-semibold tabular-nums">{line.qty}</span>
                              <button
                                type="button"
                                onClick={() => inc(line.slug)}
                                disabled={line.qty >= MAX_QTY}
                                aria-label={`Agregar una unidad de ${line.name}`}
                                className="round flex size-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-card disabled:opacity-35 sm:size-8"
                              >
                                <Plus className="size-3.5" aria-hidden />
                              </button>
                            </div>
                            <span className="text-[14px] font-semibold tabular-nums">{money(line.price * line.qty)}</span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <footer className="border-t bg-card/60 px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:py-5">
                    <div className="flex items-baseline justify-between">
                      <span className="text-[15px] text-muted">Total</span>
                      <span className="font-display text-[26px] font-semibold tabular-nums">{money(total)}</span>
                    </div>
                    <Button
                      size="lg"
                      className="mt-4 w-full"
                      onClick={() => setToast(true)}
                      icon={<CreditCard className="size-4" aria-hidden />}
                    >
                      Pagar
                    </Button>
                    <div className="mt-3 flex items-center justify-between text-[12px] text-muted">
                      <span>Precios en pesos cubanos (CUP).</span>
                      <button type="button" onClick={clear} className="-my-2 py-2 font-medium underline underline-offset-2 hover:text-tomato-ink">
                        Vaciar carrito
                      </button>
                    </div>
                  </footer>
                </>
              )}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <Toast
            title="Próximamente"
            text="El pago en línea todavía no está disponible. En cuanto lo esté, podrás pagar tu pedido desde aquí."
          />
        )}
      </AnimatePresence>
    </>
  )
}
