import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Compass, Map as MapIcon, Mountain, Trees } from 'lucide-react'
import MainLayout from '../layouts/MainLayout'
import PageHero from '../components/PageHero'
import DestinationCard from '../components/DestinationCard'
import DestinationMap from '../components/DestinationMap'
import AreaCard from '../components/AreaCard'
import Button from '../components/Button'
import { ALL_DESTINATIONS } from '../data/destinations'
import { JIMMA_AREAS } from '../data/jimmaAreas'

function JimmaZone() {
  const [selectedAreaId, setSelectedAreaId] = useState('gomma')

  const zoneDestinations = useMemo(
    () => ALL_DESTINATIONS.filter((item) => item.scope === 'Jimma Zone'),
    [],
  )

  const selectedArea = useMemo(
    () => JIMMA_AREAS.find((a) => a.id === selectedAreaId) || JIMMA_AREAS[0],
    [selectedAreaId],
  )

  return (
    <MainLayout>
      <PageHero
        eyebrow="Regional Discovery"
        title="Explore the Beauty of Jimma Zone"
        description="Beyond Jimma City lies a sweeping highland region of Afromontane rainforests, cascading waterfalls, limestone caves, wild coffee forests, and vibrant Oromo towns."
        image="/images/jimma-coffee-farm.jpg"
        imageAlt="Shade-grown coffee landscapes in Jimma Zone, Ethiopia"
        breadcrumbs={[
          { label: 'Destinations', to: '/destinations' },
          { label: 'Jimma Zone' },
        ]}
        actions={
          <>
            <Button variant="gold" size="md" to="/destinations/areas">
              Full Woredas &amp; Towns Directory
            </Button>
            <Button variant="outlineLight" size="md" to="/jimma-city">
              Explore Jimma City
            </Button>
          </>
        }
      />

      {/* Regional Overview & Woreda Selector */}
      <section className="section-space-sm bg-cream">
        <div className="container-editorial space-y-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-eyebrow text-coffee mb-2">
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>Interactive Woreda Explorer</span>
            </div>
            <h2 className="heading-section mb-3">
              Select a Woreda or Town Administration
            </h2>
            <p className="body-base text-muted">
              Jimma Zone comprises Jimma City, Agaro Town, and over twenty rural
              woredas reflecting updated Oromia administrative subdivisions. Click
              any area below to view verified highlights and coffee traditions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Woreda Buttons */}
            <div className="lg:col-span-5 bg-white border border-border rounded-md p-4 flex flex-wrap gap-2">
              {JIMMA_AREAS.map((area) => {
                const active = area.id === selectedAreaId
                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => setSelectedAreaId(area.id)}
                    className={`px-3 py-2 rounded-sm text-xs font-medium border transition-colors cursor-pointer ${
                      active
                        ? 'bg-forest text-white border-forest shadow-xs'
                        : 'bg-cream/60 text-ink hover:border-gold border-border'
                    }`}
                  >
                    {area.name}
                  </button>
                )
              })}
            </div>

            {/* Selected Woreda Detail */}
            <div className="lg:col-span-7">
              <AreaCard area={selectedArea} />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Natural & Coffee Attractions Across the Zone */}
      <section className="section-space-sm bg-white border-y border-border">
        <div className="container-editorial space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-eyebrow text-coffee mb-2">
                <Trees className="w-4 h-4" aria-hidden="true" />
                <span>Across the Woredas</span>
              </div>
              <h2 className="heading-section mb-3">
                Waterfalls, Forests, Lakes &amp; Coffee Highlands
              </h2>
              <p className="body-base text-muted">
                From the Belete-Gera rainforest and Gomma’s Choche wild coffee
                forest to Dedo’s Qooraa Mountain and Sokoru’s eastern valleys.
              </p>
            </div>
            <Link
              to="/destinations?scope=Jimma%20Zone"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-coffee"
            >
              <span>Filter All Zone Attractions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {zoneDestinations.map((dest) => (
              <DestinationCard key={dest.slug} destination={dest} showScopeBadge />
            ))}
          </div>
        </div>
      </section>

      {/* Regional Map */}
      <section className="section-space-sm bg-cream">
        <div className="container-editorial space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-eyebrow text-coffee mb-2">
                <MapIcon className="w-4 h-4" aria-hidden="true" />
                <span>Regional Map</span>
              </div>
              <h2 className="heading-section">Jimma Zone Geographic Overview</h2>
            </div>
            <Button variant="secondary" to="/travel-guide">
              <Mountain className="w-4 h-4" />
              <span>View Zone Travel Routes</span>
            </Button>
          </div>

          <DestinationMap
            destinations={ALL_DESTINATIONS}
            center={[7.76, 36.75]}
            zoom={9}
          />
        </div>
      </section>
    </MainLayout>
  )
}

export default JimmaZone
