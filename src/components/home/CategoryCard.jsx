import { motion } from 'motion/react'
import { Layers, LayoutGrid, Package, Tag } from 'lucide-react'
import { Link } from 'react-router-dom'

const ICON_MAP = {
  'layout-grid': LayoutGrid,
  package: Package,
  layers: Layers,
  tag: Tag,
}

/**
 * Reusable category card designed to accept either Phase 01 placeholder
 * slots or dynamic category objects returned from a future REST API.
 */
function CategoryCard({ category, index = 0 }) {
  const IconComponent = ICON_MAP[category.iconKey] ?? LayoutGrid
  const title = category.title ?? category.name ?? 'Category'
  const description =
    category.description ?? 'Reserved collection space for your catalog.'
  const targetUrl = category.slug ? `/shop?category=${encodeURIComponent(category.slug)}` : '/shop'

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.07, 0.28),
        ease: 'easeOut',
      }}
      className="h-full"
    >
      <Link
        to={targetUrl}
        className="group flex h-full flex-col rounded-2xl border border-dark-green/10 bg-card-light p-5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-leaf-green/35 hover:bg-pure-white hover:shadow-[var(--shadow-card-hover)] sm:p-6"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-dark-green/10 bg-pure-white text-leaf-green shadow-soft transition-colors duration-200 group-hover:bg-soft-green group-hover:text-dark-green sm:h-12 sm:w-12">
          <IconComponent className="h-5 w-5" aria-hidden="true" />
        </div>

        <h3 className="mt-4 font-serif text-base font-semibold text-dark-green sm:text-lg">
          {title}
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-charcoal/70 sm:text-sm">
          {description}
        </p>
      </Link>
    </motion.div>
  )
}

export default CategoryCard
