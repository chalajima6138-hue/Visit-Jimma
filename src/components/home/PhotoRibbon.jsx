import Button from '../Button'
import SectionHead from '../SectionHead'
import ImageLightbox from '../ImageLightbox'
import { useLightbox } from '../../hooks/useLightbox'
import { FULL_GALLERY_ITEMS } from '../../data/gallery'

const PICKS = [
  ['g-cup-night', 'aspect-[3/2]'],
  ['g-avenue', 'aspect-[2/3]'],
  ['g-street-life', 'aspect-[5/3]'],
  ['g-arcade', 'aspect-[4/5]'],
  ['g-walkway-below', 'aspect-[3/2]'],
  ['g-monument-night', 'aspect-[2/3]'],
  ['g-botanical', 'aspect-[3/2]'],
]
const ITEMS = PICKS.map(([id, ratio]) => ({ ...FULL_GALLERY_ITEMS.find((item) => item.id === id), ratio }))

/** A sideways strip of street and market photographs. */
function PhotoRibbon() {
  const lightbox = useLightbox(ITEMS)

  return (
    <section className="section overflow-hidden pt-0">
      <div className="wrap">
        <SectionHead title="Seen in Jimma" action={<Button variant="outline" to="/gallery">Open the gallery</Button>} />
      </div>
      <ul className="ribbon" tabIndex={0} aria-label="Photographs from Jimma, scrolls sideways">
        {ITEMS.map((item, index) => (
          <li key={item.id}>
            <button type="button" onClick={() => lightbox.open(index)} className="block text-left">
              <span className={`photo block h-[16rem] md:h-[22rem] ${item.ratio}`}>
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
