import Button from '../Button'
import { COFFEE_STAGES } from '../../data/homepage'

/** Tree to cup in four pictures. */
function CoffeeBand() {
  return (
    <section className="on-dark bg-cherry text-white">
      <div className="wrap section">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-5 lg:mb-10">
          <div>
            <h2 className="t-section">From the tree to the cup</h2>
            <p className="t-lead mt-3 max-w-[48ch] text-blush">Arabica coffee still grows wild in the forests around Jimma.</p>
          </div>
          <Button variant="light" to="/destinations?category=Coffee">Coffee places</Button>
        </div>
        <ol className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
          {COFFEE_STAGES.map((stage) => (
            <li key={stage.title}>
              <div className="photo aspect-[4/5] bg-cherry-deep"><img src={stage.image} alt={stage.alt} loading="lazy" /></div>
              <h3 className="t-item mt-4">{stage.title}</h3>
              <p className="mt-1 text-blush">{stage.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default CoffeeBand
