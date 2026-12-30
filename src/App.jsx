import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Destinations from './pages/Destinations'
import DestinationDetails from './pages/DestinationDetails'
import JimmaCity from './pages/JimmaCity'
import JimmaZone from './pages/JimmaZone'
import AreasDirectory from './pages/AreasDirectory'
import Experiences from './pages/Experiences'
import Culture from './pages/Culture'
import GalleryPage from './pages/GalleryPage'
import TravelGuide from './pages/TravelGuide'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/destinations/areas" element={<AreasDirectory />} />
        <Route path="/destinations/:id" element={<DestinationDetails />} />
        <Route path="/jimma-city" element={<JimmaCity />} />
        <Route path="/jimma-zone" element={<JimmaZone />} />
        <Route path="/experiences" element={<Experiences />} />
        <Route path="/culture" element={<Culture />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/travel-guide" element={<TravelGuide />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
