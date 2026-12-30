import { useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import PageHero from '../components/PageHero'
import AreaDetail from '../components/AreaDetail'
import Chips from '../components/Chips'
import Button from '../components/Button'
import { JIMMA_AREAS } from '../data/jimmaAreas'

const TYPES = ['All', 'City and towns', 'Woredas']

function AreasDirectory() {
  const [type, setType] = useState('All')
  const [query, setQuery] = useState('')

  const areas = useMemo(() => {
    const text = query.trim().toLowerCase()
    return JIMMA_AREAS.filter(
      (area) =>
        (type === 'All' || (type === 'Woredas') === (area.type === 'Woreda')) &&
        `${area.name} ${area.seatOrCenter} ${area.intro} ${area.knownAttractions.join(' ')}`.toLowerCase().includes(text),
    )
  }, [type, query])

  return (
    <>
      <PageHero
        title="Woredas and towns"
        description="A woreda is a district. The Jimma Zone has more than twenty, each with its own market town, and this is what we know about them so far."
        breadcrumbs={[{ label: 'Destinations', to: '/destinations' }, { label: 'Woredas and towns' }]}
      />
      <section className="wrap section-tight">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Chips label="Type of area" options={TYPES} value={type} onChange={setType} />
          <div className="w-full md:w-96">
            <label htmlFor="area-search" className="label">Search</label>
            <input id="area-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Town, woreda or attraction" className="field" />
          </div>
        </div>
        <p role="status" className="mt-8 text-muted">{areas.length} of {JIMMA_AREAS.length} areas</p>

        {areas.length > 0 ? (
          <div className="mt-4 border-t border-line">
            {areas.map((area) => (
              <details key={area.id} name="area" className="border-b border-line">
                <summary className="grid grid-cols-[1fr_auto] items-center gap-x-6 py-5 transition-colors hover:text-cherry md:grid-cols-[5fr_3fr_auto]">
                  <h2 className="text-[clamp(1.5rem,2.6vw,2.25rem)] leading-tight">{area.name}</h2>
                  <span className="row-start-2 text-muted md:row-start-auto">
                    {area.type === 'Woreda' ? `Woreda, centre at ${area.seatOrCenter}` : area.type}
                  </span>
                  <Plus className="turn size-6 max-md:row-span-2 max-md:row-start-1 max-md:col-start-2" aria-hidden="true" />
                </summary>
                <div className="max-w-5xl pb-10 pt-3"><AreaDetail area={area} /></div>
              </details>
            ))}
          </div>
        ) : (
          <div className="py-14">
            <h2 className="t-section">No areas match “{query}”</h2>
            <p className="t-body mt-4 text-muted">Check the spelling, or try the name of a nearby town.</p>
            <Button className="mt-8" onClick={() => { setQuery(''); setType('All') }}>Show all areas</Button>
          </div>
        )}
      </section>
    </>
  )
}

export default AreasDirectory
