import MainLayout from '../layouts/MainLayout'
import Hero from '../components/Hero'
import IntroSection from '../components/IntroSection'
import FeaturedDestinations from '../components/FeaturedDestinations'
import ExperiencesSection from '../components/ExperiencesSection'
import CoffeeSection from '../components/CoffeeSection'
import CultureSection from '../components/CultureSection'
import GallerySection from '../components/GallerySection'
import TravelSection from '../components/TravelSection'
import MapPreview from '../components/MapPreview'
import CallToAction from '../components/CallToAction'

/**
 * Visit Jimma Homepage combining all ten editorial tourism sections.
 */
function Home() {
  return (
    <MainLayout transparentNav>
      <Hero />
      <IntroSection />
      <FeaturedDestinations />
      <ExperiencesSection />
      <CoffeeSection />
      <CultureSection />
      <GallerySection />
      <TravelSection />
      <MapPreview />
      <CallToAction />
    </MainLayout>
  )
}

export default Home
