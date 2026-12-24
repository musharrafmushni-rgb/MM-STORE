import Container from '../common/Container'

const DEFAULT_MESSAGE = 'Welcome to MM STORE — Your everyday shopping destination.'

/**
 * Thin top announcement bar with configurable brand label and message.
 */
function AnnouncementBar({ brandLabel = 'MM STORE', message = DEFAULT_MESSAGE }) {
  return (
    <div className="bg-dark-green text-pure-white">
      <Container className="flex min-h-9 items-center justify-center py-1.5 sm:justify-between">
        <span className="hidden text-[11px] font-semibold tracking-[0.18em] uppercase text-soft-green sm:inline-block">
          {brandLabel}
        </span>
        <p className="text-center text-xs font-medium leading-snug tracking-wide text-pure-white/95 sm:flex-1 sm:px-4">
          {message}
        </p>
        {/* Spacer balances the left brand label so the message stays visually centered on desktop */}
        <span
          aria-hidden="true"
          className="hidden text-[11px] font-semibold tracking-[0.18em] uppercase sm:invisible sm:inline-block"
        >
          {brandLabel}
        </span>
      </Container>
    </div>
  )
}

export default AnnouncementBar
