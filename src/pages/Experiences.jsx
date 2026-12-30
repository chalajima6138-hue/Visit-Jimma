import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Compass } from 'lucide-react'
import MainLayout from '../layouts/MainLayout'
import PageHero from '../components/PageHero'
import DestinationVisual from '../components/DestinationVisual'
import Button from '../components/Button'
import { ALL_EXPERIENCES } from '../data/experiences'
import { ALL_DESTINATIONS } from '../data/destinations'

function Experiences() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(ALL_EXPERIENCES.map((e) => e.category)))],
    [],
  )

  const visibleExperiences = useMemo(() => {
    if (selectedCategory === 'All') return ALL_EXPERIENCES
    return ALL_EXPERIENCES.filter((item) => item.category === selectedCategory)
  }, [selectedCategory])

  return (
    <MainLayout>
      <PageHero
        eyebrow="Things to Do"
        title="Experience the True Spirit of Jimma"
        description="From shaded coffee farms and traditional clay-pot ceremonies to Afromontane rainforests, waterfalls, and vibrant city markets."
        image="/images/coffee-ceremony-jebena.jpg"
        imageAlt="Traditional Ethiopian coffee ceremony in Jimma"
        breadcrumbs={[{ label: 'Experiences' }]}
        actions={
          <Button variant="gold" to="/travel-guide">
            Plan Your Itinerary
          </Button>
        }
      />

      <section className="section-space-sm bg-cream">
        <div className="container-editorial space-y-8">
          {/* Category Filter Bar */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-sm text-xs font-medium border transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-forest text-white border-forest'
                    : 'bg-white text-ink border-border hover:border-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Alternating Editorial Rows & Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {visibleExperiences.map((exp) => {
              const linkedDestinations = (exp.relatedSlugs || [])
                .map((slug) => ALL_DESTINATIONS.find((d) => d.slug === slug))
                .filter(Boolean)

              return (
                <article
                  key={exp.id}
                  className="card-editorial overflow-hidden grid grid-cols-1 sm:grid-cols-12"
                >
                  <div className="sm:col-span-5 relative min-h-[220px] bg-surface">
                    <DestinationVisual
                      image={exp.image}
                      alt={exp.alt}
                      category={exp.category}
                      locationLabel={exp.category}
                    />
                  </div>

                  <div className="sm:col-span-7 p-6 flex flex-col justify-between space-y-4">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-coffee">
                        {exp.category}
                      </span>
                      <h2 className="heading-sub text-ink mt-1 mb-2">
                        {exp.title}
                      </h2>
                      <p className="text-sm text-muted leading-relaxed">
                        {exp.description}
                      </p>
                    </div>

                    {linkedDestinations.length > 0 && (
                      <div className="pt-3 border-t border-border/80 space-y-2">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-forest flex items-center gap-1.5">
                          <Compass className="w-3.5 h-3.5 text-coffee" aria-hidden="true" />
                          <span>Where to Experience This</span>
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {linkedDestinations.map((dest) => (
                            <Link
                              key={dest.slug}
                              to={`/destinations/${dest.slug}`}
                              className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-sm bg-cream border border-border text-forest hover:border-gold transition-colors"
                            >
                              <span>{dest.name}</span>
                              <ArrowRight className="w-3 h-3" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default Experiences
