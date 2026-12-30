import { Link } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'
import DestinationVisual from './DestinationVisual'

/**
 * Reusable card for displaying a Jimma City or Jimma Zone destination.
 */
function DestinationCard({ destination, featured = false, showScopeBadge = false }) {
  const areaLabel = destination.cityOrWoreda || destination.location

  return (
    <article className="card-editorial group overflow-hidden flex flex-col h-full">
      <Link
        to={`/destinations/${destination.slug}`}
        className={`relative block overflow-hidden bg-surface ${
          featured ? 'aspect-[16/10]' : 'aspect-[4/3]'
        }`}
      >
        <DestinationVisual
          image={destination.image}
          alt={destination.alt}
          category={destination.category}
          locationLabel={areaLabel}
          imgClassName="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {destination.image && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-70 group-hover:opacity-85 transition-opacity"
          />
        )}
        <span className="absolute top-4 left-4 px-3 py-1 rounded-sm bg-white/95 text-forest text-[11px] font-semibold uppercase tracking-[0.14em] shadow-xs">
          {destination.category}
        </span>
        {showScopeBadge && destination.scope && (
          <span className="absolute top-4 right-4 px-2.5 py-1 rounded-sm bg-forest/90 text-gold text-[10px] font-semibold uppercase tracking-[0.14em]">
            {destination.scope}
          </span>
        )}
      </Link>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-1.5 text-xs font-medium text-coffee mb-2">
          <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{destination.location}</span>
        </div>

        <h3 className="heading-sub text-ink group-hover:text-forest transition-colors mb-2.5">
          <Link to={`/destinations/${destination.slug}`}>{destination.name}</Link>
        </h3>

        <p className="text-sm text-muted leading-relaxed flex-1 mb-5">
          {destination.shortDescription}
        </p>

        <div className="pt-4 border-t border-border/80 flex items-center justify-between gap-2">
          <Link
            to={`/destinations/${destination.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-coffee transition-colors group/link"
          >
            <span>Explore More</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1" />
          </Link>

          {showScopeBadge && destination.verificationStatus && (
            <span className="text-[11px] text-muted">
              {destination.verificationStatus}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

export default DestinationCard
