import { useMemo, useState } from 'react'
import PageHero from '../components/PageHero'
import Chips from '../components/Chips'
import ImageLightbox from '../components/ImageLightbox'
import Button from '../components/Button'
import { useLightbox } from '../hooks/useLightbox'
import { FULL_GALLERY_ITEMS, GALLERY_CATEGORIES } from '../data/gallery'

function GalleryPage() {
  const [category, setCategory] = useState('All')
  const items = useMemo(
    () => FULL_GALLERY_ITEMS.filter((item) => category === 'All' || item.categories.includes(category)),
    [category],
  )
  const lightbox = useLightbox(items)

  return (
    <>
      <PageHero
        title="Photo gallery"
        description="Streets, markets, coffee and hills."
        actions={<Button variant="outline" to="/digital-resources">360° and 3D views</Button>}
        breadcrumbs={[{ label: 'Photo gallery' }]}
      />

      <section className="wrap section-tight">
        <Chips label="Photo category" options={GALLERY_CATEGORIES} value={category} onChange={setCategory} />
        {items.length > 0 ? (
          <ul className="mt-12 columns-1 gap-8 sm:columns-2 lg:columns-3">
            {items.map((item, index) => (
              <li key={item.id} className="mb-10 break-inside-avoid">
                <button type="button" onClick={() => lightbox.open(index)} className="group block w-full text-left">
                  <span className="photo block">
                    <img src={item.src} alt={item.alt} loading="lazy" className="h-auto! transition-transform duration-700 ease-out-expo group-hover:scale-[1.02]" />
                  </span>
                  <span className="mt-3 block font-semibold">{item.title}</span>
                  <span className="block text-[0.9375rem] text-muted">{item.location}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="py-16">
            <h2 className="t-section">Photos coming soon</h2>
            <p className="t-body mt-3 text-muted">If you have one to share, write to us.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={() => setCategory('All')}>Show all photos</Button>
              <Button variant="outline" to="/contact">Contact us</Button>
            </div>
          </div>
        )}
      </section>
      <ImageLightbox {...lightbox.props} />
    </>
  )
}

export default GalleryPage
