import { useRef, useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import AnnouncementBar from './components/layout/AnnouncementBar'
import Navbar from './components/layout/Navbar'
import CartDrawer from './components/layout/CartDrawer'
import Footer from './components/layout/Footer'
import AppRoutes from './routes/AppRoutes'

/**
 * Root application shell connecting routing, global reduced-motion config,
 * persistent chrome (announcement bar, navbar, footer), and the cart drawer.
 */
function App() {
  const [isCartOpen, setIsCartOpen] = useState(false)
  const cartButtonRef = useRef(null)

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div className="flex min-h-screen flex-col bg-warm-white text-charcoal">
          <AnnouncementBar />
          <Navbar
            onOpenCart={() => setIsCartOpen(true)}
            cartButtonRef={cartButtonRef}
          />

          <main className="flex-1">
            <AppRoutes />
          </main>

          <Footer />

          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            triggerRef={cartButtonRef}
          />
        </div>
      </BrowserRouter>
    </MotionConfig>
  )
}

export default App
