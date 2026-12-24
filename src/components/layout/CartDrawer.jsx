import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ShoppingBag, X } from 'lucide-react'
import Button from '../common/Button'

/**
 * Slide-over shopping cart drawer.
 * Handles body scroll lock, Escape key dismissal, outside overlay clicks,
 * initial focus placement, and focus restoration to the triggering button.
 */
function CartDrawer({ isOpen, onClose, triggerRef }) {
  const closeButtonRef = useRef(null)
  const drawerRef = useRef(null)
  const wasOpenRef = useRef(false)

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true
      const previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'

      // Move focus to the close button once the drawer mounts
      const focusTimer = window.setTimeout(() => {
        closeButtonRef.current?.focus()
      }, 50)

      const handleKeyDown = (event) => {
        if (event.key === 'Escape') {
          onClose()
          return
        }

        // Basic focus trap keeping Tab navigation inside the open drawer
        if (event.key === 'Tab' && drawerRef.current) {
          const focusable = drawerRef.current.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
          )
          if (focusable.length === 0) return

          const first = focusable[0]
          const last = focusable[focusable.length - 1]

          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault()
            last.focus()
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault()
            first.focus()
          }
        }
      }

      document.addEventListener('keydown', handleKeyDown)

      return () => {
        window.clearTimeout(focusTimer)
        document.body.style.overflow = previousOverflow
        document.removeEventListener('keydown', handleKeyDown)
      }
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false
      triggerRef?.current?.focus()
    }
  }, [isOpen, onClose, triggerRef])

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
        >
          {/* Semi-transparent overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed inset-0 bg-charcoal/40 backdrop-blur-[1px]"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Sliding panel */}
          <motion.aside
            ref={drawerRef}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-warm-white shadow-2xl border-l border-dark-green/10"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-dark-green/10 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-dark-green" aria-hidden="true" />
                <h2
                  id="cart-drawer-title"
                  className="font-serif text-xl font-semibold text-dark-green"
                >
                  Shopping Cart
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close shopping cart"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-charcoal/70 transition-colors hover:bg-soft-green hover:text-dark-green"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Empty cart state */}
            <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-soft-green text-leaf-green border border-dark-green/10">
                <ShoppingBag className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-dark-green">
                Your shopping cart is empty.
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-charcoal/70">
                Items you add to your cart will appear here once the product catalog is published.
              </p>
              <Button
                to="/shop"
                variant="primary"
                size="md"
                onClick={onClose}
                className="mt-7"
              >
                Continue Shopping
              </Button>
            </div>

            {/* Footer note */}
            <div className="border-t border-dark-green/10 bg-card-light/70 px-6 py-4">
              <p className="text-center text-xs text-charcoal/65">
                Currency: LKR · Bank Transfer, Cash at Shop &amp; WhatsApp Ordering supported at launch.
              </p>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}

export default CartDrawer
