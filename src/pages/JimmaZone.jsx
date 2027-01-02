import { useState } from 'react'
import PageHero from '../components/PageHero'
import DestinationCard from '../components/DestinationCard'
import SectionHead from '../components/SectionHead'
import DestinationMap from '../components/DestinationMap'
import AreaDetail from '../components/AreaDetail'
import Chips from '../components/Chips'
import Button from '../components/Button'
import { ALL_DESTINATIONS } from '../data/destinations'
import { JIMMA_AREAS } from '../data/jimmaAreas'

const ZONE = ALL_DESTINATIONS.filter((d) => d.scope === 'Jimma Zone')
/** Each place appears once, under the first group it fits. */
const ORDER = [
  ['Coffee and forest', (d) => ['Coffee', 'Forests and wildlife'].includes(d.category)],
  ['Waterfalls and caves', (d) => d.category === 'Nature and waterfalls'],
  ['Lakes, springs and mountains', () => true],
]
const GROUPS = ORDER.map(([title, fits], index) => [
  title,
  ZONE.filter((d) => fits(d) && !ORDER.slice(0, index).some(([, earlier]) => earlier(d))),
])
const NAMES = JIMMA_AREAS.map((area) => area.name)
const ZONE_CENTER = [7.76, 36.8]

function JimmaZone() {
  const [selected, setSelected] = useState(JIMMA_AREAS.find((area) => area.id === 'gomma')?.name ?? NAMES[0])
  const area = JIMMA_AREAS.find((item) => item.name === selected)

  return (
    <>
      <PageHero
        title="Jimma Zone"
        description="Rainforest, waterfalls, caves and the hills where coffee grows wild."
        image="/images/jimma-coffee-farm.jpg"
        imageAlt="Ripe red cherries on a shaded coffee tree"
        breadcrumbs={[{ label: 'Destinations', to: '/destinations' }, { label: 'Jimma Zone' }]}
        actions={<Button to="/destinations/areas">Woredas and towns</Button>}
      />

      <section className="wrap section">
        <div className="space-y-14">
          {GROUPS.map(([title, places]) => (
            <div key={title}>
              <SectionHead title={title} />
              <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                {places.map((d) => <DestinationCard key={d.slug} destination={d} />)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-mist">
        <div className="wrap section">
          <h2 className="t-section">Look up a woreda</h2>
          <p className="t-lead mt-5 max-w-[56ch] text-muted">
            Choose one to see what it is known for.
          </p>
          <div className="mt-10"><Chips label="Woreda or town" options={NAMES} value={selected} onChange={setSelected} /></div>
          <div className="mt-12 max-w-5xl" aria-live="polite">
            <h3 className="mb-6 text-[clamp(2rem,3.4vw,3rem)] leading-tight">{area.name}</h3>
            <AreaDetail area={area} headingLevel="h4" />
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <h2 className="t-section">The zone on a map</h2>
          <Button variant="outline" to="/travel-guide">Suggested routes</Button>
        </div>
        <DestinationMap destinations={ALL_DESTINATIONS} center={ZONE_CENTER} zoom={9} />
      </section>
    </>
  )
}

export default JimmaZone
