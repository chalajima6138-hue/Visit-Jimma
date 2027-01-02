import { useEffect, useRef, useState } from 'react'
import { Map, Marker, NavigationControl, setWorkerUrl } from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'

// The height data is read in a worker. Vite moves the library's files, so
// without this address the worker is not found and the ground stays flat.
setWorkerUrl(workerUrl)

// Close-up pictures for towns, and a cloud-free mosaic for the mountains.
const IMAGERY = {
  detailed: {
    tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
    maxzoom: 18,
    attribution: 'Imagery © Esri, Maxar, Earthstar Geographics',
  },
  cloudless: {
    tiles: ['https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg'],
    maxzoom: 14,
    attribution:
      '<a href="https://s2maps.eu" target="_blank" rel="noreferrer">Sentinel-2 cloudless</a> by EOX, contains modified Copernicus Sentinel data 2016 and 2017',
  },
}

const HEIGHTS = {
  type: 'raster-dem',
  tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
  encoding: 'terrarium',
  tileSize: 256,
  maxzoom: 13,
}

const styleFor = (imagery) => ({
  version: 8,
  sources: {
    satellite: { type: 'raster', tileSize: 256, ...IMAGERY[imagery] },
    heights: { ...HEIGHTS, attribution: 'Heights: Mapzen, NASA SRTM' },
    shade: HEIGHTS,
  },
  layers: [
    { id: 'ground', type: 'background', paint: { 'background-color': '#14261b' } },
    {
      id: 'satellite',
      type: 'raster',
      source: 'satellite',
      paint: imagery === 'cloudless' ? { 'raster-brightness-min': 0.08, 'raster-saturation': 0.2 } : {},
    },
    {
      id: 'shade',
      type: 'hillshade',
      source: 'shade',
      paint: {
        'hillshade-exaggeration': imagery === 'cloudless' ? 0.4 : 0.2,
        'hillshade-shadow-color': '#0b1a10',
        'hillshade-highlight-color': '#fff3d6',
        'hillshade-accent-color': '#14261b',
        'hillshade-illumination-direction': 300,
      },
    },
  ],
  terrain: { source: 'heights', exaggeration: 1.5 },
  sky: {
    'sky-color': '#5f9bcc',
    'horizon-color': '#e4edf1',
    'fog-color': '#d5e2e8',
    'sky-horizon-blend': 0.7,
    'horizon-fog-blend': 0.7,
    'fog-ground-blend': 0.55,
  },
})

/** Satellite pictures draped over measured heights. Loaded only when opened. */
function TerrainViewer({ camera, name }) {
  const ref = useRef(null)
  const [failed, setFailed] = useState(() => !document.createElement('canvas').getContext('webgl2'))

  useEffect(() => {
    if (failed) return undefined
    let map
    try {
      const { imagery = 'detailed', ...view } = camera
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches
      map = new Map({
        container: ref.current,
        style: styleFor(imagery),
        ...view,
        bearing: still ? view.bearing : view.bearing - 50,
        minZoom: 9,
        maxZoom: 17.5,
        maxPitch: 78,
        attributionControl: { compact: true },
      })
      map.addControl(new NavigationControl({ visualizePitch: true }), 'bottom-right')

      const label = document.createElement('span')
      label.className = 'rounded-full bg-white px-3.5 py-1.5 font-semibold text-ink shadow-[0_6px_20px_-6px_rgb(20_38_27/0.7)]'
      label.textContent = name
      new Marker({ element: label, anchor: 'bottom', offset: [0, -14] }).setLngLat(view.center).addTo(map)

      // One slow turn towards the place, then it is the visitor's to move.
      if (!still) map.once('load', () => map.easeTo({ bearing: view.bearing, duration: 9000, easing: (t) => 1 - (1 - t) ** 3 }))
    } catch {
      queueMicrotask(() => setFailed(true))
    }
    return () => map?.remove()
  }, [camera, name, failed])

  if (failed) {
    return (
      <p className="grid h-full place-items-center p-6 text-center">
        This device cannot draw 3D landscapes. Try another browser or a newer phone.
      </p>
    )
  }
  return <div ref={ref} role="region" aria-label={`3D landscape: ${name}`} className="h-full w-full font-sans" />
}

export default TerrainViewer
