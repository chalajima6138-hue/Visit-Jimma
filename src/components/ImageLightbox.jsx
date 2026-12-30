import { useEffect } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react'
import { getImageSource } from '../data/imageSources'

/**
 * Reusable full-screen lightbox supporting keyboard navigation and source attribution.
 */
function ImageLightbox({ items, activeIndex, onClose, onPrev, onNext }) {
  useEffect(() => {
    if (activeIndex === null) {
      document.body.style.overflow = ''
      return undefined
    }

    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onPrev()
      if (event.key === 'ArrowRight') onNext()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeIndex, onClose, onPrev, onNext])

  if (activeIndex === null || !items[activeIndex]) return null

  const activeItem = items[activeIndex]
  const attribution = getImageSource(activeItem.src)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.title || activeItem.alt}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-ink/92 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative max-w-5xl w-full flex flex-col items-center"
      >
        {/* Top Bar */}
        <div className="w-full flex items-center justify-between text-cream mb-3 px-1">
          <div className="text-xs uppercase tracking-[0.18em] text-gold font-semibold">
            {activeIndex + 1} / {items.length}
            {activeItem.location ? ` · ${activeItem.location}` : ''}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors cursor-pointer"
          >
            <span>Close</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Image Display */}
        <div className="relative w-full bg-ink rounded-md overflow-hidden border border-white/15 flex items-center justify-center">
          <img
            src={activeItem.src}
            alt={activeItem.alt}
            className="max-h-[70vh] w-auto max-w-full object-contain"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous photograph"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-forest/85 hover:bg-forest text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={onNext}
                aria-label="Next photograph"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-forest/85 hover:bg-forest text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Caption & Attribution */}
        <div className="w-full mt-4 text-center text-cream space-y-1">
          {activeItem.title && (
            <h3 className="font-serif text-xl font-semibold text-white">
              {activeItem.title}
            </h3>
          )}
          <p className="text-sm text-cream/80">{activeItem.alt}</p>
          {attribution && (
            <p className="text-xs text-gold/90 pt-1">
              Credit: {attribution.attribution} · {attribution.license}
              {attribution.sourceUrl.startsWith('http') && (
                <>
                  {' '}
                  ·{' '}
                  <a
                    href={attribution.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 underline hover:text-white"
                  >
                    <span>Source</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </>
              )}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default ImageLightbox
