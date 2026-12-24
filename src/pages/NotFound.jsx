import { Compass } from 'lucide-react'
import Container from '../components/common/Container'
import Button from '../components/common/Button'

/**
 * 404 Not Found fallback page.
 */
function NotFound() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-lg text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-dark-green/10 bg-soft-green text-leaf-green">
            <Compass className="h-7 w-7" aria-hidden="true" />
          </div>
          <p className="mt-6 text-xs font-semibold tracking-[0.2em] uppercase text-leaf-green">
            Error 404
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-dark-green sm:text-4xl">
            Page Not Found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/75 sm:text-base">
            The page you are looking for does not exist or may have been moved.
          </p>
          <div className="mt-8">
            <Button to="/" variant="primary">
              Return to Homepage
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default NotFound
