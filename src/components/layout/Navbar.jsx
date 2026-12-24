import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  ChevronDown,
  Heart,
  Info,
  Menu,
  Search,
  ShoppingCart,
  User,
  X,
} from 'lucide-react'
import Container from '../common/Container'
import MobileMenu from './MobileMenu'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Categories', type: 'categories' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
]

/**
 * Sticky site navigation bar with brand mark, desktop links,
 * categories empty-state dropdown, search bar, utility icons,
 * mobile menu, and honest status feedback for unfinished actions.
 */
function Navbar({ onOpenCart, cartButtonRef }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusMessage, setStatusMessage] = useState('')

  const dropdownRef = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()

  // Close dropdown and mobile menu on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsCategoriesOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsCategoriesOpen(false)
        setIsMobileMenuOpen(false)
        setStatusMessage('')
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  // Auto-dismiss temporary informational messages after 5 seconds
  useEffect(() => {
    if (!statusMessage) return
    const timer = window.setTimeout(() => setStatusMessage(''), 5000)
    return () => window.clearTimeout(timer)
  }, [statusMessage])

  const handleSearchSubmit = (event) => {
    event.preventDefault()
    const trimmed = searchQuery.trim()
    if (!trimmed) {
      setStatusMessage('Enter a search term once products are added to the MM STORE catalog.')
      return
    }
    setStatusMessage(
      `Product search for "${trimmed}" is not yet active. Catalog items will be added in a future update.`,
    )
    setIsMobileMenuOpen(false)
  }

  const scrollToCategories = () => {
    setIsCategoriesOpen(false)
    if (location.pathname === '/') {
      const target = document.getElementById('categories')
      target?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/#categories')
    }
  }

  const showFeatureNotice = (message) => {
    setIsCategoriesOpen(false)
    setStatusMessage(message)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-dark-green/10 bg-warm-white/95 backdrop-blur-sm">
      <Container>
        <div className="flex h-16 items-center justify-between gap-3 sm:h-[72px] lg:gap-6">
          {/* Left: Brand Logo & Wordmark */}
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-green"
            onClick={() => {
              setIsMobileMenuOpen(false)
              setIsCategoriesOpen(false)
            }}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-leaf-green font-serif text-lg font-bold text-pure-white shadow-soft sm:h-10 sm:w-10 sm:text-xl">
              M
            </span>
            <span className="font-serif text-lg font-bold tracking-wide text-dark-green sm:text-xl">
              MM STORE
            </span>
          </Link>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex xl:gap-2"
          >
            {NAV_LINKS.map((item) => {
              if (item.type === 'categories') {
                return (
                  <div key={item.label} className="relative" ref={dropdownRef}>
                    <button
                      type="button"
                      onClick={() => setIsCategoriesOpen((prev) => !prev)}
                      aria-expanded={isCategoriesOpen}
                      aria-haspopup="true"
                      className="group relative flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-charcoal/85 transition-colors hover:text-dark-green"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 text-charcoal/60 transition-transform duration-200 ${
                          isCategoriesOpen ? 'rotate-180 text-dark-green' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence>
                      {isCategoriesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.18, ease: 'easeOut' }}
                          role="menu"
                          aria-label="Categories menu"
                          className="absolute left-0 top-full mt-2 w-72 rounded-2xl border border-dark-green/10 bg-pure-white p-4 shadow-lg"
                        >
                          <p className="font-serif text-base font-semibold text-dark-green">
                            Store Categories
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-charcoal/70">
                            No categories are published yet. Reserved category slots are displayed on the homepage.
                          </p>
                          <button
                            type="button"
                            onClick={scrollToCategories}
                            className="mt-3.5 w-full rounded-xl border border-leaf-green/40 bg-soft-green/60 px-3 py-2 text-xs font-medium text-dark-green transition-colors hover:bg-soft-green"
                          >
                            View Reserved Category Slots
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              }

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `group relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive ? 'text-dark-green' : 'text-charcoal/85 hover:text-dark-green'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-1 left-3 right-3 h-0.5 origin-left rounded-full bg-leaf-green transition-transform duration-200 ease-out ${
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              )
            })}
          </nav>

          {/* Right: Search & Utility Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Desktop Search */}
            <form
              onSubmit={handleSearchSubmit}
              className="relative hidden md:block"
              role="search"
            >
              <label htmlFor="desktop-product-search" className="sr-only">
                Search products
              </label>
              <input
                id="desktop-product-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search products..."
                className="w-40 rounded-full border border-dark-green/15 bg-pure-white py-2 pl-4 pr-10 text-xs text-charcoal placeholder:text-charcoal/50 transition-all focus:border-leaf-green focus:outline-none focus:ring-2 focus:ring-leaf-green/20 lg:w-48 xl:w-56 xl:text-sm"
              />
              <button
                type="submit"
                aria-label="Search products"
                className="absolute right-1 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-dark-green transition-colors hover:bg-soft-green"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            {/* Wishlist */}
            <button
              type="button"
              onClick={() =>
                showFeatureNotice(
                  'Wishlist is not yet available. It will be enabled in a future phase.',
                )
              }
              aria-label="Wishlist"
              title="Wishlist (Coming soon)"
              className="hidden h-9 w-9 items-center justify-center rounded-full text-charcoal/80 transition-colors hover:bg-soft-green hover:text-dark-green sm:inline-flex"
            >
              <Heart className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>

            {/* Shopping Cart */}
            <button
              ref={cartButtonRef}
              type="button"
              onClick={onOpenCart}
              aria-label="Open shopping cart"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-charcoal/85 transition-colors hover:bg-soft-green hover:text-dark-green"
            >
              <ShoppingCart className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>

            {/* User Account */}
            <button
              type="button"
              onClick={() =>
                showFeatureNotice(
                  'Customer accounts will be available once backend authentication is added.',
                )
              }
              aria-label="User account"
              title="Account (Coming soon)"
              className="hidden h-9 w-9 items-center justify-center rounded-full text-charcoal/80 transition-colors hover:bg-soft-green hover:text-dark-green sm:inline-flex"
            >
              <User className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-charcoal/85 transition-colors hover:bg-soft-green hover:text-dark-green lg:hidden"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Informational Banner for Unfinished Controls */}
      <AnimatePresence>
        {statusMessage && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            role="status"
            aria-live="polite"
            className="overflow-hidden border-t border-dark-green/10 bg-soft-green"
          >
            <Container className="flex items-center justify-between gap-3 py-2">
              <div className="flex items-center gap-2 text-xs text-dark-green sm:text-[13px]">
                <Info className="h-4 w-4 shrink-0 text-leaf-green" aria-hidden="true" />
                <span>{statusMessage}</span>
              </div>
              <button
                type="button"
                onClick={() => setStatusMessage('')}
                aria-label="Dismiss notification"
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-dark-green/70 hover:bg-dark-green/10 hover:text-dark-green"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Drawer */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        navLinks={NAV_LINKS}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        onCategoriesClick={scrollToCategories}
        onFeatureNotice={showFeatureNotice}
      />
    </header>
  )
}

export default Navbar
