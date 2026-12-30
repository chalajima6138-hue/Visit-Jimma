import { Link } from 'react-router-dom'

/** Visit Jimma emblem (highland ridges and a coffee leaf) with wordmark. */
function Logo({ className = '' }) {
  return (
    <Link
      to="/"
      viewTransition
      aria-label="Visit Jimma, home"
      className={`inline-flex items-center gap-2 ${className}`}
    >
      <svg viewBox="4 6 32 27" fill="none" className="h-8 w-auto" aria-hidden="true">
        <path d="M6 27C12 21 17 19.5 20 22C23 19.5 28 21 34 27" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M5 31C13 26.5 27 26.5 35 31" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M20 7.5C15.8 11.2 14.5 16 16.5 20C18.7 19.3 21.3 19.3 23.5 20C25.5 16 24.2 11.2 20 7.5Z" fill="currentColor" />
      </svg>
      <span className="font-display text-[1.625rem] leading-none tracking-tight">Visit Jimma</span>
    </Link>
  )
}

export default Logo
