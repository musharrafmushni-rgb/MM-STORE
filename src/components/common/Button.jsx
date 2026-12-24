import { Link } from 'react-router-dom'

const VARIANT_CLASSES = {
  primary:
    'bg-leaf-green text-pure-white border border-leaf-green hover:bg-dark-green hover:border-dark-green shadow-soft',
  secondary:
    'bg-transparent text-dark-green border border-leaf-green hover:bg-soft-green/70',
  ghost:
    'bg-transparent text-charcoal border border-transparent hover:bg-soft-green/60 hover:text-dark-green',
}

const SIZE_CLASSES = {
  sm: 'px-4 py-2 text-sm rounded-lg',
  md: 'px-6 py-3 text-sm sm:text-[15px] rounded-xl',
  lg: 'px-7 py-3.5 text-[15px] rounded-xl',
}

/**
 * Reusable Button supporting native buttons, anchor links, and React Router Links.
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  type = 'button',
  className = '',
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-green disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.99]'

  const combinedClasses = `${baseClasses} ${VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary} ${SIZE_CLASSES[size] ?? SIZE_CLASSES.md} ${className}`

  if (to) {
    return (
      <Link to={to} className={combinedClasses} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={combinedClasses} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={combinedClasses} {...props}>
      {children}
    </button>
  )
}

export default Button
