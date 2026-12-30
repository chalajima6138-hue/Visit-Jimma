import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import MainLayout from '../layouts/MainLayout'
import PageHero from '../components/PageHero'
import AreaCard from '../components/AreaCard'
import Button from '../components/Button'
import { JIMMA_AREAS } from '../data/jimmaAreas'

function AreasDirectory() {
  const [typeFilter, setTypeFilter] = useState('All')
  const [query, setQuery] = useState('')

  const filteredAreas = useMemo(() => {
    const q = query.trim().toLowerCase()
    return JIMMA_AREAS.filter((area) => {
      if (
        typeFilter === 'Cities & Towns' &&
        area.type === 'Woreda'
      ) {
        return false
      }
      if (typeFilter === 'Woredas' && area.type !== 'Woreda') {
        return false
      }
      if (q) {
        const text = `${area.name} ${area.seatOrCenter} ${area.intro} ${area.knownAttractions.join(' ')}`.toLowerCase()
        if (!text.includes(q)) return false
      }
      return true
    })
  }, [typeFilter, query])

  return (
    <MainLayout>
      <PageHero
        eyebrow="Administrative Directory"
        title="Woredas & Towns of Jimma Zone"
        description="Explore Jimma City Administration, Agaro Town Administration, and the rural woredas shaping the current Jimma Zone landscape."
        image="/images/jimma-highlands-farming.jpg"
        imageAlt="Highland countryside across Jimma Zone, Ethiopia"
        breadcrumbs={[
          { label: 'Destinations', to: '/destinations' },
          { label: 'Woredas & Towns' },
        ]}
        actions={
          <Button variant="gold" to="/jimma-zone">
            Explore Regional Map
          </Button>
        }
      />

      <section className="section-space-sm bg-cream">
        <div className="container-editorial space-y-8">
          {/* Controls */}
          <div className="bg-white border border-border rounded-md p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {['All', 'Cities & Towns', 'Woredas'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setTypeFilter(tab)}
                  className={`px-3.5 py-2 rounded-sm text-xs font-medium border transition-colors cursor-pointer ${
                    typeFilter === tab
                      ? 'bg-forest text-white border-forest'
                      : 'bg-cream/60 text-ink border-border hover:border-gold'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-80">
              <Search
                className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search woreda, town, or attraction..."
                aria-label="Search woredas and towns"
                className="w-full pl-9 pr-4 py-2 text-sm rounded-sm border border-border bg-cream/60 focus:bg-white"
              />
            </div>
          </div>

          <p className="text-xs text-muted">
            Showing <strong className="text-ink">{filteredAreas.length}</strong>{' '}
            of {JIMMA_AREAS.length} administrative areas. Districts marked as
            needing local confirmation avoid fabricated attractions until verified
            field data is documented.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAreas.map((area) => (
              <AreaCard key={area.id} area={area} />
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default AreasDirectory
