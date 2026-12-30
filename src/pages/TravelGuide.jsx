import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BedDouble,
  Car,
  ChevronDown,
  Compass,
  Luggage,
  Plane,
  ShieldCheck,
  Users,
} from 'lucide-react'
import MainLayout from '../layouts/MainLayout'
import PageHero from '../components/PageHero'
import DestinationMap from '../components/DestinationMap'
import Button from '../components/Button'
import { ALL_DESTINATIONS } from '../data/destinations'

const TRAVEL_GUIDANCE = [
  {
    icon: Plane,
    title: 'Reaching Jimma City',
    body: 'Located roughly 350 kilometers southwest of Addis Ababa, Jimma City is reached by intercity road routes across Oromia or via domestic flights to Jimma Airport (Aba Segud). Confirm current flight or bus schedules directly with carriers before departure.',
  },
  {
    icon: Compass,
    title: 'Exploring Surrounding Woredas',
    body: 'Towns such as Yebu (Manna), Agaro (Gomma), Seka (Seka Chekorsa), and Sokoru sit along regional corridors radiating out from Jimma City. Rural caves, waterfalls, and mountain trails often require local transport and community guidance.',
  },
  {
    icon: Car,
    title: 'Local Transportation',
    body: 'Inside Jimma City, bajaj three-wheelers, city taxis, and walking along modernized corridor sidewalks make moving between landmarks straightforward. Private hire vehicles are helpful for Jiren Hill or multi-woreda day trips.',
  },
  {
    icon: BedDouble,
    title: 'Accommodation Guidance',
    body: 'Jimma City serves as the primary base for lodging, offering city hotels and locally operated guesthouses. Travelers heading to rural woredas typically stay in Jimma or Agaro and arrange day excursions.',
  },
  {
    icon: Users,
    title: 'Working With Local Guides',
    body: 'For forest reserves such as Belete-Gera, Dedo highlands, or rural waterfalls in Gomma and Gera, engaging local community guides improves safety, trail navigation, and respectful cultural exchange.',
  },
  {
    icon: Luggage,
    title: 'Travel Preparation',
    body: 'Carry breathable daytime clothing, a warm layer for cool highland evenings, sturdy walking shoes, sun protection, and a light rain jacket—especially outside the drier October–April season.',
  },
  {
    icon: ShieldCheck,
    title: 'Safety & Accessibility',
    body: 'Verify current road conditions before traveling to remote mountain or waterfall kebeles after heavy rain. Ask politely before photographing people in markets, ceremonies, or private compounds.',
  },
]

const EXAMPLE_JOURNEYS = [
  {
    title: '1. Jimma City Historical & Modern Tour',
    area: 'Jimma City',
    summary:
      'Combine morning views at Abba Jifar Palace on Jiren Hill and Jimma Museum with afternoon walks through the Awetu Riverside Park, Coffee Pot Monument, Jimma Creative Hub, and Galma Shanan Gibe Cultural Centre.',
    links: [
      { label: 'Abba Jifar Palace', to: '/destinations/abba-jifar-palace' },
      { label: 'Galma Shanan Gibe', to: '/destinations/galma-shanan-gibe' },
      { label: 'Awetu Riverside', to: '/destinations/awetu-riverside-park' },
    ],
  },
  {
    title: '2. Jimma Coffee Experience',
    area: 'Jimma City, Manna & Gomma',
    summary:
      'Trace coffee from shade-grown hillside plots in Manna and Choche to roasting embers and traditional jebena ceremonies, pairing rural farm learning with coffee landmarks in Jimma City.',
    links: [
      { label: 'Jimma Coffee Landscapes', to: '/destinations/jimma-coffee-landscapes' },
      { label: 'Choche Coffee Forest', to: '/destinations/choche-coffee-heritage' },
      { label: 'Coffee Pot Monument', to: '/destinations/coffee-pot-monument' },
    ],
  },
  {
    title: '3. Seka Chekorsa Nature Tour',
    area: 'Seka Chekorsa Woreda',
    summary:
      'Head southwest from Jimma City toward Seka Waterfalls and neighboring Belete-Gera forest edges for fresh highland air, valley views, and community-guided nature walks.',
    links: [
      { label: 'Seka Waterfalls', to: '/destinations/seka-waterfalls' },
      { label: 'Belete-Gera Forest', to: '/destinations/belete-gera-forest' },
    ],
  },
  {
    title: '4. Gera Waterfall & Forest Tour',
    area: 'Gera Woreda',
    summary:
      'Explore the Afromontane Belete-Gera rainforest reserve and inquire locally in Chira about visiting Wara Cave, Fincadeda Waterfalls, Amushe Waterfall, and Wallaa mineral waters.',
    links: [
      { label: 'Belete-Gera Forest', to: '/destinations/belete-gera-forest' },
      { label: 'Gera Natural Wonders', to: '/destinations/gera-natural-wonders' },
    ],
  },
  {
    title: '5. Gomma Coffee & Nature Tour',
    area: 'Gomma & Agaro',
    summary:
      'Travel northwest via Yebu to Agaro and Gomma’s lush coffee groves, connecting Choche’s wild coffee heritage with Kolombo, Doggajja, and Seemoo waterfalls and the Three Gepha Mountains.',
    links: [
      { label: 'Choche Coffee Heritage', to: '/destinations/choche-coffee-heritage' },
      { label: 'Gomma Waterfalls & Caves', to: '/destinations/gomma-waterfalls-caves' },
    ],
  },
  {
    title: '6. Dedo Nature Exploration',
    area: 'Dedo Woreda',
    summary:
      'Best planned during the October–April dry season to explore Dedo’s highland peaks around Qooraa Mountain (3,058 m), Dungee Lake, local waterfalls, and natural caves with local guidance.',
    links: [
      { label: 'Dungee Lake & Dedo', to: '/destinations/dungee-lake-dedo' },
    ],
  },
]

