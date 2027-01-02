import { useEffect, useState } from 'react'
import { api } from '../lib/api'
import { ALL_DESTINATIONS } from '../data/destinations'
import { VISIT_OROMIA_TOURS } from '../data/tours'

let request // one request per page load, shared by every component

const withPlace = (tour) => {
  const place = ALL_DESTINATIONS.find((d) => d.slug === tour.place)
  return { ...tour, places: [tour.place], placeName: place?.name, image: place?.image }
}

/** 360° views: the ones uploaded in the admin first, then Visit Oromia's. */
export function useTours(place) {
  const [uploaded, setUploaded] = useState([])

  useEffect(() => {
    let current = true
    request ??= api('/tours').then((data) => data.tours.map(withPlace)).catch(() => [])
    request.then((tours) => current && setUploaded(tours))
    return () => {
      current = false
    }
  }, [])

  const tours = [...uploaded, ...VISIT_OROMIA_TOURS]
  return place ? tours.filter((tour) => tour.places.includes(place)) : tours
}
