import { Building2 } from 'lucide-react'
import Container from '../components/common/Container'
import Button from '../components/common/Button'

/**
 * Clean temporary About Us page without invented business claims or history.
 */
function About() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-2xl rounded-3xl border border-dark-green/10 bg-pure-white px-6 py-14 text-center shadow-soft sm:px-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-dark-green/10 bg-soft-green text-leaf-green">
            <Building2 className="h-7 w-7" aria-hidden="true" />
          </div>
          <h1 className="mt-6 font-serif text-3xl font-bold text-dark-green sm:text-4xl">
            About MM STORE
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-charcoal/75 sm:text-base">
            Store profile information will be added here by the owner. MM STORE operates as a multi-category retail and online storefront in Sri Lanka.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button to="/shop" variant="primary">
              Go to Shop
            </Button>
            <Button to="/" variant="secondary">
              Back to Home
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default About
