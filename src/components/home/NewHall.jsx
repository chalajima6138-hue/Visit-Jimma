import Basketry from '../Basketry'
import Button from '../Button'
import { ALL_DESTINATIONS } from '../../data/destinations'

const HALL = ALL_DESTINATIONS.find((d) => d.slug === 'galma-shanan-gibe')
const FACTS = ['A hall for more than 3,000 people', 'Five coffee houses, one for each kingdom', '20 hectares of grounds and gardens']

/** The centre named after the five kingdoms. Pattern until there is a photo we may use. */
function NewHall() {
  return (
    <section className="on-dark bg-leaf text-white">
      <div className="grid md:grid-cols-2">
        <div className="relative min-h-60 overflow-hidden md:order-last">
          {HALL.image ? (
            <img src={HALL.image} alt={HALL.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          ) : (
            <Basketry seed="shanan" className="absolute inset-0 h-full w-full" />
          )}
        </div>
        <div className="section pl-[max(clamp(1.25rem,4vw,4rem),calc((100vw-100rem)/2+4rem))] pr-[clamp(1.25rem,4vw,4rem)]">
          <h2 className="t-section">New in the city: Galma Shanan Gibe</h2>
          <p className="t-lead mt-4 max-w-[44ch] text-white/85">
            A cultural centre named after the five kingdoms. It opened on 5 December 2026.
          </p>
          <ul className="mt-7 max-w-[34rem]">
            {FACTS.map((fact) => <li key={fact} className="border-t border-white/25 py-3 last:border-b">{fact}</li>)}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="light" to={`/destinations/${HALL.slug}`}>About the centre</Button>
            <Button variant="outlineLight" href={HALL.photoLink.url} target="_blank" rel="noreferrer">See official photos</Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NewHall
