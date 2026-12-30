import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../Button'
import { EXPERIENCES } from '../../data/experiences'

/** Things to do as an index of names. Pointing at one brings up its photograph. */
function ExperienceIndex() {
  const [active, setActive] = useState(0)

  return (
    <section className="wrap section">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="t-section">Things to do</h2>
        <Button variant="outline" to="/experiences">All experiences</Button>
      </div>
      <div className="mt-12 grid gap-x-16 lg:mt-16 lg:grid-cols-12">
        <ul className="lg:col-span-7">
          {EXPERIENCES.map((item, index) => (
            <li key={item.id} className="border-b border-line first:border-t">
              <Link
                to={item.to}
                viewTransition
                onPointerEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                className="grid grid-cols-[5.5rem_1fr] items-center gap-5 py-5 transition-colors hover:text-cherry lg:block lg:py-7"
              >
                <span className="photo aspect-square lg:hidden">
                  <img src={item.image} alt="" loading="lazy" />
                </span>
                <span>
                  <span className={`block font-display text-[clamp(1.5rem,3vw,2.75rem)] leading-tight tracking-[-0.01em] transition-colors ${index === active ? 'lg:text-cherry' : ''}`}>
                    {item.title}
                  </span>
                  <span className="mt-1.5 block max-w-[62ch] text-[0.9375rem] leading-relaxed text-muted lg:text-base">
                    {item.description}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="hidden lg:col-span-5 lg:block">
          <div className="photo sticky top-28 aspect-[4/5]">
            {EXPERIENCES.map((item, index) => (
              <img
                key={item.id}
                src={item.image}
                alt={index === active ? item.alt : ''}
                loading="lazy"
                className={`absolute inset-0 transition-opacity duration-500 ${index === active ? 'opacity-100' : 'opacity-0'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ExperienceIndex
