import { Link, useParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import DestinationCard from '../components/DestinationCard'
import DestinationMap from '../components/DestinationMap'
import ImageLightbox from '../components/ImageLightbox'
import NotFound from './NotFound'
import { useLightbox } from '../hooks/useLightbox'
import { ALL_DESTINATIONS } from '../data/destinations'
import { FULL_GALLERY_ITEMS } from '../data/gallery'
import { getImageSource } from '../data/imageSources'

const STATUS_NOTE = {
  Verified: 'Checked against published sources.',
  'Partially verified': 'Some details still need checking. Confirm locally before you travel.',
  'Needs local confirmation': 'Based on local reports. Confirm locally before you travel.',
}

function PhotoCredit({ src }) {
  const credit = getImageSource(src)
  if (!credit) return null
  return (
    <p className="wrap mt-3 text-sm text-muted">
      Photo:{' '}
      {credit.sourceUrl.startsWith('http') ? (
        <a href={credit.sourceUrl} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-cherry">{credit.attribution}</a>
      ) : (
        credit.attribution
      )}
      , {credit.license}
    </p>
  )
}

function DestinationDetails() {
  const { id } = useParams()
  const place = ALL_DESTINATIONS.find((d) => d.slug === id || d.id === id)
  if (!place) {
    return (
      <NotFound
        title="We don’t have that place yet"
        message="The link may be old, or the place is not in our guide. The destinations page lists every place we cover."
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
    ['Entry', info.feeStatus],
    ['Hours', info.hoursStatus],
    ['Source check', `${place.verificationStatus}. ${STATUS_NOTE[place.verificationStatus]}`],
  ]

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
      />
      {place.image ? (
        <PhotoCredit src={place.image} />
      ) : (
        <p className="wrap mt-3 text-sm text-muted">
          We have no licensed photo of this place yet, so this pattern, based on Jimma basketry, stands in for one.
        </p>
      )}

      <div className="wrap section-tight grid gap-x-16 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-display text-[clamp(1.375rem,2vw,1.75rem)] leading-[1.4]">{place.description}</p>
          <p className="t-body mt-7 max-w-[68ch] text-muted">{place.background}</p>
          <h2 className="t-item mt-12">What to look for</h2>
          <ul className="t-body mt-4 list-disc space-y-2 pl-5 marker:text-cherry">
            {place.highlights.map((item) => <li key={item}>{item}</li>)}
          </ul>

          {photos.length > 1 && (
            <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {photos.map((photo, index) => (
                <button key={photo.src} type="button" onClick={() => lightbox.open(index)} aria-label={`View photo: ${photo.alt}`} className="photo aspect-[4/3]">
                  <img src={photo.src} alt="" loading="lazy" className="transition-transform duration-700 ease-out-expo hover:scale-[1.03]" />
                </button>
              ))}
            </div>
          )}
        </div>

        <aside className="lg:col-span-5">
          <div className="bg-mist p-7 md:p-9">
            <h2 className="t-item">Planning a visit</h2>
            <dl className="mt-6 space-y-5">
              {facts.map(([term, detail]) => (
                <div key={term}>
                  <dt className="font-semibold">{term}</dt>
                  <dd className="mt-0.5 leading-relaxed text-muted">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
          {place.sourceReferences.length > 0 && (
            <>
              <h2 className="mt-8 font-sans font-semibold">Sources</h2>
              <ul className="mt-2 space-y-1.5">
                {place.sourceReferences.map((source) => (
                  <li key={source.label}>
                    <a href={source.url} target="_blank" rel="noreferrer" className="text-muted underline underline-offset-4 hover:text-cherry">{source.label}</a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </aside>
      </div>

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
            This site has not been mapped yet and we would rather not guess. Ask
            for directions once you reach {place.cityOrWoreda}.
          </p>
        )}
      </section>

      <section className="wrap section">
        {nearby.length > 0 && (
          <>
            <h2 className="t-section">Go here too</h2>
            <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {nearby.map((d) => <DestinationCard key={d.slug} destination={d} description={false} />)}
            </div>
          </>
        )}
        {related.length > 0 && (
          <p className="mt-14 max-w-[80ch] leading-loose text-muted">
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
