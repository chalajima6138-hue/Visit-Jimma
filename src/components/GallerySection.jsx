import { useCallback, useEffect, useState } from 'react'
import { ArrowRight, Camera, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import Button from './Button'
import { GALLERY_ITEMS } from '../data/gallery'

/**
 * Section Seven: Responsive masonry-inspired photo gallery with full-screen lightbox.
 * Supports mouse controls, keyboard navigation (ArrowLeft, ArrowRight, Escape),
 * and accessible focus management.
 */
function GallerySection() {
  const [activeIndex, setActiveIndex] = useState(null)

  const closeLightbox = useCallback(() => {
    setActiveIndex(null)
  }, [])

  const showPrevious = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
    )
  }, [])

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length,
    )
  }, [])

  useEffect(() => {
    if (activeIndex === null) {
      document.body.style.overflow = ''
      return undefined
    }

    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeLightbox()
      if (event.key === 'ArrowLeft') showPrevious()
      if (event.key === 'ArrowRight') showNext()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeIndex, closeLightbox, showPrevious, showNext])

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null

  return (
    <section id="gallery" className="section-space bg-cream">
      <div className="container-editorial">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-eyebrow text-coffee mb-3">
              <Camera className="w-4 h-4" aria-hidden="true" />
              <span>Photo Gallery</span>
            </div>
            <h2 className="heading-section mb-3">Jimma Through Our Lens</h2>
            <p className="body-base text-muted">
              A curated visual journey through Jimma&apos;s royal landmarks,
              roasting embers, lush wetlands, and vibrant streets. Click any
              photograph to view it full screen.
            </p>
          </div>
          <Button variant="secondary" size="md" to="/gallery" className="shrink-0">
            View Full Gallery
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Masonry-Inspired Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[210px] sm:auto-rows-[220px] gap-4">
          {GALLERY_ITEMS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Open full view: ${item.title}`}
              className={`group relative overflow-hidden rounded-md border border-border bg-surface text-left cursor-pointer ${item.spanClass}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent opacity-60 sm:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300"
              />
              <div className="absolute top-3 right-3 w-8 h-8 rounded-sm bg-white/90 text-forest flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                <Expand className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:translate-y-2 sm:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 transition-all duration-300">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                  {item.category} · {item.location}
                </span>
                <p className="font-serif text-base font-semibold leading-snug mt-0.5">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Full-Screen Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-ink/92 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-w-5xl w-full flex flex-col items-center"
          >
            {/* Top Bar */}
            <div className="w-full flex items-center justify-between text-cream mb-3 px-1">
              <div className="text-xs uppercase tracking-[0.18em] text-gold font-semibold">
                {activeIndex + 1} / {GALLERY_ITEMS.length} · {activeItem.category}
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery preview"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors cursor-pointer"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Image Frame */}
            <div className="relative w-full bg-ink rounded-md overflow-hidden border border-white/15 flex items-center justify-center">
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="max-h-[72vh] w-auto max-w-full object-contain"
              />

              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous photograph"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-forest/85 hover:bg-forest text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photograph"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-forest/85 hover:bg-forest text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Caption */}
            <div className="w-full mt-4 text-center text-cream">
              <h3 className="font-serif text-xl font-semibold text-white">
                {activeItem.title}
              </h3>
              <p className="text-sm text-cream/75 mt-1">{activeItem.alt}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default GallerySection
