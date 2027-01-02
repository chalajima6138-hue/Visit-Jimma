import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'

const PanoramaViewer = lazy(() => import('./PanoramaViewer'))
const TerrainViewer = lazy(() => import('./TerrainViewer'))

const SLOW_AFTER = 12000

/** A 360° photograph from the Jimma tour, shown inside this site. */
function FrameViewer({ scene, name }) {
  const [state, setState] = useState('opening')

  useEffect(() => {
    if (state !== 'opening') return undefined
    const timer = setTimeout(() => setState('slow'), SLOW_AFTER)
    return () => clearTimeout(timer)
  }, [state])

  return (
    <div className="relative h-full">
      {state !== 'ready' && (
        <p className="absolute inset-0 grid place-content-center gap-3 p-6 text-center" role="status">
          {state === 'slow' ? 'This view is taking long to open. Check your connection.' : 'Opening the view'}
          {state === 'slow' && (
            <a href={scene.frame} target="_blank" rel="noreferrer" className="link">Open it in a new tab</a>
          )}
        </p>
      )}
      <iframe
        src={scene.frame}
        title={`360° view: ${name}, ${scene.label}`}
        allow="fullscreen; accelerometer; gyroscope; xr-spatial-tracking"
        sandbox="allow-scripts allow-same-origin allow-pointer-lock"
        referrerPolicy="no-referrer"
        onLoad={() => setState('ready')}
        className={`relative h-full w-full transition-opacity duration-500 ${state === 'ready' ? '' : 'pointer-events-none opacity-0'}`}
      />
    </div>
  )
}

function SceneView({ scene, tour }) {
  if (scene.frame) return <FrameViewer scene={scene} name={tour.title} />
  return (
    <Suspense fallback={<p className="grid h-full place-items-center">Opening the view</p>}>
      {scene.camera ? (
        <TerrainViewer camera={scene.camera} name={tour.title} />
      ) : (
        <PanoramaViewer tour={{ title: tour.title, src: scene.src }} />
      )}
    </Suspense>
  )
}

/** Full-screen window with the views of one place. Escape or the close button leaves it. */
function TourDialog({ tour, onClose }) {
  const ref = useRef(null)
  const [scene, setScene] = useState(tour.scenes[0])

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
      aria-label={`Views of ${tour.title}`}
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
            <span className="text-[0.9375rem] text-white/80">
              {scene.camera ? 'Drag to move. Hold the right button, or use two fingers, to turn and tilt.' : 'Drag to look around.'}
            </span>
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close the view"
            className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-white/50 transition-colors hover:bg-white hover:text-ink"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="min-h-0 flex-1">
          <SceneView key={scene.id} scene={scene} tour={tour} />
        </div>
        {tour.scenes.length > 1 && (
          <div role="group" aria-label="Choose a view" className="flex gap-2 overflow-x-auto px-5 py-3 md:px-8">
            {tour.scenes.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item === scene}
                onClick={() => setScene(item)}
                className="min-h-11 shrink-0 rounded-full border border-white/50 px-5 font-medium transition-colors hover:border-white aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-ink"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </dialog>
  )
}

export default TourDialog
