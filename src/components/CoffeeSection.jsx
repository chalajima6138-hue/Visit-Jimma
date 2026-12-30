import { ArrowRight, Coffee } from 'lucide-react'
import Button from './Button'
import { COFFEE_PILLARS } from '../data/homepage'

/**
 * Section Five: Editorial spotlight on Jimma's coffee-growing heritage and traditions.
 */
function CoffeeSection() {
  return (
    <section
      id="coffee-culture"
      className="section-space bg-forest text-cream relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(197,164,109,0.14),_transparent_48%),radial-gradient(circle_at_bottom_right,_rgba(121,84,56,0.22),_transparent_45%)]"
      />

      <div className="relative container-editorial grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left Editorial Text */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 text-eyebrow text-gold">
            <Coffee className="w-4 h-4" aria-hidden="true" />
            <span>Jimma Coffee Culture</span>
          </div>

          <h2 className="heading-section text-white">
            Discover the Heart of Coffee Culture
          </h2>

          <p className="body-lead text-cream/85">
            In Jimma, coffee is more than an agricultural harvest—it is woven into
            forest ecology, neighborhood hospitality, and generations of careful
            stewardship across southwestern Ethiopia&apos;s fertile highlands.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {COFFEE_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="p-5 rounded-md bg-white/6 border border-white/12 hover:border-gold/45 transition-colors"
              >
                <h3 className="font-serif text-lg font-semibold text-gold mb-1.5">
                  {pillar.title}
                </h3>
                <p className="text-sm text-cream/80 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-3 flex flex-wrap gap-4">
            <Button variant="gold" size="lg" to="/experiences">
              Explore Coffee Experiences
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              variant="outlineLight"
              size="lg"
              to="/destinations/jimma-coffee-landscapes"
            >
              Visit Coffee Landscapes
            </Button>
          </div>
        </div>

        {/* Right Three-Photo Composition */}
        <div className="lg:col-span-6 grid grid-cols-12 gap-4">
          <div className="col-span-12 aspect-[16/10] rounded-md overflow-hidden border border-white/15 shadow-lg">
            <img
              src="/images/coffee-roasting-pan.jpg"
              alt="Green coffee beans being roasted over glowing embers in a traditional Ethiopian pan"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
          <div className="col-span-6 aspect-[4/3] rounded-md overflow-hidden border border-white/15 shadow-md">
            <img
              src="/images/coffee-beans-harvest.jpg"
              alt="Harvested Ethiopian coffee beans prepared for sorting and roasting"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.04]"
            />
          </div>
          <div className="col-span-6 aspect-[4/3] rounded-md overflow-hidden border border-white/15 shadow-md">
            <img
              src="/images/coffee-roasting-smoke.jpg"
              alt="Aromatic smoke rising from freshly roasted coffee beans during a ceremony"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.04]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default CoffeeSection
