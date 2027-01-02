import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../Button'
import SectionHead from '../SectionHead'
import { EXPERIENCES } from '../../data/experiences'

/** Things to do as an index of names. Pointing at one brings up its photograph. */
function ExperienceIndex() {
  const [active, setActive] = useState(0)

  return (
    <section className="wrap section">
      <SectionHead title="Things to do" action={<Button variant="outline" to="/experiences">All experiences</Button>} />
      <div className="grid gap-x-16 lg:grid-cols-12">
        <ul className="lg:col-span-7">
          {EXPERIENCES.map((item, index) => (
            <li key={item.id} className="border-b border-line first:border-t">
              <Link
                to={item.to}
                viewTransition
                onPointerEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                className="grid grid-cols-[5.5rem_1fr] items-center gap-5 py-3 transition-colors hover:text-cherry lg:block lg:py-5"
              >
                <span className="photo aspect-square lg:hidden">
                  <img src={item.image} alt="" loading="lazy" />
                </span>
                <span className={`font-display text-[clamp(1.375rem,2.4vw,2.25rem)] leading-tight transition-colors ${index === active ? 'lg:text-cherry' : ''}`}>
                  {item.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="hidden lg:col-span-5 lg:block">
          <div className="photo relative h-full min-h-[26rem]">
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
