import Button from '../Button'
import Panorama from '../Panorama'
import SectionHead from '../SectionHead'
import { useTours } from '../../hooks/useTours'

/** Appears once the first 360° picture has been uploaded. */
function Tours() {
  const { tours } = useTours()
  if (!tours.length) return null

  return (
    <section className="wrap section pt-0">
      <SectionHead
        title="Look around in 360°"
        action={tours.length > 1 && <Button variant="outline" to="/360-views">All {tours.length} views</Button>}
      />
      <Panorama tour={tours[0]} className="h-[24rem] md:h-[34rem]" />
    </section>
  )
}

export default Tours
