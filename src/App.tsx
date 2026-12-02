import { MotionConfig } from 'motion/react'

import { Footer, Nav } from './components/Layout'
import { Home } from './pages/Home'
import { MenuPage } from './pages/Menu'

const path = window.location.pathname.replace(/\/+$/, '') || '/'
const page = path === '/menu' ? 'menu' : 'home'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav page={page} />
      <main id="contenido">{page === 'menu' ? <MenuPage /> : <Home />}</main>
      <Footer />
    </MotionConfig>
  )
}
