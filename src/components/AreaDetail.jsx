import { Link } from 'react-router-dom'
import { ALL_DESTINATIONS } from '../data/destinations'

/** What we know about one town or woreda. */
function AreaDetail({ area, headingLevel: Heading = 'h3' }) {
  const places = area.relatedSlugs
    .map((slug) => ALL_DESTINATIONS.find((d) => d.slug === slug))
    .filter(Boolean)

  return (
    <div className="grid gap-x-10 gap-y-7 md:grid-cols-2">
      <div className="space-y-4 leading-relaxed">
        <p>{area.intro}</p>
        <p className="text-muted">{area.coffeeAndAgriculture}</p>
        <p className="text-[0.9375rem] text-muted">{area.verificationNote}</p>
      </div>
      <div className="space-y-6">
        <div>
          <Heading className="font-sans font-semibold">Known for</Heading>
          <ul className="mt-2 space-y-1.5 text-muted">
            {area.knownAttractions.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
        {places.length > 0 && (
          <div>
            <Heading className="font-sans font-semibold">Places to visit</Heading>
            <ul className="mt-2 space-y-1.5">
              {places.map((place) => (
                <li key={place.slug}>
                  <Link to={`/destinations/${place.slug}`} viewTransition className="link">{place.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

export default AreaDetail
