import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Info, MapPin } from 'lucide-react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function createPinIcon(isActive, precision) {
  const isExact = precision === 'exact'
  const size = isActive ? 34 : 26
  const bg = isActive ? '#C5A46D' : isExact ? '#173D2B' : '#795438'
  const dotColor = isActive ? '#173D2B' : '#F7F5EF'

  return L.divIcon({
    className: 'vj-custom-pin',
    html: `<span style="display:flex;align-items:center;justify-content:center;width:${size}px;height:${size}px;border-radius:9999px;background:${bg};border:2.5px solid #FFFFFF;box-shadow:0 4px 12px rgba(23,61,43,0.35);transition:all 0.2s ease;"><span style="width:7px;height:7px;border-radius:9999px;background:${dotColor};"></span></span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -14],
  })
}

/**
 * Interactive regional OpenStreetMap component for Jimma City & Jimma Zone.
 * Distinguishes exact attraction coordinates from approximate town/woreda coordinates.
 */
function DestinationMap({
  destinations = [],
  center = [7.72, 36.75],
  zoom = 10,
  heightClass = 'h-[440px] sm:h-[500px]',
  showCategoryFilter = true,
}) {
  const mapContainerRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const markersLayerRef = useRef(null)
  const markersByIdRef = useRef({})

  const mappedItems = useMemo(
    () => destinations.filter((item) => Array.isArray(item.coordinates)),
    [destinations],
  )

  const categories = useMemo(() => {
    const unique = Array.from(new Set(mappedItems.map((d) => d.category)))
    return ['All', ...unique]
  }, [mappedItems])

  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedSlug, setSelectedSlug] = useState(mappedItems[0]?.slug || null)

  const visibleItems = useMemo(() => {
    if (activeCategory === 'All') return mappedItems
    return mappedItems.filter((item) => item.category === activeCategory)
  }, [mappedItems, activeCategory])

  const selectedItem =
    visibleItems.find((item) => item.slug === selectedSlug) ||
    visibleItems[0] ||
    null

  // Initialize Leaflet map once
  useEffect(() => {
    const container = mapContainerRef.current
    if (!container) return undefined

    const map = L.map(container, {
      center,
      zoom,
      scrollWheelZoom: false,
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map)

    const layerGroup = L.layerGroup().addTo(map)
    mapInstanceRef.current = map
    markersLayerRef.current = layerGroup

    return () => {
      markersByIdRef.current = {}
      map.remove()
      mapInstanceRef.current = null
      markersLayerRef.current = null
    }
  }, [center, zoom])

  // Render markers whenever visibleItems or selectedItem changes
  useEffect(() => {
    const layer = markersLayerRef.current
    if (!layer) return

    layer.clearLayers()
    markersByIdRef.current = {}

    visibleItems.forEach((item) => {
      const isSelected = selectedItem?.slug === item.slug
      const precisionLabel =
        item.coordinatePrecision === 'exact'
          ? 'Verified site coordinates'
          : 'Approximate town/woreda center'

      const marker = L.marker(item.coordinates, {
        icon: createPinIcon(isSelected, item.coordinatePrecision),
        title: item.name,
      })

      const popupHtml = `
        <div style="max-width:230px;">
          <p style="margin:0 0 2px;font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#795438;">
            ${escapeHtml(item.category)} · ${escapeHtml(item.cityOrWoreda || item.location)}
          </p>
          <h4 style="margin:0 0 4px;font-family:'Playfair Display',Georgia,serif;font-size:15px;font-weight:600;color:#173D2B;">
            ${escapeHtml(item.name)}
          </h4>
          <p style="margin:0 0 6px;font-size:12px;line-height:1.45;color:#6B756D;">
            ${escapeHtml(item.shortDescription)}
          </p>
          <p style="margin:0;font-size:10px;color:#244E36;font-weight:600;">
            ${escapeHtml(precisionLabel)}
          </p>
        </div>
      `

      marker.bindPopup(popupHtml, { className: 'vj-leaflet-popup' })
      marker.on('click', () => {
        setSelectedSlug(item.slug)
      })

      marker.addTo(layer)
      markersByIdRef.current[item.slug] = marker
    })
  }, [visibleItems, selectedItem])

  const focusItem = (item) => {
    setSelectedSlug(item.slug)
    const map = mapInstanceRef.current
    const marker = markersByIdRef.current[item.slug]
    if (map && item.coordinates) {
      map.flyTo(item.coordinates, item.coordinatePrecision === 'exact' ? 13 : 11, {
        duration: 0.6,
      })
      if (marker) {
        marker.openPopup()
      }
    }
  }

  return (
    <div className="space-y-4">
      {/* Category Filter + Precision Legend */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        {showCategoryFilter && (
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-sm text-xs font-medium border transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-forest text-white border-forest'
                    : 'bg-white text-ink/80 border-border hover:border-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-4 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-forest inline-block border border-white shadow-xs" />
            <span>Exact Site Coordinates</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-coffee inline-block border border-white shadow-xs" />
            <span>Approximate Woreda / Town Center</span>
          </span>
        </div>
      </div>

      {/* Map + Selected Location Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-8">
          <div
            className={`${heightClass} w-full rounded-md overflow-hidden border border-border bg-surface shadow-xs relative z-0`}
          >
            <div
              ref={mapContainerRef}
              aria-label="Interactive regional map of Jimma City and Jimma Zone"
              className="w-full h-full"
            />
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-4">
          {/* Active Selection Card */}
          {selectedItem && (
            <div className="bg-white border border-border rounded-md p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold uppercase tracking-wider text-coffee">
                  {selectedItem.cityOrWoreda || selectedItem.location}
                </span>
                <span className="px-2 py-0.5 rounded-sm bg-cream text-forest font-medium">
                  {selectedItem.coordinatePrecision === 'exact'
                    ? 'Exact Pin'
                    : 'Area Center'}
                </span>
              </div>
              <h3 className="font-serif text-xl font-semibold text-ink">
                {selectedItem.name}
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                {selectedItem.shortDescription}
              </p>
              <p className="text-xs text-muted font-mono">
                {selectedItem.coordinates[0].toFixed(4)}° N,{' '}
                {selectedItem.coordinates[1].toFixed(4)}° E
              </p>
              <Link
                to={`/destinations/${selectedItem.slug}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-coffee transition-colors pt-1"
              >
                <span>Open Destination Details</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}

          {/* Scrollable List of Mapped Pins */}
          <div className="bg-white border border-border rounded-md p-3 flex-1 max-h-[260px] overflow-y-auto space-y-1.5">
            {visibleItems.map((item) => {
              const active = selectedItem?.slug === item.slug
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => focusItem(item)}
                  className={`w-full text-left px-3 py-2.5 rounded-sm transition-colors flex items-start justify-between gap-2 cursor-pointer ${
                    active
                      ? 'bg-forest text-white'
                      : 'hover:bg-cream text-ink'
                  }`}
                >
                  <div>
                    <p className="text-sm font-medium leading-snug">{item.name}</p>
                    <p
                      className={`text-[11px] ${
                        active ? 'text-cream/80' : 'text-muted'
                      }`}
                    >
                      {item.cityOrWoreda} · {item.category}
                    </p>
                  </div>
                  <MapPin
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      active ? 'text-gold' : 'text-coffee'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              )
            })}
          </div>

          <p className="text-[11px] text-muted flex items-start gap-1.5 px-1">
            <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-coffee" aria-hidden="true" />
            <span>
              Unmapped rural sites (such as Dedo&apos;s lakes/caves) are listed in the
              directory while exact GPS points await local survey.
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}

export default DestinationMap
