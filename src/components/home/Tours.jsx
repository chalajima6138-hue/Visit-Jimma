import Button from '../Button'
import SectionHead from '../SectionHead'
import TourGrid from '../TourGrid'
import { useTours } from '../../hooks/useTours'

function Tours() {
  const tours = useTours()

  return (
    <section className="wrap section pt-0">
      <SectionHead
        title="See it in 360° and 3D"
        text="Choose a picture to step inside."
        action={tours.length > 3 && <Button variant="outline" to="/digital-resources">All views</Button>}
      />
      <TourGrid tours={tours.slice(0, 3)} />
    </section>
  )
}

export default Tours
