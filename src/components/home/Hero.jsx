import { motion } from 'motion/react'
import { ArrowRight, ImageIcon } from 'lucide-react'
import Container from '../common/Container'
import Button from '../common/Button'

/**
 * Homepage Hero section matching the MM STORE brand design:
 * 55/45 split on desktop, stacked content-first on mobile,
 * subtle decorative circles, and reserved visual container.
 */
function Hero() {
  const handleExploreCategories = () => {
    const section = document.getElementById('categories')
    section?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-warm-white py-12 sm:py-16 lg:py-20 xl:py-24"
    >
      {/* Subtle decorative background circles (pointer-events-none prevents interaction issues) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-soft-green/70 blur-[2px] sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 h-64 w-64 rounded-full bg-soft-green/50 sm:h-80 sm:w-80"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left column (~55% / 7 of 12 cols on desktop) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              <span className="inline-flex items-center rounded-full border border-leaf-green/25 bg-soft-green px-3.5 py-1.5 text-xs font-medium tracking-wide text-dark-green">
                Multi-Category Storefront
              </span>
            </motion.div>

            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
              className="mt-5 font-serif text-4xl font-bold leading-[1.12] tracking-tight text-dark-green sm:text-5xl lg:text-[54px] xl:text-[58px]"
            >
              Everything You Need.
              <br />
              One Store.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: 'easeOut' }}
              className="mt-5 max-w-xl text-base leading-relaxed text-charcoal/80 sm:text-lg"
            >
              Discover a better way to shop with MM STORE. Your everyday shopping destination.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: 'easeOut' }}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <Button to="/shop" variant="primary" size="lg" className="group w-full sm:w-auto">
                <span>Shop Now</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="lg"
                onClick={handleExploreCategories}
                className="w-full sm:w-auto"
              >
                Explore Categories
              </Button>
            </motion.div>
          </div>

          {/* Right column (~45% / 5 of 12 cols on desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center rounded-3xl border border-dark-green/10 bg-soft-green p-8 text-center shadow-soft lg:aspect-[4/4.2]">
              {/* Inner subtle frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-2xl border border-dashed border-leaf-green/30"
              />

              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-dark-green/10 bg-pure-white text-leaf-green shadow-soft sm:h-[72px] sm:w-[72px]">
                <ImageIcon className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true" />
              </div>

              <h2 className="relative mt-5 font-serif text-xl font-semibold text-dark-green sm:text-2xl">
                Hero Visual Container
              </h2>
              <p className="relative mt-2 max-w-xs text-sm leading-relaxed text-charcoal/70">
                Reserved showcase area for store-owner imagery.
              </p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

export default Hero
