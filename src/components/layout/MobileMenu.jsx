import { AnimatePresence, motion } from 'motion/react'
import { NavLink } from 'react-router-dom'
import { Search, Heart, User, FolderOpen, X } from 'lucide-react'

/**
 * Responsive mobile navigation drawer with search input, links,
 * category empty state, and quick access actions.
 */
function MobileMenu({
  isOpen,
  onClose,
  navLinks,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onCategoriesClick,
  onFeatureNotice,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="overflow-hidden border-t border-dark-green/10 bg-warm-white lg:hidden"
        >
          <div className="mx-auto max-w-7xl space-y-5 px-4 py-5 sm:px-6">
            {/* Mobile search */}
            <form onSubmit={onSearchSubmit} className="relative" role="search">
              <label htmlFor="mobile-product-search" className="sr-only">
                Search products
              </label>
              <input
                id="mobile-product-search"
                type="search"
                value={searchQuery}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Search products..."
                className="w-full rounded-full border border-dark-green/15 bg-pure-white py-2.5 pl-4 pr-11 text-sm text-charcoal placeholder:text-charcoal/50 focus:border-leaf-green focus:outline-none focus:ring-2 focus:ring-leaf-green/20"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-dark-green transition-colors hover:bg-soft-green"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            {/* Primary links */}
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navLinks.map((item) => {
                if (item.type === 'categories') {
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        onCategoriesClick()
                        onClose()
                      }}
                      className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-charcoal transition-colors hover:bg-soft-green/70 hover:text-dark-green"
                    >
                      <span>{item.label}</span>
                      <FolderOpen className="h-4 w-4 text-leaf-green" aria-hidden="true" />
                    </button>
                  )
                }

                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-soft-green text-dark-green'
                          : 'text-charcoal hover:bg-soft-green/60 hover:text-dark-green'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              })}
            </nav>

            {/* Empty category state note */}
            <div className="rounded-xl border border-dark-green/10 bg-card-light/80 px-4 py-3">
              <p className="text-xs font-medium text-dark-green">Categories</p>
              <p className="mt-1 text-xs text-charcoal/70">
                No categories have been added yet. Reserved slots are visible on the homepage.
              </p>
            </div>

            {/* Secondary actions */}
            <div className="flex items-center gap-2 border-t border-dark-green/10 pt-4">
              <button
                type="button"
                onClick={() => {
                  onFeatureNotice('Wishlist is not yet available. It will be enabled once product accounts are connected.')
                  onClose()
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-dark-green/15 bg-pure-white px-3 py-2.5 text-sm font-medium text-charcoal transition-colors hover:bg-soft-green/70 hover:text-dark-green"
              >
                <Heart className="h-4 w-4" aria-hidden="true" />
                <span>Wishlist</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onFeatureNotice('Customer accounts will be available in a future phase once authentication is enabled.')
                  onClose()
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-dark-green/15 bg-pure-white px-3 py-2.5 text-sm font-medium text-charcoal transition-colors hover:bg-soft-green/70 hover:text-dark-green"
              >
                <User className="h-4 w-4" aria-hidden="true" />
                <span>Account</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close mobile menu"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-dark-green/15 bg-pure-white text-charcoal/70 hover:bg-soft-green/70 hover:text-dark-green"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default MobileMenu
