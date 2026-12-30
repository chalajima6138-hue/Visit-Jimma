import { Link } from 'react-router-dom'

/**
 * Original Visit Jimma emblem + serif wordmark.
 * Combines a highland hill/horizon silhouette with a coffee leaf crest.
 */
function Logo({ variant = 'dark', showTagline = false, className = '' }) {
  const isLight = variant === 'light'

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-3 group select-none ${className}`}
      aria-label="Visit Jimma Home"
    >
      <span
        className={`relative flex items-center justify-center w-10 h-10 rounded-md transition-transform duration-300 group-hover:scale-[1.03] ${
          isLight
            ? 'bg-white/10 border border-white/25'
            : 'bg-forest border border-forest'
        }`}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          className="w-7 h-7"
          aria-hidden="true"
        >
          {/* Highland ridges */}
          <path
            d="M6 27C12 21 17 19.5 20 22C23 19.5 28 21 34 27"
            stroke="#C5A46D"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M5 31C13 26.5 27 26.5 35 31"
            stroke={isLight ? '#F7F5EF' : '#FFFFFF'}
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.85"
          />
          {/* Coffee leaf / bean motif */}
          <path
            d="M20 7.5C15.8 11.2 14.5 16 16.5 20C18.7 19.3 21.3 19.3 23.5 20C25.5 16 24.2 11.2 20 7.5Z"
            fill="#C5A46D"
          />
          <path
            d="M20 9.8C19 13.2 19 16.6 20 19.6"
            stroke="#173D2B"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-lg sm:text-xl font-semibold tracking-wide transition-colors duration-300 ${
            isLight ? 'text-white' : 'text-forest'
          }`}
        >
          Visit <span className="text-gold">Jimma</span>
        </span>
        {showTagline && (
          <span
            className={`text-[10px] uppercase tracking-[0.22em] mt-1 font-medium ${
              isLight ? 'text-cream/75' : 'text-muted'
            }`}
          >
            Southwestern Ethiopia
          </span>
        )}
      </span>
    </Link>
  )
}

export default Logo