const TRAVEL_FAQS = [
  {
    question: 'Where is Jimma located in Ethiopia?',
    answer:
      'Jimma is located in the Oromia Region of southwestern Ethiopia, roughly 350 kilometers southwest of Addis Ababa, nestled in lush highlands around 1,780 meters above sea level.',
  },
  {
    question: 'Should I visit only Jimma City or the surrounding Jimma Zone?',
    answer:
      'Both offer distinct experiences. Jimma City combines royal monuments like Abba Jifar Palace with modern spaces like Galma Shanan Gibe and Awetu Riverside Park, while surrounding woredas—such as Gomma, Gera, Seka Chekorsa, Dedo, Manna, and Sokoru—feature waterfalls, rainforests, lakes, caves, and shade-grown coffee communities.',
  },
  {
    question: 'When is the best season to explore waterfalls and rural woredas?',
    answer:
      'District tourism guidance (such as Dedo Woreda Administration) highlights October through April as the optimal dry-season window for clearer trails, lake visits, and rural highland travel, while October–January coincides with coffee harvesting.',
  },
  {
    question: 'Are entrance fees, schedules, and exact GPS coordinates listed for every rural site?',
    answer:
      'Not yet. Where entrance fees, opening hours, or exact trailhead GPS coordinates have not been officially verified, Visit Jimma marks them clearly as needing local confirmation rather than publishing unverified numbers.',
  },
]

function TravelGuide() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <MainLayout>
      <PageHero
        eyebrow="Visitor Planning"
        title="Plan Your Journey Across Jimma Zone"
        description="Practical guidance for reaching Jimma City, navigating surrounding woredas, preparing for highland weather, and pairing cultural and natural destinations."
        image="/images/jimma-avenue.jpg"
        imageAlt="Green street and highland light in Jimma, Ethiopia"
        breadcrumbs={[{ label: 'Travel Guide' }]}
        actions={
          <Button variant="gold" to="/destinations">
            Browse All Destinations
          </Button>
        }
      />

      {/* Core Guidance Pillars */}
      <section className="section-space-sm bg-cream">
        <div className="container-editorial space-y-8">
          <div className="max-w-2xl">
            <p className="text-eyebrow text-coffee mb-2">Essential Guidance</p>
            <h2 className="heading-section">Preparing for Your Visit</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TRAVEL_GUIDANCE.map((item) => {
              const Icon = item.icon
              return (
                <article
                  key={item.title}
                  className="bg-white border border-border rounded-md p-6 space-y-3"
                >
                  <div className="w-10 h-10 rounded-sm bg-cream border border-border flex items-center justify-center text-forest">
                    <Icon className="w-5 h-5 text-coffee" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {item.body}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Six Example Tourism Journeys */}
      <section className="section-space-sm bg-white border-y border-border">
        <div className="container-editorial space-y-8">
          <div className="max-w-3xl">
            <p className="text-eyebrow text-coffee mb-2">Suggested Combinations</p>
            <h2 className="heading-section mb-3">Example Tourism Journeys</h2>
            <p className="body-base text-muted">
              Combine destinations across Jimma City and surrounding woredas
              based on your interests. Always confirm rural travel times and
              local conditions ahead of departure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EXAMPLE_JOURNEYS.map((journey) => (
              <article
                key={journey.title}
                className="p-6 rounded-md bg-cream border border-border flex flex-col justify-between space-y-4"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-coffee">
                    {journey.area}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-ink mt-1 mb-2">
                    {journey.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {journey.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-border/80">
                  {journey.links.map((lnk) => (
                    <Link
                      key={lnk.to}
                      to={lnk.to}
                      className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-sm bg-white border border-border text-forest hover:border-gold transition-colors"
                    >
                      <span>{lnk.label}</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Map & Directions */}
      <section className="section-space-sm bg-cream">
        <div className="container-editorial space-y-6">
          <div className="max-w-2xl">
            <p className="text-eyebrow text-coffee mb-2">Maps &amp; Geography</p>
            <h2 className="heading-section">
              Regional Orientation Across Jimma Zone
            </h2>
          </div>
          <DestinationMap destinations={ALL_DESTINATIONS} zoom={9} />
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section className="section-space-sm bg-white border-t border-border">
        <div className="container-editorial max-w-4xl space-y-6">
          <div className="text-center">
            <p className="text-eyebrow text-coffee mb-2">Visitor FAQ</p>
            <h2 className="heading-section">Frequently Asked Questions</h2>
          </div>

          <div className="divide-y divide-border border border-border rounded-md bg-cream/50">
            {TRAVEL_FAQS.map((faq, index) => {
              const isOpen = openFaq === index
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-cream transition-colors"
                  >
                    <span className="font-serif text-lg font-semibold text-ink">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-coffee shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-muted leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default TravelGuide
