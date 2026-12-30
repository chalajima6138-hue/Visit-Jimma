import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Compass,
  ExternalLink,
  Info,
  MapPin,
} from 'lucide-react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import MainLayout from '../layouts/MainLayout'
import PageHero from '../components/PageHero'
import Button from '../components/Button'
import DestinationCard from '../components/DestinationCard'
import DestinationVisual from '../components/DestinationVisual'
import ImageLightbox from '../components/ImageLightbox'
import { ALL_DESTINATIONS } from '../data/destinations'
import { getImageSource } from '../data/imageSources'

const STATUS_BADGE = {
  Verified: {
    icon: CheckCircle2,
    classes: 'bg-forest/10 text-forest border-forest/25',
  },
  'Partially verified': {
    icon: Info,
    classes: 'bg-gold/20 text-ink border-gold/40',
  },
  'Needs local confirmation': {
    icon: AlertCircle,
    classes: 'bg-coffee/10 text-coffee border-coffee/30',
  },
}

function SingleDestinationMap({ destination }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el || !destination.coordinates) return undefined

    const zoom = destination.coordinatePrecision === 'exact' ? 14 : 11
    const map = L.map(el, {
      center: destination.coordinates,
      zoom,
      scrollWheelZoom: false,
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map)

    const pin = L.divIcon({
      className: 'vj-custom-pin',
      html: '<span style="display:flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:9999px;background:#173D2B;border:2.5px solid #FFFFFF;box-shadow:0 4px 12px rgba(23,61,43,0.35);"><span style="width:8px;height:8px;border-radius:9999px;background:#C5A46D;"></span></span>',
      iconSize: [30, 30],
      iconAnchor: [15, 15],
    })

    L.marker(destination.coordinates, { icon: pin })
      .addTo(map)
      .bindPopup(`<strong>${destination.name}</strong><br/>${destination.location}`)
      .openPopup()

    return () => {
      map.remove()
    }
  }, [destination])

  if (!destination.coordinates) {
    return (
      <div className="p-6 rounded-md bg-cream border border-border text-sm text-muted space-y-2">
        <p className="font-semibold text-ink">Location Coordinates Pending Survey</p>
        <p>
          Exact GPS coordinates for {destination.name} in{' '}
          {destination.cityOrWoreda} have not been published here to avoid
          guessing. Confirm directions locally upon arrival in{' '}
          {destination.cityOrWoreda}.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      <div className="h-72 rounded-md overflow-hidden border border-border bg-surface relative z-0">
        <div ref={containerRef} className="w-full h-full" />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
        <span>
          {destination.coordinatePrecision === 'exact'
            ? 'Verified site coordinates'
            : 'Approximate town/woreda center'}
          : {destination.coordinates[0].toFixed(4)}° N,{' '}
          {destination.coordinates[1].toFixed(4)}° E
        </span>
        <a
          href={`https://www.openstreetmap.org/?mlat=${destination.coordinates[0]}&mlon=${destination.coordinates[1]}#map=14/${destination.coordinates[0]}/${destination.coordinates[1]}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-forest font-semibold hover:text-coffee"
        >
          <span>Open in OpenStreetMap</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  )
}

function DestinationDetails() {
  const { id } = useParams()
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const destination = useMemo(
    () => ALL_DESTINATIONS.find((item) => item.slug === id || item.id === id),
    [id],
  )

  const galleryItems = useMemo(() => {
    if (!destination || !destination.images?.length) return []
    return destination.images.map((src, idx) => ({
      id: `${destination.id}-img-${idx}`,
      src,
      alt: destination.alt,
      title: destination.name,
      location: destination.location,
    }))
  }, [destination])

  const nearbyList = useMemo(() => {
    if (!destination?.nearbyAttractions?.length) return []
    return destination.nearbyAttractions
      .map((slug) => ALL_DESTINATIONS.find((d) => d.slug === slug))
      .filter(Boolean)
  }, [destination])

  const relatedList = useMemo(() => {
    if (!destination) return []
    const nearbySet = new Set(destination.nearbyAttractions || [])
    return ALL_DESTINATIONS.filter(
      (item) =>
        item.slug !== destination.slug &&
        !nearbySet.has(item.slug) &&
        (item.category === destination.category ||
          item.cityOrWoreda === destination.cityOrWoreda),
    ).slice(0, 3)
  }, [destination])

  const handleClose = useCallback(() => setLightboxIndex(null), [])
  const handlePrev = useCallback(
    () =>
      setLightboxIndex((prev) =>
        prev === null
          ? null
          : (prev - 1 + galleryItems.length) % galleryItems.length,
      ),
    [galleryItems.length],
  )
  const handleNext = useCallback(
    () =>
      setLightboxIndex((prev) =>
        prev === null ? null : (prev + 1) % galleryItems.length,
      ),
    [galleryItems.length],
  )

  if (!destination) {
    return (
      <MainLayout>
        <section className="section-space bg-cream">
          <div className="container-editorial max-w-2xl text-center">
            <p className="text-eyebrow text-coffee mb-3">Destination Not Found</p>
            <h1 className="heading-section mb-4">
              We Could Not Locate That Destination
            </h1>
            <p className="body-base text-muted mb-8">
              The requested destination link may have moved or is not yet in our
              directory. Browse all verified destinations across Jimma City and
              Jimma Zone below.
            </p>
            <Button variant="primary" to="/destinations">
              Browse All Destinations
            </Button>
          </div>
        </section>
      </MainLayout>
    )
  }

  const badge = STATUS_BADGE[destination.verificationStatus] || STATUS_BADGE.Verified
  const BadgeIcon = badge.icon
  const mainImageSource = destination.image ? getImageSource(destination.image) : null

  return (
    <MainLayout>
      <PageHero
        eyebrow={`${destination.scope} · ${destination.category}`}
        title={destination.name}
        description={destination.shortDescription}
        image={destination.image}
        imageAlt={destination.alt}
        breadcrumbs={[
          { label: 'Destinations', to: '/destinations' },
          { label: destination.name },
        ]}
        actions={
          <Button variant="outlineLight" size="sm" to="/destinations">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Destinations</span>
          </Button>
        }
      />

      <section className="section-space-sm bg-cream">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Main Editorial Column */}
          <div className="lg:col-span-8 space-y-10">
            {/* Primary Photo or Honest Placeholder */}
            <div className="space-y-3">
              <div className="aspect-[16/10] rounded-md overflow-hidden border border-border bg-surface shadow-xs">
                {destination.image ? (
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(0)}
                    className="w-full h-full block cursor-pointer"
                    aria-label={`Inspect ${destination.name} photograph`}
                  >
                    <DestinationVisual
                      image={destination.image}
                      alt={destination.alt}
                      category={destination.category}
                      locationLabel={destination.cityOrWoreda}
                    />
                  </button>
                ) : (
                  <DestinationVisual
                    image={null}
                    alt={destination.alt}
                    category={destination.category}
                    locationLabel={destination.cityOrWoreda}
                  />
                )}
              </div>

              {mainImageSource && (
                <p className="text-xs text-muted flex flex-wrap items-center gap-2">
                  <span>
                    Photo credit: <strong>{mainImageSource.attribution}</strong> (
                    {mainImageSource.license})
                  </span>
                  {mainImageSource.sourceUrl.startsWith('http') && (
                    <a
                      href={mainImageSource.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-forest underline hover:text-coffee"
                    >
                      <span>Source</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </p>
              )}

              {galleryItems.length > 1 && (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 pt-1">
                  {galleryItems.map((img, idx) => (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="aspect-[4/3] rounded-sm overflow-hidden border border-border hover:border-gold transition-colors cursor-pointer"
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Overview & Background */}
            <div className="bg-white border border-border rounded-md p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="heading-sub mb-3">Overview</h2>
                <p className="body-base text-ink/90 leading-relaxed">
                  {destination.description}
                </p>
              </div>

              <div className="pt-5 border-t border-border">
                <h2 className="heading-sub mb-3">
                  Historical &amp; Geographical Background
                </h2>
                <p className="body-base text-muted leading-relaxed">
                  {destination.background}
                </p>
              </div>

              <div className="pt-5 border-t border-border">
                <h2 className="heading-sub mb-3">Key Highlights</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {destination.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-ink/90 bg-cream/70 p-3.5 rounded-sm border border-border/80"
                    >
                      <Compass
                        className="w-4 h-4 text-coffee shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Location Map */}
            <div className="bg-white border border-border rounded-md p-6 sm:p-8 space-y-4">
              <h2 className="heading-sub">Location &amp; Map</h2>
              <SingleDestinationMap destination={destination} />
            </div>
          </div>

          {/* Sidebar Info Column */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Quick Metadata */}
            <div className="bg-white border border-border rounded-md p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-eyebrow text-coffee">At a Glance</span>
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-sm border ${badge.classes}`}
                >
                  <BadgeIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{destination.verificationStatus}</span>
                </span>
              </div>

              <dl className="space-y-3 text-sm pt-2 border-t border-border">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-muted">
                    Area / Woreda
                  </dt>
                  <dd className="font-semibold text-ink mt-0.5 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-coffee" aria-hidden="true" />
                    <span>{destination.cityOrWoreda}</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-muted">
                    Location
                  </dt>
                  <dd className="font-medium text-ink mt-0.5">
                    {destination.location}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-muted">
                    Primary Category
                  </dt>
                  <dd className="font-medium text-ink mt-0.5">
                    {destination.category}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Visitor Guidance */}
            <div className="bg-white border border-border rounded-md p-6 space-y-4">
              <h2 className="font-serif text-xl font-semibold text-ink flex items-center gap-2">
                <Calendar className="w-5 h-5 text-coffee" aria-hidden="true" />
                <span>Visitor Guidance</span>
              </h2>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-forest">
                    Best Season
                  </dt>
                  <dd className="text-muted mt-0.5 leading-relaxed">
                    {destination.visitorInformation.bestSeason}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-forest">
                    Access Notes
                  </dt>
                  <dd className="text-muted mt-0.5 leading-relaxed">
                    {destination.visitorInformation.accessNote}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-forest">
                    Entry &amp; Fees
                  </dt>
                  <dd className="text-muted mt-0.5 leading-relaxed">
                    {destination.visitorInformation.feeStatus}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-forest">
                    Visiting Hours
                  </dt>
                  <dd className="text-muted mt-0.5 leading-relaxed">
                    {destination.visitorInformation.hoursStatus}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Nearby Attractions */}
            {nearbyList.length > 0 && (
              <div className="bg-white border border-border rounded-md p-6 space-y-3">
                <h2 className="font-serif text-xl font-semibold text-ink">
                  Nearby Attractions
                </h2>
                <ul className="divide-y divide-border">
                  {nearbyList.map((near) => (
                    <li key={near.slug} className="py-2.5 first:pt-0 last:pb-0">
                      <Link
                        to={`/destinations/${near.slug}`}
                        className="group block"
                      >
                        <p className="text-sm font-semibold text-forest group-hover:text-coffee transition-colors">
                          {near.name}
                        </p>
                        <p className="text-xs text-muted">{near.location}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Source References */}
            {destination.sourceReferences?.length > 0 && (
              <div className="bg-surface border border-border rounded-md p-6 space-y-3">
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-coffee">
                  Source References
                </h2>
                <ul className="space-y-2 text-xs">
                  {destination.sourceReferences.map((ref) => (
                    <li key={ref.label}>
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-forest hover:text-coffee underline"
                      >
                        <span>{ref.label}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>

        {/* Related Destinations */}
        {relatedList.length > 0 && (
          <div className="container-editorial mt-16 pt-12 border-t border-border">
            <h2 className="heading-section mb-8">Related Destinations</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedList.map((rel) => (
                <DestinationCard key={rel.slug} destination={rel} showScopeBadge />
              ))}
            </div>
          </div>
        )}
      </section>

      <ImageLightbox
        items={galleryItems}
        activeIndex={lightboxIndex}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </MainLayout>
  )
}

export default DestinationDetails
