import { Link } from 'react-router-dom'
import Button from '../Button'
import DestinationCard from '../DestinationCard'
import SectionHead from '../SectionHead'
import { ALL_DESTINATIONS } from '../../data/destinations'

const place = (slug) => ALL_DESTINATIONS.find((d) => d.slug === slug)

const GROUPS = [
  {
    title: 'In Jimma City',
    link: { label: 'All of Jimma City', to: '/jimma-city' },
    places: [
      place('abba-jifar-palace'),
      place('coffee-pot-monument'),
      place('jimma-central-market'),
    ],
  },
  {
    title: 'Around the zone',
    link: { label: 'All of Jimma Zone', to: '/jimma-zone' },
    places: [place('seka-waterfalls'), place('jimma-coffee-landscapes'), place('choche-coffee-heritage')],
  },
  {
    title: 'Mountains',
    link: { label: 'All lakes and mountains', to: `/destinations?category=${encodeURIComponent('Lakes and mountains')}` },
    places: [place('mount-maigudo'), place('qooraa-mountain'), place('jiren-mountain')],
  },
]

function PlaceGroups() {
  return (
    <section className="bg-mist">
      <div className="wrap section">
        <SectionHead title="Places to visit" action={<Button variant="outline" to="/destinations">All places</Button>} />
        <div className="space-y-14 lg:space-y-16">
          {GROUPS.map((group) => (
            <div key={group.title}>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-1 border-t border-ink/20 pt-4">
                <h3 className="t-item">{group.title}</h3>
                <Link to={group.link.to} viewTransition className="link inline-flex min-h-11 items-center">{group.link.label}</Link>
              </div>
              <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                {group.places.map((d) => <DestinationCard key={d.slug} destination={d} headingLevel="h4" />)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PlaceGroups
