import { useEffect, useState } from 'react'
import { api } from '../lib/api'
import { ALL_DESTINATIONS } from '../data/destinations'
import { PLACE_TOURS } from '../data/tours'

let request // one request per page load, shared by every component

/** A 360° picture uploaded in the admin, in the same shape as PLACE_TOURS. */
const fromUpload = (upload) => {
  const place = ALL_DESTINATIONS.find((d) => d.slug === upload.place)
  return {
    id: upload.id,
    places: [upload.place],
    title: upload.title,
    image: place?.image,
    scenes: [{ id: upload.id, label: upload.title, src: upload.src }],
  }
}

/** Every view, or those of one place. Uploaded pictures come first. */
export function useTours(place) {
  const [uploaded, setUploaded] = useState([])

  useEffect(() => {
    let current = true
    request ??= api('/tours').then((data) => data.tours.map(fromUpload)).catch(() => [])
    request.then((tours) => current && setUploaded(tours))
    return () => {
      current = false
    }
  }, [])

  const tours = [...uploaded, ...PLACE_TOURS]
  return place ? tours.filter((tour) => tour.places.includes(place)) : tours
}
