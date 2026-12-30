import { ArrowRight, ChevronDown, Compass } from 'lucide-react'
import Button from './Button'

/**
 * Full-width photographic hero section for the Visit Jimma homepage.
 */
function Hero() {
  return (
    <section
      aria-label="Welcome to Jimma"
      className="relative min-h-[92vh] sm:min-h-screen flex items-center text-white overflow-hidden bg-forest"
    >
      {/* Background Photograph */}
      <img
        src="/images/jimma-hero-landscape.jpg"
        alt="Lush emerald green highlands and misty coffee-forested hills of Jimma in southwestern Ethiopia"
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Editorial Dark Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-forest/88 via-forest/62 to-ink/40"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-forest/45"
      />

      {/* Hero Content */}
      <div className="relative z-10 container-editorial pt-28 pb-24 sm:pt-32 sm:pb-28">
        <div className="max-w-3xl animate-fade-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-white/10 backdrop-blur-xs border border-white/20 text-gold text-eyebrow mb-6">
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Visit Jimma · Southwestern Ethiopia</span>
          </div>

          <h1 className="heading-display text-white mb-6">
            Discover the Beauty of Jimma
          </h1>

          <p className="body-lead text-cream/90 max-w-2xl mb-9">
            Explore the breathtaking landscapes, rich heritage, vibrant culture,
            and unforgettable experiences of southwestern Ethiopia.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Button variant="gold" size="lg" to="/destinations">
              Explore Destinations
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button variant="outlineLight" size="lg" href="#intro-jimma">
              Discover Jimma
            </Button>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <a
        href="#intro-jimma"
        aria-label="Scroll to introduction"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 inline-flex flex-col items-center gap-1 text-xs uppercase tracking-[0.2em] text-cream/80 hover:text-gold transition-colors"
      >
        <span className="hidden sm:inline">Scroll</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </a>
    </section>
  )
}

export default Hero
