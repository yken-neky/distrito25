import { MotionConfig } from 'motion/react'
import { lazy, Suspense } from 'react'

import { CartWidget } from './components/Cart'
import { Footer, Nav } from './components/Layout'
import { CartProvider } from './lib/cart'
import { MenuProvider } from './lib/menu-data'
import { siteIsOpen } from './lib/site-mode'
import { ClosedPage } from './pages/Closed'
import { Home } from './pages/Home'
import { MenuPage } from './pages/Menu'

// El panel pesa lo suyo y no lo abre un cliente: se carga solo en /admin.
const AdminPage = lazy(() => import('./pages/Admin').then((m) => ({ default: m.AdminPage })))

const path = window.location.pathname.replace(/\/+$/, '') || '/'
const page = path === '/menu' ? 'menu' : path === '/admin' ? 'admin' : 'home'

export function App() {
  // Con el sitio cerrado no se monta ni el router ni la carta: no hay forma de
  // llegar a otra página, y la API responde 503 de todas formas.
  if (!siteIsOpen) return <ClosedPage />

  return (
    <MotionConfig reducedMotion="user">
      <MenuProvider>
        {page === 'admin' ? (
          <Suspense fallback={<p className="container-page py-16 text-center text-[15px] text-muted">Cargando el panel…</p>}>
            <AdminPage />
          </Suspense>
        ) : (
          <CartProvider>
            <Nav page={page} />
            <main id="contenido">{page === 'menu' ? <MenuPage /> : <Home />}</main>
            <Footer />
            <CartWidget />
          </CartProvider>
        )}
      </MenuProvider>
    </MotionConfig>
  )
}
