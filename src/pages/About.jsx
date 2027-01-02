import PageHero from '../components/PageHero'
import Button from '../components/Button'

const PRINCIPLES = [
  ['The whole zone', 'The city and the woredas around it, not just the famous sites.'],
  ['Culture with care', 'Oromo traditions and history, told with respect.'],
  ['Tourism that helps', 'Coffee cooperatives, community forests and local makers.'],
  ['Only what we can check', 'No invented prices, hours or photographs.'],
]

function About() {
  return (
    <>
      <PageHero
        title="About Visit Jimma"
        description="An independent guide to Jimma City and the whole Jimma Zone."
        image="/images/jimma-skyline.jpg"
        imageAlt="Jimma’s rooftops and green hills beyond a row of ornate street lamps"
        breadcrumbs={[{ label: 'About' }]}
      />

      <section className="wrap section">
        <p className="max-w-[26em] font-display text-[clamp(1.5rem,2.6vw,2.375rem)] leading-[1.18]">
          There is more to Jimma than one or two famous sites. We want one place
          where you can find all of it.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button to="/jimma-city">Jimma City</Button>
          <Button variant="outline" to="/jimma-zone">Jimma Zone</Button>
        </div>
      </section>

      <section className="bg-mist">
        <div className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <h2 className="t-section lg:col-span-4">How we work</h2>
          <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {PRINCIPLES.map(([title, body]) => (
              <div key={title}>
                <dt className="t-item font-display">{title}</dt>
                <dd className="mt-2.5 leading-relaxed text-muted">{body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap section-tight">
        <h2 className="t-item">We are not a government office</h2>
        <p className="t-body mt-3 max-w-[70ch] text-muted">
          For official announcements, permits and fees, ask the culture and
          tourism office of Jimma City or the woreda you plan to visit.
        </p>
      </section>
    </>
  )
}

export default About
