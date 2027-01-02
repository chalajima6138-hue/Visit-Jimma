import { Link, useParams } from 'react-router-dom'
import { Plus } from 'lucide-react'
import PageHero from '../components/PageHero'
import DestinationCard from '../components/DestinationCard'
import TourGrid from '../components/TourGrid'
import Reviews from '../components/Reviews'
import Button from '../components/Button'
import DestinationMap from '../components/DestinationMap'
import ImageLightbox from '../components/ImageLightbox'
import NotFound from './NotFound'
import { useLightbox } from '../hooks/useLightbox'
import { ALL_DESTINATIONS } from '../data/destinations'
import { FULL_GALLERY_ITEMS } from '../data/gallery'
import { useTours } from '../hooks/useTours'

/** Fees and hours nobody has confirmed are left out; one line says to ask. */
const confirmed = (text) => text && !/confirm|verif|inquire|check/i.test(text)

function DestinationDetails() {
  const { id } = useParams()
  const place = ALL_DESTINATIONS.find((d) => d.slug === id || d.id === id)
  if (!place) {
    return (
      <NotFound
        title="We don’t have that place yet"
        message="The link may be old, or the place is not in our guide. The places page lists everything we cover."
      />
    )
  }
  return <Details key={place.id} place={place} />
}

function Details({ place }) {
  const photos = place.images.map((src) => ({
    title: place.name,
    alt: place.alt,
    location: place.location,
    ...FULL_GALLERY_ITEMS.find((item) => item.src === src),
    src,
  }))
  const lightbox = useLightbox(photos)

  const nearby = place.nearbyAttractions.map((slug) => ALL_DESTINATIONS.find((d) => d.slug === slug)).filter(Boolean)
  const related = ALL_DESTINATIONS.filter(
    (d) =>
      d.slug !== place.slug &&
      !place.nearbyAttractions.includes(d.slug) &&
      (d.category === place.category || d.cityOrWoreda === place.cityOrWoreda),
  ).slice(0, 4)

  const info = place.visitorInformation
  const facts = [
    ['Location', place.location],
    ['Best time', info.bestSeason],
    ['Getting there', info.accessNote],
    ['Entry', confirmed(info.feeStatus) && info.feeStatus],
    ['Hours', confirmed(info.hoursStatus) && info.hoursStatus],
  ].filter(([, detail]) => detail)
  const askLocally = !confirmed(info.feeStatus) || !confirmed(info.hoursStatus)
  const tours = useTours(place.slug)

  return (
    <>
      <PageHero
        title={place.name}
        description={place.shortDescription}
        image={place.image}
        imageAlt={place.alt}
        seed={place.slug}
        shared
        breadcrumbs={[{ label: 'Destinations', to: '/destinations' }, { label: place.name }]}
        actions={<Button to={`/book?place=${place.slug}`}>Book the trip</Button>}
      />
      {!place.image && (
        <p className="wrap mt-3 text-sm text-muted">
          {place.photoLink ? (
            <a href={place.photoLink.url} target="_blank" rel="noreferrer" className="link text-ink">{place.photoLink.label}</a>
          ) : (
            'Photo coming soon'
          )}
        </p>
      )}

      <div className="wrap section-tight grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="t-item">What to look for</h2>
          <ul className="t-body mt-4 list-disc space-y-2 pl-5 marker:text-cherry">
            {place.highlights.map((item) => <li key={item}>{item}</li>)}
          </ul>

          {photos.length > 1 && (
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {photos.map((photo, index) => (
                <button key={photo.src} type="button" onClick={() => lightbox.open(index)} aria-label={`View photo: ${photo.alt}`} className="photo aspect-[4/3]">
                  <img src={photo.src} alt="" loading="lazy" className="transition-transform duration-700 ease-out-expo hover:scale-[1.03]" />
                </button>
              ))}
            </div>
          )}

          <details className="mt-8 border-y border-line">
            <summary className="flex items-center justify-between gap-6 py-4 font-semibold transition-colors hover:text-cherry">
              Read more about this place
              <Plus className="turn size-5 shrink-0" aria-hidden="true" />
            </summary>
            <div className="t-body max-w-[68ch] space-y-4 pb-6">
              <p>{place.description}</p>
              <p className="text-muted">{place.background}</p>
              {place.sourceReferences.length > 0 && (
                <p className="text-muted">
                  Sources:{' '}
                  {place.sourceReferences.map((source, index) => (
                    <span key={source.label}>
                      {index > 0 && ', '}
                      <a href={source.url} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-cherry">{source.label}</a>
                    </span>
                  ))}
                </p>
              )}
            </div>
          </details>
        </div>

        <aside className="self-start rounded-[10px] bg-mist p-7 lg:col-span-5">
          <h2 className="t-item">Planning a visit</h2>
          <dl className="mt-5 space-y-4">
            {facts.map(([term, detail]) => (
              <div key={term}>
                <dt className="font-semibold">{term}</dt>
                <dd className="mt-0.5 leading-relaxed text-muted">{detail}</dd>
              </div>
            ))}
          </dl>
          {(askLocally || place.verificationStatus !== 'Verified') && (
            <p className="mt-5 border-t border-ink/15 pt-4 text-[0.9375rem] text-muted">
              {place.verificationStatus === 'Verified'
                ? 'Ask locally about entry fees and opening hours.'
                : 'Some details here are not confirmed yet. Ask locally before you go.'}
            </p>
          )}
        </aside>
      </div>

      {tours.length > 0 && (
        <section className="wrap section-tight pt-0">
          <h2 className="t-section mb-8">See it in 360° and 3D</h2>
          <TourGrid tours={tours} />
        </section>
      )}

      <section className="wrap pb-4">
        <h2 className="t-section mb-8">Where it is</h2>
        {place.coordinates ? (
          <>
            <DestinationMap destinations={[place]} center={place.coordinates} zoom={place.coordinatePrecision === 'exact' ? 17 : 13} showList={false} className="h-[22rem] md:h-[28rem]" />
            <p className="mt-4 text-muted">
              {place.coordinatePrecision === 'exact'
                ? 'The pin marks the site itself. '
                : `The pin marks the general area in ${place.cityOrWoreda}, not the exact spot. `}
              <a
                href={`https://www.openstreetmap.org/?mlat=${place.coordinates[0]}&mlon=${place.coordinates[1]}#map=14/${place.coordinates[0]}/${place.coordinates[1]}`}
                target="_blank"
                rel="noreferrer"
                className="link text-ink"
              >
                Open in OpenStreetMap
              </a>
            </p>
          </>
        ) : (
          <p className="t-body max-w-[62ch] text-muted">
            Not mapped yet. Ask for directions once you reach {place.cityOrWoreda}.
          </p>
        )}
      </section>

      <Reviews slug={place.slug} />

      <section className="wrap section-tight">
        {nearby.length > 0 && (
          <>
            <h2 className="t-section">Go here too</h2>
            <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {nearby.map((d) => <DestinationCard key={d.slug} destination={d} />)}
            </div>
          </>
        )}
        {related.length > 0 && (
          <p className="mt-10 max-w-[80ch] leading-loose text-muted">
            Also like this:{' '}
            {related.map((d, index) => (
              <span key={d.slug}>
                {index > 0 && ', '}
                <Link to={`/destinations/${d.slug}`} viewTransition className="link text-ink">{d.name}</Link>
              </span>
            ))}
          </p>
        )}
      </section>
      <ImageLightbox {...lightbox.props} />
    </>
  )
}

export default DestinationDetails
