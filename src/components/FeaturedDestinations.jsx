import { ArrowRight } from 'lucide-react'
import Button from './Button'
import DestinationCard from './DestinationCard'
import { FEATURED_DESTINATIONS } from '../data/destinations'

/**
 * Section Three: Featured Destinations in and around Jimma.
 */
function FeaturedDestinations() {
  return (
    <section
      id="featured-destinations"
      className="section-space bg-white border-y border-border"
    >
      <div className="container-editorial">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-eyebrow text-coffee mb-3">Featured Destinations</p>
            <h2 className="heading-section mb-3">
              Explore the Wonders of Jimma
            </h2>
            <p className="body-base text-muted">
              Discover remarkable places filled with history, nature, and
              unforgettable experiences.
            </p>
          </div>
          <Button variant="secondary" size="md" to="/destinations" className="shrink-0">
            View All Destinations
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Asymmetric Editorial Grid: 2 highlighted on top + 3 balanced below */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-7">
          {FEATURED_DESTINATIONS.map((destination, index) => {
            const isTopRow = index < 2
            return (
              <div
                key={destination.id}
                className={
                  isTopRow
                    ? 'lg:col-span-3'
                    : 'lg:col-span-2'
                }
              >
                <DestinationCard destination={destination} featured={isTopRow} />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FeaturedDestinations
