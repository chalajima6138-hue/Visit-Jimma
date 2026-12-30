import Button from '../Button'
import DestinationCard from '../DestinationCard'
import { ALL_DESTINATIONS } from '../../data/destinations'

const place = (slug) => ALL_DESTINATIONS.find((d) => d.slug === slug)

const PALACE = {
  ...place('abba-jifar-palace'),
  image: '/images/abba-jifar-doorway.jpg',
  alt: 'Green hills seen through a dark timber doorway at Abba Jifar Palace',
}

function FeaturedPlaces() {
  return (
    <section className="wrap pb-[clamp(5rem,10vw,9.5rem)]">
      <div className="grid gap-x-10 gap-y-14 md:grid-cols-12 lg:gap-x-16 lg:gap-y-24">
        <div className="md:col-span-7 md:col-start-6 md:row-start-1 lg:col-span-8 lg:col-start-5">
          <div className="flex flex-col gap-6 pb-14 lg:flex-row lg:items-end lg:justify-between lg:pb-20">
            <h2 className="t-section max-w-[13ch]">Start with these four places</h2>
            <Button variant="outline" to="/destinations" className="self-start lg:self-auto">All destinations</Button>
          </div>
          <DestinationCard destination={place('lake-boye')} ratio="aspect-[16/9]" />
        </div>
        <DestinationCard destination={PALACE} ratio="aspect-[4/5]" className="md:col-span-5 md:col-start-1 md:row-start-1 lg:col-span-4" />
        <DestinationCard destination={place('jimma-museum')} ratio="aspect-[3/2]" className="md:col-span-7" />
        <DestinationCard destination={place('jimma-central-market')} ratio="aspect-[4/5]" className="md:col-span-5 lg:col-span-4 lg:col-start-9 lg:-mt-10" />
      </div>
    </section>
  )
}

export default FeaturedPlaces
