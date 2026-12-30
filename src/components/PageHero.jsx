import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

/**
 * Editorial sub-page hero header maintaining Phase 2 design consistency.
 */
function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt = '',
  breadcrumbs = [],
  actions,
}) {
  return (
    <section className="relative bg-forest text-white overflow-hidden border-b border-gold/20">
      {image ? (
        <>
          <img
            src={image}
            alt={imageAlt}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-forest/95 via-forest/82 to-forest/65"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(197,164,109,0.2),_transparent_50%),linear-gradient(135deg,_#173D2B_0%,_#244E36_60%,_#122e20_100%)]"
        />
      )}

      <div className="relative container-editorial py-16 sm:py-20 lg:py-24">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-cream/75">
              <li>
                <Link to="/" className="hover:text-gold transition-colors">
                  Home
                </Link>
              </li>
              {breadcrumbs.map((crumb, idx) => (
                <li key={crumb.label} className="inline-flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-gold/70" aria-hidden="true" />
                  {crumb.to && idx < breadcrumbs.length - 1 ? (
                    <Link to={crumb.to} className="hover:text-gold transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-gold font-medium">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="max-w-3xl">
          {eyebrow && (
            <p className="text-eyebrow text-gold mb-3">{eyebrow}</p>
          )}
          <h1 className="heading-display text-3xl sm:text-5xl text-white mb-4">
            {title}
          </h1>
          {description && (
            <p className="body-lead text-cream/85 max-w-2xl">{description}</p>
          )}
          {actions && (
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {actions}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default PageHero
