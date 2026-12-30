import { useEffect, useRef, useState } from 'react'
import Button from '../Button'
import { COFFEE_STAGES } from '../../data/homepage'

/** Tree to cup. The photograph changes as each stage reaches mid-screen. */
function CoffeeStory() {
  const [active, setActive] = useState(0)
  const stagesRef = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number(entry.target.dataset.index))
        })
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    stagesRef.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="on-dark bg-cherry text-white">
      <div className="wrap section grid gap-x-16 lg:grid-cols-12">
        <div className="hidden lg:col-span-7 lg:block">
          <div className="sticky top-28 h-[calc(100svh-9rem)] max-h-[52rem]">
            {COFFEE_STAGES.map((stage, index) => (
              <div key={stage.title} data-shown={index <= active} className="coffee-frame photo absolute inset-0 bg-cherry-deep">
                <img src={stage.image} alt={stage.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <h2 className="t-page">From the tree to the cup</h2>
          <p className="t-lead mt-7 max-w-[46ch] text-blush">
            Southwestern Ethiopia is part of the natural home of Arabica coffee.
            Around Jimma, one family can grow it, roast it and pour it.
          </p>
          <ol className="mt-16 lg:mt-0">
            {COFFEE_STAGES.map((stage, index) => (
              <li
                key={stage.title}
                data-index={index}
                ref={(el) => {
                  stagesRef.current[index] = el
                }}
                className="pb-14 lg:flex lg:min-h-[78svh] lg:flex-col lg:justify-center lg:pb-0"
              >
                <div className="photo mb-6 aspect-[4/3] lg:hidden">
                  <img src={stage.image} alt={stage.alt} loading="lazy" />
                </div>
                <h3 className="t-section">{stage.title}</h3>
                <p className="t-lead mt-4 max-w-[40ch] text-blush">{stage.description}</p>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap gap-3">
            <Button variant="light" to="/experiences">Coffee experiences</Button>
            <Button variant="outlineLight" to="/destinations/jimma-coffee-landscapes">Where it grows</Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CoffeeStory
