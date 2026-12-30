import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import Chips from './Chips'

const DEFAULT_CENTER = [7.72, 36.75]

const pinIcon = (exact, active) =>
  L.divIcon({
    className: '',
    html: `<span class="pin" data-exact="${exact}" data-active="${active}"></span>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
    popupAnchor: [0, -14],
  })

/**
 * Map of places. Solid pins mark a confirmed site; hollow pins mark the centre
 * of the town or woreda. `showList` adds the filterable list beside the map.
 */
function DestinationMap({
  destinations,
  center = DEFAULT_CENTER,
  zoom = 10,
  showList = true,
  className = 'h-[26rem] lg:h-[36rem]',
}) {
  const containerRef = useRef(null)
  const mapRef = useRef(null)
  const markersRef = useRef({})
  const navigate = useNavigate()
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState(null)

  const mapped = useMemo(() => destinations.filter((d) => d.coordinates), [destinations])
  const categories = useMemo(() => ['All', ...new Set(mapped.map((d) => d.category))], [mapped])
  const visible = useMemo(
    () => (category === 'All' ? mapped : mapped.filter((d) => d.category === category)),
    [mapped, category],
  )
  const [lat, lng] = center

  useEffect(() => {
    const map = L.map(containerRef.current, { center: [lat, lng], zoom, scrollWheelZoom: false })
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(map)
    mapRef.current = map
    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [lat, lng, zoom])

  useEffect(() => {
    const layer = L.layerGroup().addTo(mapRef.current)
    markersRef.current = {}
    visible.forEach((item) => {
      const popup = document.createElement('div')
      const link = document.createElement('a')
      link.href = `/destinations/${item.slug}`
      link.textContent = item.name
      link.className = 'text-base font-semibold underline underline-offset-4'
      link.addEventListener('click', (event) => {
        event.preventDefault()
        navigate(link.getAttribute('href'))
      })
      const place = document.createElement('div')
      place.textContent = item.location
      place.className = 'mt-1 text-sm text-muted'
      popup.append(link, place)

      markersRef.current[item.slug] = L.marker(item.coordinates, {
        icon: pinIcon(item.coordinatePrecision === 'exact', false),
        title: item.name,
        alt: item.name,
      })
        .bindPopup(popup)
        .on('click', () => setSelected(item.slug))
        .addTo(layer)
    })
    return () => layer.remove()
  }, [visible, navigate, lat, lng, zoom])

  useEffect(() => {
    visible.forEach((item) => {
      const active = item.slug === selected
      const marker = markersRef.current[item.slug]
      marker?.setIcon(pinIcon(item.coordinatePrecision === 'exact', active))
      marker?.setZIndexOffset(active ? 1000 : 0)
    })
  }, [selected, visible])

  const focus = (item) => {
    setSelected(item.slug)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    mapRef.current.flyTo(item.coordinates, item.coordinatePrecision === 'exact' ? 14 : 12, {
      duration: 0.8,
      animate: !reduced,
    })
    markersRef.current[item.slug]?.openPopup()
  }

  const map = (
    <div className={`isolate overflow-hidden rounded-[4px] ${className}`}>
      <div ref={containerRef} role="region" aria-label="Map of places in and around Jimma" className="h-full w-full" />
    </div>
  )

  if (!showList) return map

  return (
    <div>
      <Chips label="Filter the map by category" options={categories} value={category} onChange={setCategory} />
      <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-8">{map}</div>
        <ul className="max-h-[24rem] overflow-y-auto lg:col-span-4 lg:max-h-[36rem]">
          {visible.map((item) => {
            const active = item.slug === selected
            return (
              <li key={item.slug} className="border-b border-line first:border-t">
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => focus(item)}
                  className={`w-full px-2 py-3 text-left transition-colors ${active ? 'text-cherry' : 'hover:bg-mist'}`}
                >
                  <span className="block font-semibold">{item.name}</span>
                  <span className="block text-[0.9375rem] text-muted">{item.location}</span>
                </button>
                {active && (
                  <Link to={`/destinations/${item.slug}`} viewTransition className="link mb-4 ml-2 inline-block">
                    Read about this place
                  </Link>
                )}
              </li>
            )
          })}
        </ul>
      </div>
      <div className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-[0.9375rem] text-muted">
        <span className="flex items-center gap-2"><span className="size-4"><span className="pin" /></span>Exact location</span>
        <span className="flex items-center gap-2"><span className="size-4"><span className="pin" data-exact="false" /></span>Centre of the town or woreda; ask locally for the way</span>
      </div>
    </div>
  )
}

export default DestinationMap
