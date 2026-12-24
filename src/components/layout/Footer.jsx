import { Link } from 'react-router-dom'
import Container from '../common/Container'

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
]

/**
 * Clean, neutral footer containing only verified MM STORE facts.
 * Contact details and WhatsApp numbers are intentionally omitted until supplied.
 */
function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-dark-green/10 bg-card-light/60">
      <Container className="py-12 sm:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand summary */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-leaf-green font-serif text-lg font-bold text-pure-white">
                M
              </span>
              <span className="font-serif text-xl font-bold tracking-wide text-dark-green">
                MM STORE
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-charcoal/75">
              Your everyday multi-category shopping destination in Sri Lanka. Prices are displayed in Sri Lankan Rupees (LKR) with islandwide delivery options.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-base font-semibold text-dark-green">
              Quick Links
            </h3>
            <ul className="mt-3.5 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-charcoal/75 transition-colors hover:text-dark-green"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ordering & Payments */}
          <div className="md:col-span-4">
            <h3 className="font-serif text-base font-semibold text-dark-green">
              Ordering &amp; Payments
            </h3>
            <ul className="mt-3.5 space-y-2 text-sm text-charcoal/75">
              <li>Bank Transfer</li>
              <li>Cash at Shop</li>
              <li>WhatsApp Ordering (Details coming soon)</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-dark-green/10 pt-6 text-xs text-charcoal/65 sm:flex-row">
          <p>&copy; {currentYear} MM STORE. All rights reserved.</p>
          <p>Sri Lanka &middot; LKR</p>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
