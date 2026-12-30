import { ArrowRight, BookOpen, Coffee, Trees } from 'lucide-react'
import Button from './Button'
import { INTRO_THEMES } from '../data/homepage'

const THEME_ICONS = {
  'history-heritage': BookOpen,
  'nature-landscapes': Trees,
  'coffee-culture': Coffee,
}

/**
 * Editorial introduction to Jimma showcasing history, nature, and coffee culture.
 */
function IntroSection() {
  return (
    <section id="intro-jimma" className="section-space bg-cream">
      <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Editorial Image Composition */}
        <div className="lg:col-span-6 relative">
          <div className="aspect-[4/3] rounded-md overflow-hidden border border-border shadow-sm bg-surface">
            <img
              src="/images/jimma-highlands-farming.jpg"
              alt="Green agricultural hillsides and rural landscape in Jimma, southwestern Ethiopia"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>

          <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:right-6 bg-forest text-cream px-6 py-4 rounded-md shadow-md border border-gold/30 max-w-xs">
            <p className="text-eyebrow text-gold mb-1">Southwestern Highlands</p>
            <p className="font-serif text-base sm:text-lg font-medium leading-snug text-white">
              Where history, culture, nature, and coffee heritage come together.
            </p>
          </div>
        </div>

        {/* Narrative & Three Themes */}
        <div className="lg:col-span-6 space-y-6 lg:pt-2">
          <div>
            <p className="text-eyebrow text-coffee mb-3">Introducing Jimma</p>
            <h2 className="heading-section mb-4">
              More Than a Destination. A Story Worth Discovering.
            </h2>
            <p className="body-base text-muted">
              Nestled in the lush green hills of Oromia in southwestern Ethiopia,
              Jimma is a city shaped by royal legacy, vibrant community life, and
              deeply rooted coffee traditions. Every hill, market lane, and
              courtyard welcomes visitors with unhurried hospitality.
            </p>
          </div>

          <div className="space-y-4 pt-2 border-t border-border">
            {INTRO_THEMES.map((theme) => {
              const Icon = THEME_ICONS[theme.id] || BookOpen
              return (
                <div key={theme.id} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-white border border-border text-forest flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-5 h-5 text-coffee" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-ink">
                      {theme.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed mt-1">
                      {theme.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="pt-2">
            <Button variant="primary" size="md" to="/about">
              Discover Jimma
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default IntroSection
