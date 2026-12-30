import { Expand } from 'lucide-react'
import { getImageSource } from '../data/imageSources'

/**
 * Responsive masonry gallery grid displaying captions and image source metadata.
 */
function GalleryGrid({ items, onSelect }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[210px] sm:auto-rows-[220px] gap-4">
      {items.map((item, index) => {
        const attribution = getImageSource(item.src)
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(index)}
            aria-label={`Open full view: ${item.title}`}
            className={`group relative overflow-hidden rounded-md border border-border bg-surface text-left cursor-pointer ${
              item.spanClass || ''
            }`}
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent opacity-65 sm:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300"
            />
            <div className="absolute top-3 right-3 w-8 h-8 rounded-sm bg-white/90 text-forest flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
              <Expand className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:translate-y-2 sm:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 transition-all duration-300">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">
                {item.location}
              </span>
              <p className="font-serif text-base font-semibold leading-snug mt-0.5">
                {item.title}
              </p>
              {attribution && (
                <p className="text-[11px] text-cream/80 mt-0.5 truncate">
                  {attribution.attribution} ({attribution.license})
                </p>
              )}
            </div>
          </button>
        )
      })}
    </div>
  )
}

export default GalleryGrid
