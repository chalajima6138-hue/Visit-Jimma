import { ArrowRight, Compass, Luggage, Map, Plane, BedDouble, Sparkles } from 'lucide-react'
import Button from './Button'
import { TRAVEL_PILLARS } from '../data/homepage'

const PILLAR_ICONS = [Plane, Compass, BedDouble, Luggage, Map, Sparkles]

/**
 * Section Eight: Travel planning overview linking to the dedicated Travel Guide page.
 */
function TravelSection() {
  return (
    <section
      id="travel-inspiration"
      className="section-space bg-white border-y border-border"
    >
      <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Guidance Grid */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <p className="text-eyebrow text-coffee mb-3">Travel Guide</p>
            <h2 className="heading-section mb-3">
              Your Journey to Jimma Starts Here
            </h2>
            <p className="body-base text-muted max-w-2xl">
              Thoughtful preparation makes exploring southwestern Ethiopia
              effortless. Here is what to consider as you organize your arrival,
              local travel, and daily experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {TRAVEL_PILLARS.map((item, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length]
              return (
                <div
                  key={item.title}
                  className="p-5 rounded-md bg-cream border border-border flex items-start gap-3.5"
                >
                  <div className="w-9 h-9 rounded-sm bg-white border border-border flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4 text-forest" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-serif text-base font-semibold text-ink mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="pt-2">
            <Button variant="primary" size="lg" to="/travel-guide">
              Plan Your Visit
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Right Vertical Portrait */}
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] rounded-md overflow-hidden border border-border shadow-sm bg-surface">
            <img
              src="/images/jimma-avenue.jpg"
              alt="Green tree-lined street and highland light in Jimma, Ethiopia"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-forest/80 via-transparent to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <p className="text-eyebrow text-gold mb-1">Practical Guidance</p>
              <p className="font-serif text-xl font-medium leading-snug">
                Year-round mild highland climate, warm local hospitality, and
                easy access to regional heritage sites.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TravelSection
