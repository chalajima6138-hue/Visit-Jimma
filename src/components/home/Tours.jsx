import Button from '../Button'
import SectionHead from '../SectionHead'
import TourGrid from '../TourGrid'
import { useTours } from '../../hooks/useTours'

function Tours() {
  const tours = useTours()

  return (
    <section className="wrap section pt-0">
      <SectionHead
        title="Look around in 360°"
        text="Choose a picture to stand inside the place."
        action={tours.length > 3 && <Button variant="outline" to="/360-views">All 360° views</Button>}
      />
      <TourGrid tours={tours.slice(0, 3)} />
    </section>
  )
}

export default Tours
