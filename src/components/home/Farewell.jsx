import Button from '../Button'

/** Closing image. The greeting is "welcome" in Afaan Oromo. */
function Farewell() {
  return (
    <section className="on-dark relative flex min-h-[26rem] items-end overflow-hidden bg-ink text-white md:min-h-[32rem]">
      <img src="/images/avenue-night.jpg" alt="Shops and balconies lit up along a curving avenue at night" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/45 via-60% to-transparent" />
      <div className="wrap relative flex flex-col gap-6 pb-12 pt-32 md:flex-row md:items-end md:justify-between md:pb-14">
        <div>
          <h2 lang="om" className="t-page">Baga nagaan dhuftan</h2>
          <p className="t-lead mt-3">“Welcome” in Afaan Oromo</p>
        </div>
        <Button variant="light" to="/plan-a-trip" className="self-start md:self-auto">Request a trip</Button>
      </div>
    </section>
  )
}

export default Farewell
