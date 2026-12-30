import { Link, useViewTransitionState } from 'react-router-dom'
import DestinationVisual from './DestinationVisual'

/** Photo-led link to one place. The photo carries over into its detail page. */
function DestinationCard({ destination, ratio = 'aspect-[4/3]', description = true, className = '' }) {
  const to = `/destinations/${destination.slug}`
  const opening = useViewTransitionState(to)

  return (
    <article className={`group relative ${className}`}>
      <div className={`photo ${ratio}`} style={opening ? { viewTransitionName: 'place-photo' } : undefined}>
        <DestinationVisual
          image={destination.image}
          alt={destination.alt}
          seed={destination.slug}
          className="transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
        />
      </div>
      <h3 className="t-item mt-5">
        <Link
          to={to}
          viewTransition
          className="decoration-1 underline-offset-[0.18em] after:absolute after:inset-0 group-hover:underline"
        >
          {destination.name}
        </Link>
      </h3>
      <p className="mt-1 text-[0.9375rem] text-muted">{destination.location}</p>
      {description && <p className="mt-3 max-w-[52ch] leading-relaxed">{destination.shortDescription}</p>}
      {!destination.image && <p className="mt-2 text-sm text-muted">No licensed photo yet</p>}
    </article>
  )
}

export default DestinationCard
