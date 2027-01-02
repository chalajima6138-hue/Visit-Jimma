import { Link } from 'react-router-dom'
import SectionHead from '../SectionHead'
import { PLACE_TYPES } from '../../data/homepage'
import { ALL_DESTINATIONS } from '../../data/destinations'

const count = (category) => ALL_DESTINATIONS.filter((d) => d.categories.includes(category)).length

/** Seven kinds of place. Each opens the destinations list already filtered. */
function PlaceTypes() {
  return (
    <section className="wrap section">
      <SectionHead title="What would you like to see?" />
      <ul className="on-dark grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-12">
        {PLACE_TYPES.map((type, index) => (
          <li key={type.category} className={`max-lg:first:col-span-2 ${index < 4 ? 'lg:col-span-3' : 'lg:col-span-4'}`}>
            <Link
              to={`/destinations?category=${encodeURIComponent(type.category)}`}
              viewTransition
              className="photo group relative block h-44 text-white md:h-60 lg:h-72"
            >
              <img src={type.image} alt="" loading="lazy" className="transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]" />
              <span className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/35 via-50% to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                <span className="block font-display text-[clamp(1.25rem,1.9vw,1.75rem)] leading-tight underline-offset-4 group-hover:underline">{type.title}</span>
                <span className="mt-0.5 block text-[0.9375rem]">{count(type.category)} places</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default PlaceTypes
