import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { EXPERIENCES } from '../data/experiences'

/**
 * Section Four: Curated visitor experiences with varied editorial layouts.
 * Top 2 featured experiences render as split editorial panels;
 * remaining 4 render in a balanced four-column grid.
 */
function ExperiencesSection() {
  const spotlightExperiences = EXPERIENCES.filter((item) => item.featured)
  const gridExperiences = EXPERIENCES.filter((item) => !item.featured)

  return (
    <section id="experiences" className="section-space bg-cream">
      <div className="container-editorial">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-eyebrow text-coffee mb-3">Experiences</p>
          <h2 className="heading-section mb-3">Find Your Experience</h2>
          <p className="body-base text-muted">
            From traditional coffee ceremonies and royal heritage walks to serene
            wetlands and bustling open markets, discover Jimma at your own pace.
          </p>
        </div>

        {/* Spotlight Split Layouts (2 varied panels) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 mb-8">
          {spotlightExperiences.map((exp, idx) => (
            <article
              key={exp.id}
              className="card-editorial overflow-hidden grid grid-cols-1 sm:grid-cols-12 group"
            >
              <Link
                to={exp.to}
                className={`sm:col-span-6 relative block overflow-hidden bg-surface min-h-[240px] ${
                  idx % 2 === 1 ? 'sm:order-2' : ''
                }`}
              >
                <img
                  src={exp.image}
                  alt={exp.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </Link>

              <div className="sm:col-span-6 p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-coffee mb-2">
                    {exp.subtitle}
                  </p>
                  <h3 className="heading-sub text-ink group-hover:text-forest transition-colors mb-3">
                    <Link to={exp.to}>{exp.title}</Link>
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {exp.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-border/80">
                  <Link
                    to={exp.to}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-coffee transition-colors group/link"
                  >
                    <span>Explore Experience</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Compact 4-Column Editorial Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {gridExperiences.map((exp) => (
            <article
              key={exp.id}
              className="card-editorial overflow-hidden flex flex-col group"
            >
              <Link
                to={exp.to}
                className="relative block aspect-[4/3] overflow-hidden bg-surface"
              >
                <img
                  src={exp.image}
                  alt={exp.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent"
                />
              </Link>

              <div className="p-5 flex flex-col flex-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-coffee mb-1.5">
                  {exp.subtitle}
                </p>
                <h3 className="font-serif text-lg font-semibold text-ink group-hover:text-forest transition-colors mb-2">
                  <Link to={exp.to}>{exp.title}</Link>
                </h3>
                <p className="text-sm text-muted leading-relaxed flex-1 mb-4">
                  {exp.description}
                </p>
                <Link
                  to={exp.to}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest hover:text-coffee transition-colors group/link"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ExperiencesSection
