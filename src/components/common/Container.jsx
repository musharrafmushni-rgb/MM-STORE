/**
 * Shared responsive horizontal container keeping navbar, hero,
 * category grid, and footer aligned on a consistent grid.
 */
function Container({ children, className = '' }) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  )
}

export default Container
