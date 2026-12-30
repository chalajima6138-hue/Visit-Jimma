import Hero from '../components/home/Hero'
import Intro from '../components/home/Intro'
import FeaturedPlaces from '../components/home/FeaturedPlaces'
import CoffeeStory from '../components/home/CoffeeStory'
import ExperienceIndex from '../components/home/ExperienceIndex'
import CultureStory from '../components/home/CultureStory'
import PhotoRibbon from '../components/home/PhotoRibbon'
import TravelBrief from '../components/home/TravelBrief'
import Farewell from '../components/home/Farewell'
import { usePageTitle } from '../hooks/usePageTitle'

function Home() {
  usePageTitle()

  return (
    <>
      <Hero />
      <Intro />
      <FeaturedPlaces />
      <CoffeeStory />
      <ExperienceIndex />
      <CultureStory />
      <PhotoRibbon />
      <TravelBrief />
      <Farewell />
    </>
  )
}

export default Home
