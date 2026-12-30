import { lazy, Suspense } from 'react'
import Button from '../Button'
import { TRAVEL_PILLARS } from '../../data/homepage'
import { ALL_DESTINATIONS } from '../../data/destinations'

const DestinationMap = lazy(() => import('../DestinationMap'))
const MAP_CLASS = 'h-[24rem] lg:h-full lg:min-h-[38rem]'

function TravelBrief() {
  return (
    <section className="wrap pb-[clamp(5rem,10vw,9.5rem)]">
      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="t-section">Before you come</h2>
          <dl className="mt-10 space-y-7">
            {TRAVEL_PILLARS.map((item) => (
              <div key={item.title}>
                <dt className="t-item font-display">{item.title}</dt>
                <dd className="mt-1.5 max-w-[56ch] leading-relaxed text-muted">{item.description}</dd>
              </div>
            ))}
          </dl>
          <Button to="/travel-guide" className="mt-10">Read the travel guide</Button>
        </div>
        <div className="lg:col-span-7">
          <Suspense fallback={<div className={`rounded-[4px] bg-mist ${MAP_CLASS}`} />}>
            <DestinationMap destinations={ALL_DESTINATIONS} center={[7.76, 36.78]} zoom={10} showList={false} className={MAP_CLASS} />
          </Suspense>
        </div>
      </div>
    </section>
  )
}

export default TravelBrief
