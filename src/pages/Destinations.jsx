import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import DestinationFilters from '../components/DestinationFilters'
import DestinationCard from '../components/DestinationCard'
import DestinationMap from '../components/DestinationMap'
import Button from '../components/Button'
import { ALL_DESTINATIONS } from '../data/destinations'

const PAGE_SIZE = 9
const DEFAULTS = { scope: 'All', category: 'All', area: 'All' }
const AREAS = [...new Set(ALL_DESTINATIONS.map((d) => d.cityOrWoreda))].sort((a, b) => a.localeCompare(b))
const TRUST = { Verified: 0, 'Partially verified': 1, 'Needs local confirmation': 2 }

function Destinations() {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('featured')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const wantedArea = params.get('area')?.toLowerCase()
  const filters = {
    query,
    sort,
    scope: params.get('scope') || DEFAULTS.scope,
    category: params.get('category') || DEFAULTS.category,
    area: (wantedArea && AREAS.find((area) => area.toLowerCase().includes(wantedArea))) || DEFAULTS.area,
  }
  const { scope, category, area } = filters

  const results = useMemo(() => {
    const text = query.trim().toLowerCase()
    const matching = ALL_DESTINATIONS.filter(
      (d) =>
        (scope === DEFAULTS.scope || d.scope === scope) &&
        (category === DEFAULTS.category || d.categories.includes(category)) &&
        (area === DEFAULTS.area || d.cityOrWoreda === area) &&
        (!text ||
          `${d.name} ${d.cityOrWoreda} ${d.location} ${d.category} ${d.shortDescription}`.toLowerCase().includes(text)),
    )
    if (sort === 'name-asc') matching.sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'verified-first') matching.sort((a, b) => TRUST[a.verificationStatus] - TRUST[b.verificationStatus])
    return matching
  }, [query, scope, category, area, sort])

  const handleChange = ({ query: nextQuery, sort: nextSort, ...rest }) => {
    setVisibleCount(PAGE_SIZE)
    if (nextQuery !== undefined) setQuery(nextQuery)
    if (nextSort !== undefined) setSort(nextSort)
    if (Object.keys(rest).length === 0) return
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous)
        Object.entries(rest).forEach(([key, value]) =>
          value === DEFAULTS[key] ? next.delete(key) : next.set(key, value),
        )
        return next
      },
      { replace: true, preventScrollReset: true },
    )
  }

  const reset = () => handleChange({ query: '', ...DEFAULTS })
  const isFiltered = query || scope !== DEFAULTS.scope || category !== DEFAULTS.category || area !== DEFAULTS.area

  return (
    <>
      <PageHero
        title="Destinations"
        description="Palaces, markets and new public squares in Jimma City. Waterfalls, forests and coffee farms in the zone around it."
        breadcrumbs={[{ label: 'Destinations' }]}
        actions={
          <>
            <Button variant="outline" to="/jimma-city">Jimma City</Button>
            <Button variant="outline" to="/jimma-zone">Jimma Zone</Button>
          </>
        }
      />

      <section className="wrap section-tight">
        <DestinationFilters filters={filters} onChange={handleChange} areas={AREAS} />
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p role="status" className="text-muted">
            {results.length} {results.length === 1 ? 'place' : 'places'}
          </p>
          {isFiltered && (
            <button type="button" onClick={reset} className="link min-h-11">Clear filters</button>
          )}
        </div>

        {results.length > 0 ? (
          <>
            <h2 className="sr-only">Places</h2>
            <div className="mt-6 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {results.slice(0, visibleCount).map((destination) => (
                <DestinationCard key={destination.id} destination={destination} />
              ))}
            </div>
            {visibleCount < results.length && (
              <div className="mt-16 text-center">
                <Button variant="outline" onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}>
                  Show {Math.min(PAGE_SIZE, results.length - visibleCount)} more places
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="py-16">
            <h2 className="t-section">No places match</h2>
            <p className="t-body mt-4 max-w-[52ch] text-muted">
              Try a broader word or clear the filters. You can also look by town
              in the list of woredas.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={reset}>Clear filters</Button>
              <Button variant="outline" to="/destinations/areas">Woredas and towns</Button>
            </div>
          </div>
        )}
      </section>

      <section className="wrap section-tight">
        <h2 className="t-section mb-8">On the map</h2>
        <DestinationMap destinations={ALL_DESTINATIONS} />
      </section>
    </>
  )
}

export default Destinations
