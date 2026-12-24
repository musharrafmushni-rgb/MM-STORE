import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Container from '../common/Container'
import CategoryCard from './CategoryCard'
import { PLACEHOLDER_CATEGORY_SLOTS } from '../../services/categorySlots'

/**
 * Shop by Category section rendering cards via array mapping.
 * Accepts an optional `categories` prop for future API integration.
 */
function Categories({ categories = PLACEHOLDER_CATEGORY_SLOTS }) {
  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="scroll-mt-20 border-t border-dark-green/10 bg-pure-white/60 py-14 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="categories-heading"
              className="font-serif text-3xl font-bold tracking-tight text-dark-green sm:text-4xl"
            >
              Shop by Category
            </h2>
            <p className="mt-2 max-w-xl text-sm text-charcoal/75 sm:text-base">
              Organized category slots ready for your catalog structure.
            </p>
          </div>

          <Link
            to="/shop"
            className="group inline-flex shrink-0 items-center gap-1.5 self-start text-sm font-semibold text-leaf-green transition-colors hover:text-dark-green sm:self-auto"
          >
            <span>View All Categories</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* 1 col on very small (<360px), 2 cols mobile/tablet, 4 cols desktop */}
        <div className="mt-8 grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 sm:mt-10 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {categories.map((category, index) => (
            <CategoryCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Categories
