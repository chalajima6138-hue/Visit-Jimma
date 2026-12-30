import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Building2, Compass, Map as MapIcon } from 'lucide-react'
import MainLayout from '../layouts/MainLayout'
import PageHero from '../components/PageHero'
import DestinationFilters from '../components/DestinationFilters'
import DestinationCard from '../components/DestinationCard'
import DestinationMap from '../components/DestinationMap'
import Button from '../components/Button'
import { ALL_DESTINATIONS } from '../data/destinations'

const PAGE_SIZE = 9

function Destinations() {
  const [searchParams, setSearchParams] = useSearchParams()

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedScope, setSelectedScope] = useState(
    searchParams.get('scope') || 'All',
  )
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('category') || 'All Destinations',
  )
  const [selectedArea, setSelectedArea] = useState(
    searchParams.get('area') || 'All',
  )
  const [sortBy, setSortBy] = useState('featured')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const availableAreas = useMemo(() => {
    const unique = Array.from(
      new Set(ALL_DESTINATIONS.map((item) => item.cityOrWoreda)),
    )
    return unique.sort((a, b) => a.localeCompare(b))
  }, [])

  const filteredDestinations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    const matching = ALL_DESTINATIONS.filter((item) => {
      if (selectedScope !== 'All' && item.scope !== selectedScope) return false
      if (
        selectedCategory !== 'All Destinations' &&
        !item.categories.includes(selectedCategory)
      ) {
        return false
      }
      if (
        selectedArea !== 'All' &&
        !item.cityOrWoreda.toLowerCase().includes(selectedArea.toLowerCase())
      ) {
        return false
      }
      if (query) {
        const haystack = `${item.name} ${item.cityOrWoreda} ${item.location} ${item.category} ${item.shortDescription}`.toLowerCase()
        if (!haystack.includes(query)) return false
      }
      return true
    })

    if (sortBy === 'name-asc') {
      return [...matching].sort((a, b) => a.name.localeCompare(b.name))
    }
    if (sortBy === 'verified-first') {
      const rank = {
        Verified: 0,
        'Partially verified': 1,
        'Needs local confirmation': 2,
      }
      return [...matching].sort(
        (a, b) => (rank[a.verificationStatus] ?? 3) - (rank[b.verificationStatus] ?? 3),
      )
    }
    return matching
  }, [searchQuery, selectedScope, selectedCategory, selectedArea, sortBy])

  const visibleDestinations = filteredDestinations.slice(0, visibleCount)
  const hasMore = visibleCount < filteredDestinations.length

  const handleReset = () => {
    setSearchQuery('')
    setSelectedScope('All')
    setSelectedCategory('All Destinations')
    setSelectedArea('All')
    setSortBy('featured')
    setVisibleCount(PAGE_SIZE)
    setSearchParams({})
  }

  return (
    <MainLayout>
      <PageHero
        eyebrow="Jimma City & Jimma Zone"
        title="Discover Jimma — From the City to the Countryside"
        description="Explore the remarkable destinations, natural wonders, cultural heritage, and unforgettable experiences of Jimma Zone."
        image="/images/jimma-hero-landscape.jpg"
        imageAlt="Green hills and valleys across Jimma Zone, Ethiopia"
        breadcrumbs={[{ label: 'Destinations' }]}
        actions={
          <>
            <Button variant="gold" size="md" to="/jimma-city">
              <Building2 className="w-4 h-4" />
              <span>Explore Jimma City</span>
            </Button>
            <Button variant="outlineLight" size="md" to="/jimma-zone">
              <Compass className="w-4 h-4" />
              <span>Explore Jimma Zone</span>
            </Button>
            <Button variant="outlineLight" size="md" to="/destinations/areas">
              Woredas &amp; Towns Directory
            </Button>
          </>
        }
      />

      {/* Discovery Filter & Results */}
      <section className="section-space-sm bg-cream">
        <div className="container-editorial space-y-8">
          <DestinationFilters
            searchQuery={searchQuery}
            onSearchChange={(val) => {
              setSearchQuery(val)
              setVisibleCount(PAGE_SIZE)
            }}
            selectedScope={selectedScope}
            onScopeChange={(val) => {
              setSelectedScope(val)
              setVisibleCount(PAGE_SIZE)
            }}
            selectedCategory={selectedCategory}
            onCategoryChange={(val) => {
              setSelectedCategory(val)
              setVisibleCount(PAGE_SIZE)
            }}
            selectedArea={selectedArea}
            onAreaChange={(val) => {
              setSelectedArea(val)
              setVisibleCount(PAGE_SIZE)
            }}
            sortBy={sortBy}
            onSortChange={setSortBy}
            availableAreas={availableAreas}
            totalCount={ALL_DESTINATIONS.length}
            filteredCount={filteredDestinations.length}
            onReset={handleReset}
          />

          {visibleDestinations.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                {visibleDestinations.map((destination) => (
                  <DestinationCard
                    key={destination.id}
                    destination={destination}
                    showScopeBadge
                  />
                ))}
              </div>

              {hasMore && (
                <div className="text-center pt-4">
                  <Button
                    variant="secondary"
                    size="lg"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  >
                    Load More Destinations ({filteredDestinations.length - visibleCount} remaining)
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="bg-white border border-border rounded-md p-10 text-center max-w-xl mx-auto">
              <h2 className="heading-sub mb-2">No Matching Destinations</h2>
              <p className="text-sm text-muted mb-6">
                Try clearing one of your active filters or explore our full
                directory of Jimma Zone woredas and towns.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Button variant="primary" onClick={handleReset}>
                  Reset All Filters
                </Button>
                <Button variant="secondary" to="/destinations/areas">
                  View Woredas Directory
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Regional Interactive Map */}
      <section className="section-space-sm bg-white border-t border-border">
        <div className="container-editorial space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-eyebrow text-coffee mb-2">
                <MapIcon className="w-4 h-4" aria-hidden="true" />
                <span>Interactive Regional Map</span>
              </div>
              <h2 className="heading-section">
                Explore Mapped Locations Across Jimma
              </h2>
            </div>
            <Link
              to="/jimma-zone"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-coffee"
            >
              <span>Browse by Woreda</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <DestinationMap destinations={ALL_DESTINATIONS} />
        </div>
      </section>
    </MainLayout>
  )
}

export default Destinations
