import { BookOpen, Coffee, Landmark, Music, Sparkles, Utensils } from 'lucide-react'
import MainLayout from '../layouts/MainLayout'
import PageHero from '../components/PageHero'
import Button from '../components/Button'

const GIBE_KINGDOMS = [
  {
    name: 'Kingdom of Jimma',
    note: 'Centered at Jiren and famed for Abba Jifar II, regional commerce, and architectural heritage.',
  },
  {
    name: 'Kingdom of Gomma',
    note: 'Historically rooted in western coffee highlands around today’s Gomma Woreda and Agaro.',
  },
  {
    name: 'Kingdom of Gera',
    note: 'Bordering the lush Afromontane Belete-Gera forest uplands.',
  },
  {
    name: 'Kingdom of Limmu-Ennarea',
    note: 'Northern Gibe state known for historical trade links and highland Limu coffee.',
  },
  {
    name: 'Kingdom of Gumma',
    note: 'Associated with western Jimma Zone heritage and today’s Gumay Woreda.',
  },
]

const CULTURAL_SECTIONS = [
  {
    icon: Sparkles,
    title: 'Oromo Heritage & Community Values',
    body: 'Culture across Jimma is anchored in Oromo values of mutual respect (safuu), neighborly solidarity, and hospitality toward guests. Seasonal gratitude celebrations and community gatherings strengthen generational ties.',
  },
  {
    icon: Landmark,
    title: 'Traditional Clothing & Adornment',
    body: 'Handwoven white cotton garments decorated with vibrant woven borders are worn proudly during celebrations, weddings, and cultural days alongside beaded ornaments and woven accessories.',
  },
  {
    icon: Music,
    title: 'Music, Oral Poetry & Dance',
    body: 'Traditional melodies, rhythmic percussion, and expressive regional dances accompany harvest gatherings, community celebrations, and storytelling across both urban centers and rural woredas.',
  },
  {
    icon: Utensils,
    title: 'Traditional Food & Shared Tables',
    body: 'Meals revolve around communal sharing—combining injera, grain and enset-based dishes, spiced stews, fresh local dairy, and pure forest honey sourced from surrounding highlands.',
  },
  {
    icon: Coffee,
    title: 'The Ethiopian Coffee Ceremony (Buna)',
    body: 'More than refreshment, preparing coffee in a clay jebena—from washing and roasting green beans over charcoal to sharing three unhurried rounds—embodies friendship and dialogue.',
  },
  {
    icon: BookOpen,
    title: 'Religious & Historical Harmony',
    body: 'Jimma’s heritage reflects centuries of peaceful coexistence among Islamic scholarly centers, Ethiopian Orthodox Christian communities, and diverse cultural traditions across southwestern Ethiopia.',
  },
]

function Culture() {
  return (
    <MainLayout>
      <PageHero
        eyebrow="Living Heritage"
        title="Discover the Culture and Heritage of Jimma"
        description="Explore Oromo traditions, the legacy of the five Shanan Gibe kingdoms, traditional attire, culinary hospitality, and living community life."
        image="/images/oromo-culture.jpg"
        imageAlt="Traditional Oromo cultural attire and hospitality in Jimma"
        breadcrumbs={[{ label: 'Culture & Heritage' }]}
        actions={
          <Button variant="gold" to="/destinations/galma-shanan-gibe">
            Explore Galma Shanan Gibe
          </Button>
        }
      />

      {/* Shanan Gibe Historical Legacy */}
      <section className="section-space-sm bg-white border-b border-border">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-eyebrow text-coffee">Shanan Gibe</p>
            <h2 className="heading-section">
              The Kingdom of Jimma &amp; the Five Gibe Kingdoms
            </h2>
            <p className="body-base text-muted">
              During the 19th century, five prominent Oromo monarchies known
              collectively as the <em>Shanan Gibe</em> shaped governance, trade,
              and craftsmanship across the Gibe River basin. Today, that shared
              history is preserved at Abba Jifar Palace, Jimma Museum, and
              honored through the five traditional coffee houses at the Galma
              Shanan Gibe Cultural Centre.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Button variant="primary" to="/destinations/abba-jifar-palace">
                Abba Jifar Palace
              </Button>
              <Button variant="secondary" to="/destinations/jimma-museum">
                Jimma Museum
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {GIBE_KINGDOMS.map((kingdom, idx) => (
              <div
                key={kingdom.name}
                className={`p-5 rounded-md border border-border bg-cream ${
                  idx === 4 ? 'sm:col-span-2' : ''
                }`}
              >
                <span className="text-[11px] font-mono font-semibold text-coffee">
                  0{idx + 1}
                </span>
                <h3 className="font-serif text-lg font-semibold text-ink mt-1 mb-1">
                  {kingdom.name}
                </h3>
                <p className="text-xs sm:text-sm text-muted leading-relaxed">
                  {kingdom.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Six Cultural Pillars */}
      <section className="section-space-sm bg-cream">
        <div className="container-editorial space-y-10">
          <div className="max-w-2xl">
            <p className="text-eyebrow text-coffee mb-2">Cultural Expressions</p>
            <h2 className="heading-section">
              Traditions Shared Across Generations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CULTURAL_SECTIONS.map((item) => {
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

      {/* Visual Heritage Pair */}
      <section className="section-space-sm bg-white border-t border-border">
        <div className="container-editorial grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="aspect-[16/10] rounded-md overflow-hidden border border-border relative">
            <img
              src="/images/jimma-museum.jpg"
              alt="Carved wooden artifacts and woven baskets at Jimma Museum"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-ink/80 to-transparent text-white">
              <p className="font-serif text-lg font-semibold">
                Woodcarving &amp; Basketry Heritage
              </p>
            </div>
          </div>

          <div className="aspect-[16/10] rounded-md overflow-hidden border border-border relative">
            <img
              src="/images/coffee-roasting-pan.jpg"
              alt="Roasting green coffee beans during a traditional ceremony"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-ink/80 to-transparent text-white">
              <p className="font-serif text-lg font-semibold">
                Hospitality Through Buna
              </p>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default Culture
