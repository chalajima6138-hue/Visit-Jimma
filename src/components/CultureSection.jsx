import { ArrowRight, Sparkles } from 'lucide-react'
import Button from './Button'
import { CULTURE_ASPECTS } from '../data/homepage'

/**
 * Section Six: Culture and Heritage of Jimma and Oromo traditions.
 */
function CultureSection() {
  return (
    <section
      id="culture-heritage"
      className="section-space bg-white border-b border-border"
    >
      <div className="container-editorial">
        {/* Top Row: Editorial Framing + Dual Photography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-14">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 text-eyebrow text-coffee">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Culture &amp; Heritage</span>
            </div>
            <h2 className="heading-section">Feel the Spirit of Jimma</h2>
            <p className="body-base text-muted">
              Jimma&apos;s cultural identity blends deep Oromo heritage with
              centuries of regional exchange. From woven ceremonial attire and
              traditional music to shared family meals, visitors encounter a
              living culture defined by dignity and warmth.
            </p>
            <div className="pt-2">
              <Button variant="primary" size="md" to="/culture">
                Explore Culture &amp; Heritage
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
            <div className="sm:col-span-7 aspect-[4/3] sm:aspect-auto sm:h-80 rounded-md overflow-hidden border border-border shadow-xs">
              <img
                src="/images/oromo-culture.jpg"
                alt="Traditional handwoven Oromo garments and woven baskets in a warm cultural gathering in Jimma"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
            <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto sm:h-80 rounded-md overflow-hidden border border-border shadow-xs">
              <img
                src="/images/jimma-street-life.jpg"
                alt="Everyday community life and pedestrians in Jimma, Ethiopia"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>

        {/* Six Cultural Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CULTURE_ASPECTS.map((aspect, index) => (
            <div
              key={aspect.title}
              className="p-6 rounded-md bg-cream border border-border hover:border-gold/60 transition-colors"
            >
              <span className="text-xs font-mono font-semibold text-coffee">
                0{index + 1}
              </span>
              <h3 className="font-serif text-xl font-semibold text-ink mt-2 mb-2">
                {aspect.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                {aspect.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CultureSection
