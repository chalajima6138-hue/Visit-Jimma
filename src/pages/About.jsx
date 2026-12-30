import { Compass, HeartHandshake, Landmark, ShieldAlert, Trees } from 'lucide-react'
import MainLayout from '../layouts/MainLayout'
import PageHero from '../components/PageHero'
import Button from '../components/Button'

const MISSION_PILLARS = [
  {
    icon: Compass,
    title: 'City & Entire Jimma Zone Coverage',
    body: 'Visit Jimma looks beyond city borders to showcase both Jimma City’s historic and modern transformation and the surrounding woredas—Seka Chekorsa, Gera, Gomma, Agaro, Dedo, Manna, Sokoru, Limu, Setema, Sigmo, and beyond.',
  },
  {
    icon: Landmark,
    title: 'Respect for Culture & Heritage',
    body: 'From Oromo traditions and the five historic Gibe kingdoms (Shanan Gibe) to contemporary creative spaces, our storytelling prioritizes factual accuracy and dignity.',
  },
  {
    icon: Trees,
    title: 'Community & Eco-Tourism Vision',
    body: 'Highlighting shade-grown coffee cooperatives, participatory forest conservation in Belete-Gera, local artisans, and small-town hospitality helps tourism benefit local communities.',
  },
  {
    icon: HeartHandshake,
    title: 'Transparent & Verifiable Information',
    body: 'We clearly separate verified details from site facts that need local confirmation—never inventing ticket prices, opening hours, schedules, or unverified photography.',
  },
]

function About() {
  return (
    <MainLayout>
      <PageHero
        eyebrow="About the Platform"
        title="About Visit Jimma"
        description="An independent digital tourism platform dedicated to introducing local and international visitors to Jimma City and the entire Jimma Zone."
        image="/images/jimma-sunset-valley.jpg"
        imageAlt="Golden sunlight over the green valley hills of Jimma, Ethiopia"
        breadcrumbs={[{ label: 'About Us' }]}
        actions={
          <Button variant="gold" to="/destinations">
            Explore Destinations
          </Button>
        }
      />

      <section className="section-space-sm bg-cream">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-eyebrow text-coffee">Our Purpose &amp; Vision</p>
            <h2 className="heading-section">
              Connecting Visitors With Jimma&apos;s Living Story
            </h2>
            <p className="body-base text-muted">
              Jimma is too often summarized by only one or two well-known sites.
              In reality, the region stretches from 19th-century royal palaces
              and newly inaugurated cultural landmarks like Galma Shanan Gibe in
              Jimma City to waterfalls, caves, lakes, rainforests, and wild
              coffee forests across more than twenty surrounding woredas.
            </p>
            <p className="body-base text-muted">
              Visit Jimma brings these places together in one structured,
              searchable digital guide—helping travelers plan meaningful visits
              while honoring local heritage and environment.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button variant="primary" to="/jimma-city">
                Explore Jimma City
              </Button>
              <Button variant="secondary" to="/jimma-zone">
                Explore Jimma Zone
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {MISSION_PILLARS.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="bg-white border border-border rounded-md p-6 space-y-3"
                >
                  <div className="w-10 h-10 rounded-sm bg-cream border border-border flex items-center justify-center text-forest">
                    <Icon className="w-5 h-5 text-coffee" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {item.body}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Independence Notice */}
      <section className="py-12 bg-white border-t border-border">
        <div className="container-editorial max-w-4xl">
          <div className="p-6 sm:p-8 rounded-md bg-surface border border-border flex items-start gap-4">
            <ShieldAlert
              className="w-6 h-6 text-coffee shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-2">
              <h2 className="font-serif text-xl font-semibold text-ink">
                Independent Platform Notice
              </h2>
              <p className="text-sm text-muted leading-relaxed">
                Visit Jimma is an independent digital tourism information project
                and is not an official government portal or municipal tourism
                office. Official administrative announcements, permit rules, and
                local site fees should always be confirmed directly with the
                respective Jimma City or woreda culture and tourism offices.
              </p>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default About
