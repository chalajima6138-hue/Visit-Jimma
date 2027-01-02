import Button from '../components/Button'
import PageHero from '../components/PageHero'
import SectionHead from '../components/SectionHead'
import TourGrid from '../components/TourGrid'
import { useTours } from '../hooks/useTours'

function DigitalResources() {
  const tours = useTours()

  return (
    <>
      <PageHero
        title="Digital resources"
        description="Stand inside Jimma’s places in 360°, and fly over its hills in 3D."
        breadcrumbs={[{ label: 'Digital resources' }]}
        actions={<Button variant="outline" to="/gallery">Photo gallery</Button>}
      />
      <section className="wrap section-tight">
        <SectionHead title="360° and 3D views" text="Choose a picture to open it." />
        <TourGrid tours={tours} />
      </section>
    </>
  )
}

export default DigitalResources
