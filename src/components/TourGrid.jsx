import { lazy, Suspense, useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { X } from 'lucide-react'
import DestinationVisual from './DestinationVisual'

const PanoramaViewer = lazy(() => import('./PanoramaViewer'))

/** Full-screen window with one 360° view. Escape or the close button leaves it. */
function TourDialog({ tour, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    const opener = document.activeElement
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = ''
      opener?.focus({ preventScroll: true })
    }
  }, [])

  return (
    <dialog
      ref={ref}
      aria-label={`360° view: ${tour.title}`}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      className="on-dark m-0 h-dvh max-h-none w-screen max-w-none bg-ink text-white backdrop:bg-ink"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-6 px-5 py-3 md:px-8">
          <p>
            <span className="t-item block font-display">{tour.title}</span>
            <span className="text-[0.9375rem] text-white/80">{tour.placeName}. Drag to look around.</span>
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close 360° view"
            className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-white/50 transition-colors hover:bg-white hover:text-ink"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="min-h-0 flex-1">
          <Suspense fallback={<p className="grid h-full place-items-center">Opening the view</p>}>
            <PanoramaViewer key={tour.id} tour={tour} />
          </Suspense>
        </div>
      </div>
    </dialog>
  )
}

function TourPicture({ tour }) {
  return (
    <>
      <span className="photo relative block aspect-[4/3] lg:aspect-[3/2]">
        <DestinationVisual
          image={tour.image}
          alt=""
          seed={tour.places[0]}
          className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
        />
        <span className="absolute inset-0 grid place-items-center bg-ink/25 transition-colors duration-300 group-hover:bg-ink/10">
          <span className="grid size-20 place-items-center rounded-full bg-white font-display text-2xl text-ink shadow-[0_10px_30px_-8px_rgb(20_38_27/0.6)] transition-colors duration-200 group-hover:bg-cherry group-hover:text-white">
            360°
          </span>
        </span>
      </span>
      <span className="t-item mt-4 block font-display group-hover:text-cherry">{tour.title}</span>
      <span className="mt-1 block text-[0.9375rem] text-muted">{tour.href ? 'Opens on Visit Oromia in a new tab' : tour.placeName}</span>
    </>
  )
}

/** Pictures that open a 360° view. The open view is in the address, so it can be shared. */
function TourGrid({ tours }) {
  const [params, setParams] = useSearchParams()
  const open = tours.find((tour) => !tour.href && tour.id === params.get('view'))

  return (
    <>
      <ul className={`grid gap-x-6 gap-y-10 sm:grid-cols-2 ${tours.length > 2 ? 'lg:grid-cols-3' : ''}`}>
        {tours.map((tour) => (
          <li key={tour.id}>
            {tour.href ? (
              <a href={tour.href} target="_blank" rel="noreferrer" className="group block">
                <TourPicture tour={tour} />
              </a>
            ) : (
              <button
                type="button"
                aria-label={`Open 360° view: ${tour.title}, ${tour.placeName}`}
                onClick={() => setParams({ view: tour.id }, { preventScrollReset: true })}
                className="group block w-full text-left"
              >
                <TourPicture tour={tour} />
              </button>
            )}
          </li>
        ))}
      </ul>
      {open && <TourDialog tour={open} onClose={() => setParams({}, { replace: true, preventScrollReset: true })} />}
    </>
  )
}

export default TourGrid
