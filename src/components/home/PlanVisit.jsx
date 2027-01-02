import { lazy, Suspense } from 'react'
import Button from '../Button'
import { TRIP_FACTS } from '../../data/homepage'
import { ALL_DESTINATIONS } from '../../data/destinations'

const DestinationMap = lazy(() => import('../DestinationMap'))
const MAP_CLASS = 'h-[22rem] lg:h-[30rem]'

function PlanVisit() {
  return (
    <section className="bg-mist">
      <div className="wrap section grid items-center gap-x-16 gap-y-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <h2 className="t-section">Plan your visit</h2>
        <dl className="mt-6">
          {TRIP_FACTS.map(([term, detail]) => (
            <div key={term} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-ink/15 py-3.5">
              <dt className="font-semibold">{term}</dt>
              <dd className="text-muted">{detail}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/plan-a-trip">Request a trip</Button>
          <Button variant="outline" to="/travel-guide">Travel guide</Button>
        </div>
      </div>
      <div className="lg:col-span-7">
        <Suspense fallback={<div className={`photo ${MAP_CLASS}`} />}>
          <DestinationMap destinations={ALL_DESTINATIONS} center={[7.76, 36.78]} zoom={10} showList={false} className={MAP_CLASS} />
        </Suspense>
      </div>
      </div>
    </section>
  )
}

export default PlanVisit
