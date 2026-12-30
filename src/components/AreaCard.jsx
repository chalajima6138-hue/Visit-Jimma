import { Link } from 'react-router-dom'
import { ArrowRight, Coffee, Compass, MapPin } from 'lucide-react'
import DestinationVisual from './DestinationVisual'

/**
 * Data-driven card displaying a Jimma Zone city/town administration or woreda.
 */
function AreaCard({ area, compact = false }) {
  return (
    <article className="card-editorial overflow-hidden flex flex-col h-full">
      {!compact && (
        <div className="aspect-[16/9] relative overflow-hidden bg-surface border-b border-border">
          <DestinationVisual
            image={area.image}
            alt={`${area.name}, Jimma Zone`}
            category="Forests and Wildlife"
            locationLabel={area.seatOrCenter}
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-sm bg-white/95 text-forest text-[10px] font-semibold uppercase tracking-[0.15em] shadow-xs">
            {area.type}
          </span>
        </div>
      )}

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-coffee">
            <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Center: {area.seatOrCenter}</span>
          </span>
          {compact && (
            <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-sm bg-surface text-forest">
              {area.type}
            </span>
          )}
        </div>

        <h3 className="heading-sub text-ink mb-2">{area.name}</h3>
        <p className="text-sm text-muted leading-relaxed mb-4">{area.intro}</p>

        <div className="space-y-3 flex-1">
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-forest mb-1.5 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-coffee" aria-hidden="true" />
              <span>Known Attractions &amp; Highlights</span>
            </h4>
            <ul className="space-y-1 text-xs sm:text-sm text-ink/85 list-disc list-inside">
              {area.knownAttractions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="pt-2 border-t border-border/70">
            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-forest mb-1 flex items-center gap-1.5">
              <Coffee className="w-3.5 h-3.5 text-coffee" aria-hidden="true" />
              <span>Coffee &amp; Agriculture</span>
            </h4>
            <p className="text-xs text-muted leading-relaxed">
              {area.coffeeAndAgriculture}
            </p>
          </div>
        </div>

        {area.relatedSlugs?.length > 0 && (
          <div className="pt-4 mt-4 border-t border-border flex flex-wrap items-center gap-3">
            <Link
              to={`/destinations/${area.relatedSlugs[0]}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-coffee transition-colors"
            >
              <span>Explore Highlight</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to={`/destinations?area=${encodeURIComponent(area.name.replace(' Administration', ''))}`}
              className="text-xs text-muted hover:text-forest transition-colors"
            >
              Filter Destinations
            </Link>
          </div>
        )}
      </div>
    </article>
  )
}

export default AreaCard
