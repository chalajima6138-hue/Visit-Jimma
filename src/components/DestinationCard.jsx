import { Link, useViewTransitionState } from 'react-router-dom'
import DestinationVisual from './DestinationVisual'

/** Photo-led link to one place. The photo carries over into its detail page. */
function DestinationCard({ destination, headingLevel: Heading = 'h3' }) {
  const to = `/destinations/${destination.slug}`
  const opening = useViewTransitionState(to)

  return (
    <article className="group relative">
      <div className="photo aspect-[4/3]" style={opening ? { viewTransitionName: 'place-photo' } : undefined}>
        <DestinationVisual
          image={destination.image}
          alt={destination.alt}
          seed={destination.slug}
          className="transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
        />
      </div>
      <Heading className="mt-4 font-display text-[clamp(1.25rem,1.7vw,1.5rem)] leading-tight">
        <Link
          to={to}
          viewTransition
          className="decoration-1 underline-offset-[0.18em] after:absolute after:inset-0 group-hover:underline"
        >
          {destination.name}
        </Link>
      </Heading>
      <p className="mt-1 text-[0.9375rem] text-muted">
        {destination.location}
        {!destination.image && '. Photo coming soon'}
      </p>
    </article>
  )
}

export default DestinationCard
