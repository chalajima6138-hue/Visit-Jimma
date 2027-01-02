import { useEffect, useRef, useState } from 'react'
import { Viewer } from '@photo-sphere-viewer/core'
import '@photo-sphere-viewer/core/index.css'

/** The viewer itself. Loaded only when someone opens a 360° picture. */
function PanoramaViewer({ tour }) {
  const ref = useRef(null)
  const [failed, setFailed] = useState(() => !document.createElement('canvas').getContext('webgl2'))

  useEffect(() => {
    if (failed) return undefined
    let viewer
    // One tick later, so React's double mount in development does not start two
    // viewers: cancelling the first download would also cancel the second.
    const start = setTimeout(() => {
      viewer = new Viewer({
        container: ref.current,
        panorama: tour.src,
        navbar: ['zoom', 'move', 'fullscreen'],
        defaultZoomLvl: 20,
        // Leaves the wheel and one-finger swipe to the page.
        mousewheelCtrlKey: true,
        touchmoveTwoFingers: true,
      })
      viewer.addEventListener('panorama-error', () => setFailed(true))
    })
    return () => {
      clearTimeout(start)
      viewer?.destroy()
    }
  }, [tour.src, failed])

  if (failed) {
    return (
      <p className="grid h-full place-items-center bg-ink p-6 text-center text-white">
        This 360° picture could not be opened on this device.
      </p>
    )
  }
  return <div ref={ref} role="region" aria-label={`360° view: ${tour.title}`} className="h-full w-full" />
}

export default PanoramaViewer
