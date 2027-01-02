import PageHero from '../components/PageHero'
import TourGrid from '../components/TourGrid'
import { useTours } from '../hooks/useTours'

function Views360() {
  const tours = useTours()

  return (
    <>
      <PageHero
        title="360° views"
        description="Choose a picture to stand inside the place and look all around you."
        breadcrumbs={[{ label: '360° views' }]}
      />
      <section className="wrap section-tight">
        <TourGrid tours={tours} />
      </section>
    </>
  )
}

export default Views360
