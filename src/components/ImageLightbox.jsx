import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { getImageSource } from '../data/imageSources'

const ICON_BUTTON =
  'inline-flex size-12 items-center justify-center rounded-full border border-white/50 text-white transition-colors hover:bg-white hover:text-ink'

/** Full-screen photo viewer. Arrow keys move, Escape or a click outside closes. */
function ImageLightbox({ items, activeIndex, onClose, onPrev, onNext }) {
  const dialogRef = useRef(null)
  const item = activeIndex === null ? null : items[activeIndex]
  const open = Boolean(item)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!open || !dialog) return undefined
    const opener = document.activeElement
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = ''
      opener?.focus({ preventScroll: true })
    }
  }, [open])

  if (!item) return null
  const credit = getImageSource(item.src)

  return (
    <dialog
      ref={dialogRef}
      aria-label={item.title}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') onPrev()
        if (event.key === 'ArrowRight') onNext()
      }}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className="on-dark m-0 h-dvh max-h-none w-screen max-w-none bg-ink text-white backdrop:bg-ink"
    >
      <div className="flex h-full flex-col p-4 md:p-8">
        <div className="flex justify-end">
          <button type="button" onClick={onClose} aria-label="Close photo" className={ICON_BUTTON}>
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="flex min-h-0 flex-1 items-center justify-center py-4">
          <img key={item.src} src={item.src} alt={item.alt} className="max-h-full max-w-full object-contain" />
        </div>
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="t-item font-display">{item.title}</p>
            <p className="mt-1 text-[0.9375rem] text-white/80">
              {item.location}
              {credit && (
                <>
                  {'. Photo: '}
                  {credit.sourceUrl.startsWith('http') ? (
                    <a href={credit.sourceUrl} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-white">
                      {credit.attribution}
                    </a>
                  ) : (
                    credit.attribution
                  )}
                  , {credit.license}
                </>
              )}
            </p>
          </div>
          {items.length > 1 && (
            <div className="flex shrink-0 items-center gap-2">
              <span className="mr-2 hidden tabular-nums text-white/80 sm:inline">
                {activeIndex + 1} of {items.length}
              </span>
              <button type="button" onClick={onPrev} aria-label="Previous photo" className={ICON_BUTTON}>
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button type="button" onClick={onNext} aria-label="Next photo" className={ICON_BUTTON}>
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </dialog>
  )
}

export default ImageLightbox
