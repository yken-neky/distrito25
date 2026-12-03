import { MotionConfig } from 'motion/react'

import { CartWidget } from './components/Cart'
import { Footer, Nav } from './components/Layout'
import { CartProvider } from './lib/cart'
import { Home } from './pages/Home'
import { MenuPage } from './pages/Menu'

const path = window.location.pathname.replace(/\/+$/, '') || '/'
const page = path === '/menu' ? 'menu' : 'home'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <Nav page={page} />
        <main id="contenido">{page === 'menu' ? <MenuPage /> : <Home />}</main>
        <Footer />
        <CartWidget />
      </CartProvider>
    </MotionConfig>
  )
}
