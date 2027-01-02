import Hero from '../components/home/Hero'
import PlaceTypes from '../components/home/PlaceTypes'
import PlaceGroups from '../components/home/PlaceGroups'
import Kingdoms from '../components/home/Kingdoms'
import NewHall from '../components/home/NewHall'
import CoffeeBand from '../components/home/CoffeeBand'
import ExperienceIndex from '../components/home/ExperienceIndex'
import Tours from '../components/home/Tours'
import PhotoRibbon from '../components/home/PhotoRibbon'
import PlanVisit from '../components/home/PlanVisit'
import Farewell from '../components/home/Farewell'
import { usePageTitle } from '../hooks/usePageTitle'

function Home() {
  usePageTitle()

  return (
    <>
      <Hero />
      <PlaceTypes />
      <Tours />
      <PlaceGroups />
      <Kingdoms />
      <NewHall />
      <ExperienceIndex />
      <CoffeeBand />
      <PhotoRibbon />
      <PlanVisit />
      <Farewell />
    </>
  )
}

export default Home
