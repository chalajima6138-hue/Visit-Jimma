import { lazy, Suspense, useState } from 'react'
import Button from './Button'
import DestinationVisual from './DestinationVisual'
import { ALL_DESTINATIONS } from '../data/destinations'

const PanoramaViewer = lazy(() => import('./PanoramaViewer'))

/** A 360° picture. The large file is fetched only after the visitor asks for it. */
function Panorama({ tour, open: startOpen = false, className = '' }) {
  const [open, setOpen] = useState(startOpen)
  const place = ALL_DESTINATIONS.find((d) => d.slug === tour.place)

  return (
    <div className={`on-dark photo relative isolate bg-ink text-white ${className}`}>
      {open ? (
        <Suspense fallback={<p className="grid h-full place-items-center">Opening the view</p>}>
          <PanoramaViewer key={tour.id} tour={tour} />
        </Suspense>
      ) : (
        <>
          <DestinationVisual image={place?.image} alt="" seed={tour.place} className="h-full w-full object-cover" />
          <div className="absolute inset-0 grid place-content-center justify-items-center gap-5 bg-ink/65 p-6 text-center">
            <p className="font-display text-[clamp(1.5rem,3vw,2.5rem)] leading-tight">
              {tour.title}
              {place && <span className="mt-1 block font-sans text-base">{place.name}</span>}
            </p>
            <Button variant="light" onClick={() => setOpen(true)}>Open the 360° view</Button>
          </div>
        </>
      )}
    </div>
  )
}

export default Panorama
