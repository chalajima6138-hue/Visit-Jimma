import PageHero from '../components/PageHero'
import DestinationCard from '../components/DestinationCard'
import SectionHead from '../components/SectionHead'
import DestinationMap from '../components/DestinationMap'
import Button from '../components/Button'
import { ALL_DESTINATIONS } from '../data/destinations'

const CITY = ALL_DESTINATIONS.filter((d) => d.scope === 'Jimma City')
const pick = (...slugs) => slugs.map((slug) => CITY.find((d) => d.slug === slug))

const HISTORIC = pick('abba-jifar-palace', 'jimma-museum', 'jimma-central-market').map((d) =>
  d.slug === 'abba-jifar-palace'
    ? { ...d, image: '/images/abba-jifar-doorway.jpg', alt: 'Green hills seen through a dark timber doorway at Abba Jifar Palace' }
    : d,
)
const MODERN = pick(
  'coffee-pot-monument',
  'galma-shanan-gibe',
  'awetu-riverside-park',
  'jimma-creative-hub',
  'jimma-city-corridor',
  'coffee-cup-plaza',
  'tulip-plaza',
  'tsehay-abebe-shenen-gibe-square',
)
const CITY_CENTER = [7.683, 36.85]

function JimmaCity() {
  return (
    <>
      <PageHero
        title="Jimma City"
        description="A royal and trading city that is rebuilding its streets."
        image="/images/corridor-street-day.jpg"
        imageAlt="White arcaded shops and ornate lamps along a street in Jimma"
        breadcrumbs={[{ label: 'Destinations', to: '/destinations' }, { label: 'Jimma City' }]}
        actions={
          <>
            <Button href="#city-map">See the city map</Button>
            <Button variant="outline" to="/jimma-zone">Jimma Zone</Button>
          </>
        }
      />

      <section className="wrap section">
        <SectionHead title="The historic city" text="King Abba Jifar II ruled the Kingdom of Jimma from Jiren Hill." />
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {HISTORIC.map((d) => <DestinationCard key={d.slug} destination={d} />)}
        </div>
      </section>

      <section className="bg-mist">
        <div className="wrap section">
          <SectionHead title="The new city" text="Squares, a riverside and coffee monuments from the last few years." />
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {MODERN.map((d) => <DestinationCard key={d.slug} destination={d} />)}
          </div>
        </div>
      </section>

      <section className="wrap section grid items-center gap-x-16 gap-y-10 lg:grid-cols-12">
        <div className="photo aspect-[3/2] lg:col-span-7">
          <img src="/images/corridor-street-night.jpg" alt="Strings of light along white arcades at night, with a bajaj at the kerb" loading="lazy" />
        </div>
        <div className="lg:col-span-5">
          <h2 className="t-section">Everyday Jimma</h2>
          <p className="t-lead mt-5 max-w-[46ch] text-muted">
            Spice traders in the morning, Lake Boye for quiet, coffee with
            neighbours in the evening.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="outline" to="/destinations/lake-boye">Lake Boye</Button>
            <Button variant="outline" to="/destinations/jimma-university-campus">University grounds</Button>
          </div>
        </div>
      </section>

      <section id="city-map" className="wrap section pt-0">
        <h2 className="t-section mb-8">Find your way around</h2>
        <DestinationMap destinations={CITY} center={CITY_CENTER} zoom={14} />
      </section>
    </>
  )
}

export default JimmaCity
