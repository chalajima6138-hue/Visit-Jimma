import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import Button from '../Button'

const calm = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(navigator.connection?.saveData)

/**
 * Full-screen film of Jimma. Upright screens get the original vertical film,
 * wide screens a version cropped shot by shot. It waits for the visitor to
 * press play when they prefer less motion or are saving data. It opens at 1.5s,
 * on the coffee pot monument, which is also the still image.
 */
function Hero() {
  const video = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [tall] = useState(() => window.matchMedia('(max-aspect-ratio: 1/1)').matches)
  const shape = tall ? 'tall' : 'wide'

  useEffect(() => {
    // Browsers may refuse autoplay; the still image and play button remain.
    if (!calm()) video.current.play().catch(() => {})
  }, [])

  const toggle = () => {
    if (video.current.paused) video.current.play().catch(() => {})
    else video.current.pause()
  }

  return (
    <section className="hero on-dark text-white">
      <video
        ref={video}
        className="hero-film"
        src={`/video/jimma-hero-${shape}.mp4#t=1.5`}
        poster={`/images/hero-poster-${shape}.jpg`}
        muted
        loop
        playsInline
        preload="none"
        aria-label="Short film of Jimma: the coffee pot tower, city streets, the coffee cup monument, waterfalls and coffee being poured"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <div className="hero-shade" />
      <div className="wrap absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 pb-8 md:pb-12">
        <div className="min-w-0 grow">
          <h1 className="hero-word text-cherry-bright">Jimma</h1>
          <p className="t-lead relative mt-4 max-w-[36ch]">
            Coffee forests, a king’s palace and green highlands in southwestern Ethiopia
          </p>
          <div className="hero-actions mt-7 flex max-w-[30rem] flex-col gap-3">
            <Button variant="light" to="/destinations">See the places</Button>
            <Button variant="outlineLight" to="/travel-guide">Plan a trip</Button>
          </div>
        </div>
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? 'Pause the film' : 'Play the film'}
          className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-white/80 bg-ink/40 transition-colors duration-200 hover:bg-white hover:text-ink"
        >
          {playing ? <Pause className="size-5" aria-hidden="true" /> : <Play className="size-5" aria-hidden="true" />}
        </button>
      </div>
    </section>
  )
}

export default Hero
