import { Clock, Mail, MapPin } from 'lucide-react'
import { useEffect } from 'react'

import { ButtonLink } from '../components/Button'
import { SITE } from '../data'

// Pantalla única que sustituye al sitio entero mientras VITE_SITE_MODE no sea
// `open`. Mantiene la paleta y el logotipo, y deja a mano la dirección y el
// horario para que el dominio no parezca abandonado.

export function ClosedPage() {
  useEffect(() => {
    document.title = 'Distrito 25 · Sitio cerrado por ahora'
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]')
    if (!robots) {
      robots = document.createElement('meta')
      robots.name = 'robots'
      document.head.appendChild(robots)
    }
    robots.content = 'noindex, nofollow'
  }, [])

  return (
    <div className="on-dark doodles min-h-dvh bg-forest text-white">
      <div className="container-page flex min-h-dvh flex-col items-center justify-center gap-8 py-12 text-center sm:gap-9">
        <img src="/images/distrito/logo.svg" alt="Distrito 25" width={88} height={88} className="size-20 sm:size-24" />

        <div className="max-w-[520px]">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-1.5 text-[11.5px] font-medium tracking-[0.16em] uppercase">
            <MapPin className="size-3.5 text-sun" aria-hidden />
            Vedado · La Habana
          </p>
          <h1 className="font-display mt-5 text-[clamp(2.05rem,1.35rem+3.2vw,3.25rem)] leading-[1.06] font-semibold tracking-[-0.03em]">
            <span className="text-sun">El sitio</span> está cerrado por ahora
          </h1>
          <p className="mx-auto mt-4 max-w-[430px] text-[15px] leading-[1.7] text-on-forest-muted sm:text-[15.5px]">
            Estamos dando los últimos toques a la nueva web de Distrito 25. Mientras tanto, seguimos sirviendo tacos en la Calle 25.
          </p>
        </div>

        <ul className="flex flex-col items-center gap-1.5 text-[14px] text-on-forest-muted">
          <li className="inline-flex items-center gap-2">
            <MapPin className="size-4 shrink-0 text-sun" aria-hidden />
            {SITE.addressShort}
          </li>
          <li className="inline-flex items-center gap-2">
            <Clock className="size-4 shrink-0 text-sun" aria-hidden />
            {SITE.hoursShort}
          </li>
        </ul>

        <div className="flex w-full max-w-[430px] flex-col gap-3 sm:flex-row sm:justify-center">
          <ButtonLink href={SITE.mapsUrl} target="_blank" rel="noreferrer" size="lg" className="w-full sm:w-auto" icon={<MapPin className="size-4" aria-hidden />}>
            Cómo llegar
          </ButtonLink>
          <ButtonLink
            href={`mailto:${SITE.email}`}
            variant="outline-light"
            size="lg"
            className="w-full sm:w-auto"
            icon={<Mail className="size-4" aria-hidden />}
          >
            Escribir
          </ButtonLink>
        </div>

        <p className="text-[12px] text-white/45">© {new Date().getFullYear()} Distrito 25</p>
      </div>
    </div>
  )
}
