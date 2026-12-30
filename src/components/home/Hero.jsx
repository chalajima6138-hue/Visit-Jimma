import Button from '../Button'

/**
 * The name of the place stands behind its own hills. The ridge is a cut-out of
 * the same photograph, laid back over the word.
 */
function Hero() {
  return (
    <section className="hero">
      <img
        src="/images/jimma-hero-landscape.jpg"
        alt="Forested green hills in the highlands around Jimma"
        fetchPriority="high"
        className="hero-layer hero-photo"
      />
      <h1 className="hero-word"><span>Jimma</span></h1>
      <img src="/images/jimma-hero-ridge.webp" alt="" fetchPriority="high" className="hero-layer" />
      <div className="hero-shade" />
      <div className="on-dark wrap absolute inset-x-0 bottom-0 flex flex-col gap-7 pb-10 text-white md:flex-row md:items-end md:justify-between md:pb-12">
        <p className="max-w-[24ch] font-display text-[clamp(1.75rem,2.9vw,2.75rem)] leading-[1.12]">
          Coffee forests, a king’s palace and green highlands in southwestern Ethiopia
        </p>
        <div className="flex flex-wrap gap-3">
          <Button variant="light" to="/destinations">See the places</Button>
          <Button variant="outlineLight" to="/travel-guide">Plan a trip</Button>
        </div>
      </div>
    </section>
  )
}

export default Hero
