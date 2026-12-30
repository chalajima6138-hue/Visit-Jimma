import { useCallback, useMemo, useState } from 'react'
import { Camera, ExternalLink } from 'lucide-react'
import MainLayout from '../layouts/MainLayout'
import PageHero from '../components/PageHero'
import GalleryGrid from '../components/GalleryGrid'
import ImageLightbox from '../components/ImageLightbox'
import Button from '../components/Button'
import { FULL_GALLERY_ITEMS, GALLERY_CATEGORIES } from '../data/gallery'
import { IMAGE_SOURCES } from '../data/imageSources'

function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return FULL_GALLERY_ITEMS
    return FULL_GALLERY_ITEMS.filter((item) =>
      item.categories.includes(selectedCategory),
    )
  }, [selectedCategory])

  const handleClose = useCallback(() => setLightboxIndex(null), [])
  const handlePrev = useCallback(
    () =>
      setLightboxIndex((prev) =>
        prev === null
          ? null
          : (prev - 1 + filteredItems.length) % filteredItems.length,
      ),
    [filteredItems.length],
  )
  const handleNext = useCallback(
    () =>
      setLightboxIndex((prev) =>
        prev === null ? null : (prev + 1) % filteredItems.length,
      ),
    [filteredItems.length],
  )

  const attributionEntries = useMemo(() => Object.values(IMAGE_SOURCES), [])

  return (
    <MainLayout>
      <PageHero
        eyebrow="Visual Archive"
        title="Jimma Through Our Lens"
        description="Explore verified photographs of Jimma City, Abba Jifar Palace, Lake Boye, coffee roasting ceremonies, markets, and surrounding countryside landscapes."
        image="/images/jimma-street-life.jpg"
        imageAlt="Everyday life and sunlit street in Jimma, Ethiopia"
        breadcrumbs={[{ label: 'Gallery' }]}
      />

      <section className="section-space-sm bg-cream">
        <div className="container-editorial space-y-8">
          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {GALLERY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category)
                  setLightboxIndex(null)
                }}
                className={`px-3.5 py-2 rounded-sm text-xs font-medium border transition-colors cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-forest text-white border-forest'
                    : 'bg-white text-ink border-border hover:border-gold'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {filteredItems.length > 0 ? (
            <GalleryGrid items={filteredItems} onSelect={setLightboxIndex} />
          ) : (
            <div className="bg-white border border-border rounded-md p-10 text-center max-w-2xl mx-auto space-y-4">
              <div className="w-12 h-12 rounded-full bg-cream border border-border flex items-center justify-center mx-auto text-coffee">
                <Camera className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="heading-sub">
                Verified {selectedCategory} Photography Pending Licensing
              </h2>
              <p className="text-sm text-muted leading-relaxed">
                To uphold image authenticity across Jimma Zone, we do not
                substitute waterfalls or landscapes from other regions. Licensed
                photographs of {selectedCategory.toLowerCase()} across Seka
                Chekorsa, Gomma, Gera, Dedo, and Sokoru will be added once
                verified local imagery is cleared for publication.
              </p>
              <Button variant="primary" onClick={() => setSelectedCategory('All')}>
                View All Verified Photographs
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Transparent Image Attribution Registry */}
      <section className="section-space-sm bg-white border-t border-border">
        <div className="container-editorial space-y-6">
          <div className="max-w-2xl">
            <p className="text-eyebrow text-coffee mb-2">Source Transparency</p>
            <h2 className="heading-section mb-2">
              Image Attribution &amp; Licensing Registry
            </h2>
            <p className="text-sm text-muted">
              Every photograph published on Visit Jimma includes creator credit,
              license terms, and source reference.
            </p>
          </div>

          <div className="overflow-x-auto border border-border rounded-md">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead className="bg-surface text-forest uppercase text-[11px] tracking-wider">
                <tr>
                  <th className="py-3 px-4 border-b border-border">Subject</th>
                  <th className="py-3 px-4 border-b border-border">File</th>
                  <th className="py-3 px-4 border-b border-border">Creator / Source</th>
                  <th className="py-3 px-4 border-b border-border">License</th>
                  <th className="py-3 px-4 border-b border-border">Reference</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-white">
                {attributionEntries.map((entry) => (
                  <tr key={entry.filename} className="hover:bg-cream/50">
                    <td className="py-2.5 px-4 font-medium text-ink">
                      {entry.destinationName}
                    </td>
                    <td className="py-2.5 px-4 font-mono text-xs text-muted">
                      {entry.filename}
                    </td>
                    <td className="py-2.5 px-4 text-muted">{entry.attribution}</td>
                    <td className="py-2.5 px-4 text-forest font-medium">
                      {entry.license}
                    </td>
                    <td className="py-2.5 px-4">
                      {entry.sourceUrl.startsWith('http') ? (
                        <a
                          href={entry.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-coffee hover:text-forest underline"
                        >
                          <span>Commons</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="text-muted">Editorial</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <ImageLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </MainLayout>
  )
}

export default GalleryPage
