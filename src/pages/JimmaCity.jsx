import { useMemo } from 'react'
import { Building2, Coffee, Compass, Landmark, MapPin, Sparkles } from 'lucide-react'
import MainLayout from '../layouts/MainLayout'
import PageHero from '../components/PageHero'
import DestinationCard from '../components/DestinationCard'
import DestinationMap from '../components/DestinationMap'
import Button from '../components/Button'
import { ALL_DESTINATIONS } from '../data/destinations'
import { FULL_GALLERY_ITEMS } from '../data/gallery'

function JimmaCity() {
  const cityDestinations = useMemo(
    () => ALL_DESTINATIONS.filter((item) => item.scope === 'Jimma City'),
    [],
  )

  const historicalJimma = useMemo(
    () =>
      cityDestinations.filter((item) =>
        ['abba-jifar-palace', 'jimma-museum', 'jimma-central-market'].includes(
          item.slug,
        ),
      ),
    [cityDestinations],
  )

  const modernJimma = useMemo(
    () =>
      cityDestinations.filter((item) =>
        [
          'galma-shanan-gibe',
          'coffee-cup-plaza',
          'tsehay-abebe-shenen-gibe-square',
          'awetu-riverside-park',
          'jimma-city-corridor',
          'jimma-creative-hub',
        ].includes(item.slug),
      ),
    [cityDestinations],
  )

  const coffeeCity = useMemo(
    () =>
      cityDestinations.filter((item) =>
        ['coffee-pot-monument', 'coffee-cup-plaza', 'galma-shanan-gibe'].includes(
          item.slug,
        ),
      ),
    [cityDestinations],
  )

  const cityGallery = useMemo(
    () =>
      FULL_GALLERY_ITEMS.filter((item) =>
        item.categories.includes('Jimma City'),
      ).slice(0, 6),
    [],
  )

  return (
    <MainLayout>
      <PageHero
        eyebrow="Urban & Heritage Hub"
        title="Discover Jimma City"
        description="A city where rich heritage, coffee culture, and modern development meet."
        image="/images/abba-jifar-palace.jpg"
        imageAlt="Historic Abba Jifar Palace overlooking Jimma City"
        breadcrumbs={[
          { label: 'Destinations', to: '/destinations' },
          { label: 'Jimma City' },
        ]}
        actions={
          <>
            <Button variant="gold" size="md" href="#modern-jimma">
              Modern Jimma Highlights
            </Button>
            <Button variant="outlineLight" size="md" to="/jimma-zone">
              Explore Surrounding Jimma Zone
            </Button>
          </>
        }
      />

      {/* Contrast Banner: Historical vs Modern */}
      <section className="py-10 bg-white border-b border-border">
        <div className="container-editorial grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-md bg-cream border border-border">
            <p className="text-eyebrow text-coffee mb-2">A. Royal &amp; Civic Roots</p>
            <h2 className="font-serif text-2xl font-semibold text-ink mb-2">
              Historical Jimma
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              Anchored by 19th-century Jiren Hill architecture, regional royal
              collections at Jimma Museum, and long-standing neighborhood trading
              quarters in Merkato.
            </p>
          </div>
          <div className="p-6 rounded-md bg-forest text-cream border border-forest">
            <p className="text-eyebrow text-gold mb-2">B. 2024–2026 Urban Renewal</p>
            <h2 className="font-serif text-2xl font-semibold text-white mb-2">
              Modern Jimma
            </h2>
            <p className="text-sm text-cream/85 leading-relaxed">
              Transformed by the 20-hectare Galma Shanan Gibe Cultural Centre
              (inaugurated December 2026), Awetu Riverside parkland, widened
              corridor boulevards, coffee-themed plazas, and the Jimma Creative Hub.
            </p>
          </div>
        </div>
      </section>

      {/* Section A: Historical Jimma */}
      <section id="historical-jimma" className="section-space-sm bg-cream">
        <div className="container-editorial space-y-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-eyebrow text-coffee mb-2">
              <Landmark className="w-4 h-4" aria-hidden="true" />
              <span>Section A · Historical Jimma</span>
            </div>
            <h2 className="heading-section mb-3">
              Royal Heritage &amp; Historic Quarters
            </h2>
            <p className="body-base text-muted">
              Explore the enduring landmarks of the Kingdom of Jimma and the
              city&apos;s traditional commercial crossroads.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {historicalJimma.map((dest) => (
              <DestinationCard key={dest.slug} destination={dest} showScopeBadge />
            ))}
          </div>
        </div>
      </section>

      {/* Section B: Modern Jimma */}
      <section
        id="modern-jimma"
        className="section-space-sm bg-white border-y border-border"
      >
        <div className="container-editorial space-y-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-eyebrow text-coffee mb-2">
              <Building2 className="w-4 h-4" aria-hidden="true" />
              <span>Section B · Modern Jimma</span>
            </div>
            <h2 className="heading-section mb-3">
              Newly Developed Landmarks, Corridors &amp; Public Spaces
            </h2>
            <p className="body-base text-muted">
              Recent urban initiatives—from the Galma Shanan Gibe Cultural Centre
              and Awetu Riverside Park to widened pedestrian corridors and the
              restored Jimma Creative Hub—reflect contemporary Jimma. Historical
              images are never substituted for newly completed infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modernJimma.map((dest) => (
              <DestinationCard key={dest.slug} destination={dest} showScopeBadge />
            ))}
          </div>
        </div>
      </section>

      {/* Section C: Coffee City */}
      <section id="coffee-city" className="section-space-sm bg-forest text-cream">
        <div className="container-editorial space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-eyebrow text-gold mb-2">
                <Coffee className="w-4 h-4" aria-hidden="true" />
                <span>Section C · Coffee City</span>
              </div>
              <h2 className="heading-section text-white mb-3">
                Coffee Monuments, Plazas &amp; Living Traditions
              </h2>
              <p className="body-base text-cream/85">
                From the sculptural Coffee Pot Monument (giant jebena) to the
                modern Coffee-Cup Plaza and the five traditional coffee houses at
                Galma Shanan Gibe, coffee identity shapes Jimma&apos;s public spaces.
              </p>
            </div>
            <Button variant="gold" to="/experiences">
              Explore Coffee Experiences
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {coffeeCity.map((dest) => (
              <div
                key={dest.slug}
                className="p-6 rounded-md bg-white/8 border border-white/15 flex flex-col justify-between space-y-4"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                    {dest.location}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-white mt-1 mb-2">
                    {dest.name}
                  </h3>
                  <p className="text-sm text-cream/80 leading-relaxed">
                    {dest.shortDescription}
                  </p>
                </div>
                <Button variant="outlineLight" size="sm" to={`/destinations/${dest.slug}`}>
                  View Landmark Details
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section D: City Life & Lake Boye */}
      <section id="city-life" className="section-space-sm bg-cream">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 text-eyebrow text-coffee">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Section D · City Life &amp; Urban Nature</span>
            </div>
            <h2 className="heading-section">
              Markets, Lakeside Mornings &amp; Community Gatherings
            </h2>
            <p className="body-base text-muted">
              Daily life in Jimma pairs bustling morning spice and produce trade
              at Merkato with quiet green retreats at Lake Boye wetland, leafy
              university avenues, and evening coffee ceremonies shared with
              neighbors.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button variant="primary" to="/destinations/lake-boye">
                Lake Boye Wetland
              </Button>
              <Button variant="secondary" to="/destinations/jimma-university-campus">
                Jimma University Grounds
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {cityGallery.slice(0, 4).map((photo) => (
              <div
                key={photo.id}
                className="relative aspect-[4/3] rounded-md overflow-hidden border border-border bg-surface group"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-ink/80 to-transparent text-white">
                  <p className="text-xs font-semibold">{photo.title}</p>
                  <p className="text-[10px] text-gold flex items-center gap-1">
                    <MapPin className="w-3 h-3" aria-hidden="true" />
                    <span>{photo.location}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section E: Jimma City Interactive Map */}
      <section className="section-space-sm bg-white border-t border-border">
        <div className="container-editorial space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-eyebrow text-coffee mb-2">
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>Section E · City Landmark Map</span>
              </div>
              <h2 className="heading-section">Navigate Jimma City</h2>
            </div>
            <Button variant="secondary" to="/gallery">
              View Full City Gallery
            </Button>
          </div>
          <DestinationMap
            destinations={cityDestinations}
            center={[7.678, 36.847]}
            zoom={13}
          />
        </div>
      </section>
    </MainLayout>
  )
}

export default JimmaCity
