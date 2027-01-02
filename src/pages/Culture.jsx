import PageHero from '../components/PageHero'
import Button from '../components/Button'

const KINGDOMS = [
  ['Jimma', 'Ruled from Jiren, home of King Abba Jifar II'],
  ['Gomma', 'Coffee highlands around today’s Agaro'],
  ['Gera', 'On the edge of the Belete-Gera forest'],
  ['Limmu-Ennarea', 'In the north, known for trade and coffee'],
  ['Gumma', 'In the west, near today’s Gumay Woreda'],
]

const TRADITIONS = [
  ['Respect and welcome', 'Safuu, or mutual respect, guides how people treat neighbours and guests.'],
  ['Clothing', 'White handwoven cotton with bright borders, worn at weddings and festivals.'],
  ['Music and dance', 'Songs, drums and dance for the harvest and every celebration.'],
  ['Shared meals', 'Injera, enset, stews, fresh dairy and forest honey from one plate.'],
  ['The coffee ceremony', 'Roasted, ground and brewed in front of you, then poured three times.'],
  ['Faith', 'Muslim, Orthodox Christian and other communities living side by side.'],
]

function Culture() {
  return (
    <>
      <PageHero
        title="Culture"
        description="Five kingdoms, living Oromo traditions, and a lot of coffee."
        image="/images/coffee-by-waterfall.jpg"
        imageAlt="A carved bench, coffee pot and fresh fruit set out beside a waterfall"
        focus="50% 100%"
        breadcrumbs={[{ label: 'Culture' }]}
      />

      <section className="wrap section grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="t-section">The five Gibe kingdoms</h2>
          <p className="t-body mt-6 max-w-[52ch] text-muted">
            In the 19th century these five Oromo monarchies, the Shanan Gibe,
            shaped trade and craft across the Gibe River basin.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/destinations/abba-jifar-palace">Abba Jifar Palace</Button>
            <Button variant="outline" to="/destinations/jimma-museum">Jimma Museum</Button>
            <Button variant="outline" to="/destinations/galma-shanan-gibe">Galma Shanan Gibe</Button>
          </div>
        </div>
        <dl className="lg:col-span-7">
          {KINGDOMS.map(([name, note]) => (
            <div key={name} className="grid gap-x-8 gap-y-1 border-b border-line py-4 first:border-t sm:grid-cols-2 sm:items-baseline">
              <dt className="font-display text-[clamp(1.5rem,2.2vw,2rem)] leading-tight">{name}</dt>
              <dd className="leading-relaxed text-muted">{note}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap grid gap-x-10 gap-y-10 md:grid-cols-12">
        <figure className="md:col-span-7">
          <div className="photo aspect-[4/3]"><img src="/images/craft-stall.jpg" alt="Woven discs, postcards and a carved giraffe on the shelves of a craft stall" loading="lazy" /></div>
          <figcaption className="mt-3 text-muted">Basketry and carvings on a craft stall</figcaption>
        </figure>
        <figure className="md:col-span-5 md:self-end">
          <div className="photo aspect-[4/3] md:aspect-[14/15]"><img src="/images/coffee-pouring.jpg" alt="Coffee pouring from a jebena beside smoking charcoal" loading="lazy" /></div>
          <figcaption className="mt-3 text-muted">Pouring coffee for guests</figcaption>
        </figure>
      </section>

      <section className="wrap section">
        <h2 className="t-section">Living traditions</h2>
        <dl className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {TRADITIONS.map(([title, body]) => (
            <div key={title}>
              <dt className="t-item font-display">{title}</dt>
              <dd className="mt-3 leading-relaxed text-muted">{body}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  )
}

export default Culture
