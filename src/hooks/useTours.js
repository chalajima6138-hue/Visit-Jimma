import { useEffect, useState } from 'react'
import { api } from '../lib/api'

let request // one request per page load, shared by every component

/** 360° pictures uploaded in the admin. Empty when the backend is not running. */
export function useTours(place) {
  const [state, setState] = useState({ tours: [], loading: true })

  useEffect(() => {
    let current = true
    request ??= api('/tours').then((data) => data.tours).catch(() => [])
    request.then((tours) => current && setState({ tours, loading: false }))
    return () => {
      current = false
    }
  }, [])

  return place ? { ...state, tours: state.tours.filter((tour) => tour.place === place) } : state
}
