import Button from '../Button'
import ImageLightbox from '../ImageLightbox'
import { useLightbox } from '../../hooks/useLightbox'
import { FULL_GALLERY_ITEMS } from '../../data/gallery'

const PICKS = [
  ['g-palace-doorway', 'aspect-[2/3]'],
  ['g-market-craft', 'aspect-[4/5]'],
  ['g-merkato', 'aspect-[3/2]'],
  ['g-avenue', 'aspect-[2/3]'],
  ['g-street-life', 'aspect-[5/3]'],
  ['g-minaret', 'aspect-[2/3]'],
  ['g-farming', 'aspect-[3/2]'],
]
const ITEMS = PICKS.map(([id, ratio]) => ({ ...FULL_GALLERY_ITEMS.find((item) => item.id === id), ratio }))

/** A sideways strip of street and market photographs. */
function PhotoRibbon() {
  const lightbox = useLightbox(ITEMS)

  return (
    <section className="section overflow-hidden">
      <div className="wrap flex flex-wrap items-end justify-between gap-6">
        <h2 className="t-section">Seen in Jimma</h2>
        <Button variant="outline" to="/gallery">Open the gallery</Button>
      </div>
      <ul className="ribbon mt-12 lg:mt-16" tabIndex={0} aria-label="Photographs from Jimma, scrolls sideways">
        {ITEMS.map((item, index) => (
          <li key={item.id}>
            <button type="button" onClick={() => lightbox.open(index)} className="block text-left">
              <span className={`photo block h-[19rem] md:h-[27rem] ${item.ratio}`}>
                <img src={item.src} alt={item.alt} loading="lazy" />
              </span>
              <span className="mt-3 block font-semibold">{item.title}</span>
            </button>
          </li>
        ))}
      </ul>
      <ImageLightbox {...lightbox.props} />
    </section>
  )
}

export default PhotoRibbon
