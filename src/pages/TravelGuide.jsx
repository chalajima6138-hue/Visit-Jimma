import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import DestinationMap from '../components/DestinationMap'
import Button from '../components/Button'
import { ALL_DESTINATIONS } from '../data/destinations'

const TRAVEL_GUIDANCE = [
  ['Getting to Jimma', 'About 350 km from Addis Ababa by road, or a domestic flight to Aba Segud airport.'],
  ['Getting around', 'Bajaj, taxi or on foot in the city. Hire a car for Jiren Hill and the woredas.'],
  ['Where to stay', 'Most hotels and guesthouses are in Jimma City. Visit the woredas as day trips.'],
  ['Hiring a guide', 'Take a local guide for Belete-Gera, Dedo and the rural waterfalls.'],
  ['What to pack', 'Light clothes, a warm layer for the evening, walking shoes and a rain jacket.'],
  ['Good manners', 'Ask before you photograph people. Check the roads after heavy rain.'],
]

const EXAMPLE_JOURNEYS = [
  {
    title: 'Old and new Jimma City',
    image: '/images/corridor-street-hills.jpg',
    area: 'Jimma City',
    links: [
      { label: 'Abba Jifar Palace', to: '/destinations/abba-jifar-palace' },
      { label: 'Galma Shanan Gibe', to: '/destinations/galma-shanan-gibe' },
      { label: 'Awetu Riverside', to: '/destinations/awetu-riverside-park' },
    ],
  },
  {
    title: 'Coffee, from farm to monument',
    image: '/images/coffee-beans-harvest.jpg',
    area: 'Jimma City, Manna & Gomma',
    links: [
      { label: 'Jimma Coffee Landscapes', to: '/destinations/jimma-coffee-landscapes' },
      { label: 'Choche Coffee Forest', to: '/destinations/choche-coffee-heritage' },
      { label: 'Coffee Pot Monument', to: '/destinations/coffee-pot-monument' },
    ],
  },
  {
    title: 'Seka waterfalls and forest edge',
    image: '/images/waterfall-trees.jpg',
    area: 'Seka Chekorsa Woreda',
    links: [
      { label: 'Seka Waterfalls', to: '/destinations/seka-waterfalls' },
      { label: 'Belete-Gera Forest', to: '/destinations/belete-gera-forest' },
    ],
  },
  {
    title: 'The Gera rainforest',
    image: '/images/dedo-old-tree.jpg',
    area: 'Gera Woreda',
    links: [
      { label: 'Belete-Gera Forest', to: '/destinations/belete-gera-forest' },
      { label: 'Wara Cave', to: '/destinations/wara-cave' },
      { label: 'Fincadeda Waterfalls', to: '/destinations/fincadeda-waterfalls' },
    ],
  },
  {
    title: 'Gomma’s coffee and waterfalls',
    image: '/images/waterfall-wide.jpg',
    area: 'Gomma & Agaro',
    links: [
      { label: 'Choche Coffee Heritage', to: '/destinations/choche-coffee-heritage' },
      { label: 'Gomma Waterfalls & Caves', to: '/destinations/gomma-waterfalls-caves' },
    ],
  },
  {
    title: 'The Dedo highlands',
    image: '/images/hillside-from-above.jpg',
    area: 'Dedo Woreda',
    links: [
      { label: 'Dungee Lake & Dedo', to: '/destinations/dungee-lake-dedo' },
    ],
  },
]

const TRAVEL_FAQS = [
  ['Where is Jimma?', 'In the Oromia Region of southwestern Ethiopia, about 1,780 metres above sea level.'],
  ['City or zone?', 'Both, if you can. The city has the palace, squares and markets. The zone has the waterfalls, forests, caves and coffee farms.'],
  ['When should I come?', 'October to April is the dry season. Coffee is harvested from October to January.'],
  ['What do places cost?', 'We list fees and opening hours only when they are confirmed. Otherwise, ask locally.'],
]

function TravelGuide() {
  return (
    <>
      <PageHero
        title="Travel guide"
        description="Getting here, getting around, and six trips to try."
        image="/images/welcome-sign.jpg"
        imageAlt="Tall yellow letters that read Welcome to Jimma"
        breadcrumbs={[{ label: 'Travel guide' }]}
        actions={<Button href="#trips">See suggested trips</Button>}
      />

      <section className="wrap section">
        <SectionHead title="Before you come" />
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {TRAVEL_GUIDANCE.map(([title, body]) => (
            <div key={title} className="border-t border-ink/20 pt-4">
              <dt className="t-item font-display">{title}</dt>
              <dd className="mt-1.5 max-w-[46ch] leading-relaxed text-muted">{body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="trips" className="bg-mist">
        <div className="wrap section">
          <SectionHead title="Six trips to try" action={<Button to="/plan-a-trip">Request a trip</Button>} />
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {EXAMPLE_JOURNEYS.map((trip) => (
              <article key={trip.title}>
                <div className="photo aspect-[3/2]"><img src={trip.image} alt="" loading="lazy" /></div>
                <h3 className="t-item mt-4">{trip.title}</h3>
                <p className="mt-1 text-[0.9375rem] text-muted">{trip.area}</p>
                <ul className="mt-2">
                  {trip.links.map((link) => (
                    <li key={link.to}><Link to={link.to} viewTransition className="link inline-block py-1">{link.label}</Link></li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="t-section mb-8">Get your bearings</h2>
        <DestinationMap destinations={ALL_DESTINATIONS} zoom={9} />
      </section>

      <section className="wrap grid gap-x-16 gap-y-10 section pt-0 lg:grid-cols-12">
        <h2 className="t-section lg:col-span-4">Questions people ask</h2>
        <div className="border-t border-line lg:col-span-8">
          {TRAVEL_FAQS.map(([question, answer], index) => (
            <details key={question} name="faq" open={index === 0} className="border-b border-line">
              <summary className="flex items-center justify-between gap-6 py-4 transition-colors hover:text-cherry">
                <h3 className="t-item">{question}</h3>
                <Plus className="turn size-6 shrink-0" aria-hidden="true" />
              </summary>
              <p className="t-body max-w-[68ch] pb-5 text-muted">{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}

export default TravelGuide
