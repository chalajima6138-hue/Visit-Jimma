import { ArrowRight } from 'lucide-react'
import Button from './Button'

/**
 * Section Ten: Full-width photographic final call to action.
 */
function CallToAction() {
  return (
    <section
      aria-label="Start exploring Jimma"
      className="relative py-24 sm:py-32 text-white overflow-hidden bg-forest"
    >
      <img
        src="/images/jimma-sunset-valley.jpg"
        alt="Golden late-afternoon sunlight over the green valley hills of Jimma, Ethiopia"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-forest/88 via-forest/75 to-ink/65"
      />

      <div className="relative z-10 container-editorial text-center max-w-3xl">
        <p className="text-eyebrow text-gold mb-4">Plan Your Experience</p>
        <h2 className="heading-display text-3xl sm:text-5xl text-white mb-5">
          Your Next Unforgettable Journey Awaits
        </h2>
        <p className="body-lead text-cream/90 max-w-xl mx-auto mb-9">
          Discover the beauty, culture, and hospitality of Jimma.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button variant="gold" size="lg" to="/destinations">
            Start Exploring
            <ArrowRight className="w-4 h-4" />
          </Button>
          <Button variant="outlineLight" size="lg" to="/contact">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  )
}

export default CallToAction
