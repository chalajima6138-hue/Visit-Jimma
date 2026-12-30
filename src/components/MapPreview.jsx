import { useEffect, useRef, useState } from 'react'
import { ArrowRight, MapPin, Navigation } from 'lucide-react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import Button from './Button'
import { FEATURED_DESTINATIONS } from '../data/destinations'

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function createPinIcon(isActive) {
  return L.divIcon({
    className: 'vj-custom-pin',
    html: `<span style="display:flex;align-items:center;justify-content:center;width:${
      isActive ? 34 : 28
    }px;height:${isActive ? 34 : 28}px;border-radius:9999px;background:${
      isActive ? '#C5A46D' : '#173D2B'
    };border:2.5px solid #FFFFFF;box-shadow:0 4px 12px rgba(23,61,43,0.35);transition:all 0.2s ease;"><span style="width:8px;height:8px;border-radius:9999px;background:${
      isActive ? '#173D2B' : '#C5A46D'
    };"></span></span>`,
    iconSize: isActive ? [34, 34] : [28, 28],
    iconAnchor: isActive ? [17, 17] : [14, 14],
    popupAnchor: [0, -16],
  })
}

/**
 * Section Nine: Interactive Leaflet + OpenStreetMap preview of Jimma destinations.
 */
function MapPreview() {
  const mapContainerRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const markersRef = useRef({})
  const [selectedId, setSelectedId] = useState(FEATURED_DESTINATIONS[0].id)

  useEffect(() => {
    const container = mapContainerRef.current
    if (!container) return undefined

    const map = L.map(container, {
      center: [7.681, 36.847],
      zoom: 12,
      scrollWheelZoom: false,
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map)

    FEATURED_DESTINATIONS.forEach((dest, idx) => {
      const marker = L.marker(dest.coordinates, {
        icon: createPinIcon(idx === 0),
        title: dest.name,
      }).addTo(map)

      const popupContent = `
        <div style="max-width:220px;">
          <p style="margin:0 0 2px;font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#795438;">
            ${escapeHtml(dest.category)} · ${escapeHtml(dest.location)}
          </p>
          <h4 style="margin:0 0 6px;font-family:'Playfair Display',Georgia,serif;font-size:15px;font-weight:600;color:#173D2B;">
            ${escapeHtml(dest.name)}
          </h4>
          <p style="margin:0;font-size:12px;line-height:1.45;color:#6B756D;">
            ${escapeHtml(dest.shortDescription)}
          </p>
        </div>
      `

      marker.bindPopup(popupContent, { className: 'vj-leaflet-popup' })
      marker.on('click', () => {
        setSelectedId(dest.id)
      })

      markersRef.current[dest.id] = marker
    })

    mapInstanceRef.current = map

    return () => {
      markersRef.current = {}
      map.remove()
      mapInstanceRef.current = null
    }
  }, [])

  // Update active pin styles cleanly when selection changes
  useEffect(() => {
    Object.entries(markersRef.current).forEach(([id, marker]) => {
      marker.setIcon(createPinIcon(id === selectedId))
    })
  }, [selectedId])

  const handleSelectDestination = (dest) => {
    setSelectedId(dest.id)
    const map = mapInstanceRef.current
    const marker = markersRef.current[dest.id]
    if (map && marker) {
      map.flyTo(dest.coordinates, 13, { duration: 0.65 })
      marker.openPopup()
    }
  }

  return (
    <section id="map-preview" className="section-space bg-cream">
      <div className="container-editorial">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-eyebrow text-coffee mb-3">
              <Navigation className="w-4 h-4" aria-hidden="true" />
              <span>Interactive Map</span>
            </div>
            <h2 className="heading-section mb-3">Explore Jimma on the Map</h2>
            <p className="body-base text-muted">
              Locate Jimma&apos;s royal heritage, museum, wetlands, coffee hills,
              and central market. Select a landmark or click any map pin to read
              its overview.
            </p>
          </div>
          <Button variant="secondary" size="md" to="/destinations" className="shrink-0">
            Explore All Destinations
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Map + Interactive Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-4 space-y-3 order-2 lg:order-1">
            {FEATURED_DESTINATIONS.map((dest) => {
              const isSelected = dest.id === selectedId
              return (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => handleSelectDestination(dest)}
                  className={`w-full text-left p-4 rounded-md border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-forest text-white border-forest shadow-sm'
                      : 'bg-white text-ink border-border hover:border-gold/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span
                        className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${
                          isSelected ? 'text-gold' : 'text-coffee'
                        }`}
                      >
                        {dest.category}
                      </span>
                      <h3
                        className={`font-serif text-base font-semibold mt-0.5 ${
                          isSelected ? 'text-white' : 'text-ink'
                        }`}
                      >
                        {dest.name}
                      </h3>
                    </div>
                    <MapPin
                      className={`w-4 h-4 shrink-0 mt-1 ${
                        isSelected ? 'text-gold' : 'text-muted'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <p
                    className={`text-xs mt-1.5 leading-relaxed ${
                      isSelected ? 'text-cream/80' : 'text-muted'
                    }`}
                  >
                    {dest.location} · {dest.coordinates[0].toFixed(4)}° N,{' '}
                    {dest.coordinates[1].toFixed(4)}° E
                  </p>
                </button>
              )
            })}
          </div>

          <div className="lg:col-span-8 order-1 lg:order-2">
            <div className="h-[380px] sm:h-[460px] w-full rounded-md overflow-hidden border border-border shadow-xs bg-surface relative z-0">
              <div
                ref={mapContainerRef}
                aria-label="Interactive OpenStreetMap of Jimma destinations"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MapPreview
