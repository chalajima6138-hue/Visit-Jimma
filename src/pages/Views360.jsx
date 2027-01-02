import { Link, useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Panorama from '../components/Panorama'
import Button from '../components/Button'
import { useTours } from '../hooks/useTours'
import { ALL_DESTINATIONS } from '../data/destinations'

const placeName = (slug) => ALL_DESTINATIONS.find((d) => d.slug === slug)?.name

function Views360() {
  const { tours, loading } = useTours()
  const [params, setParams] = useSearchParams()
  const chosen = tours.find((tour) => String(tour.id) === params.get('view'))
  const tour = chosen ?? tours[0]

  return (
    <>
      <PageHero
        title="360° views"
        description="Stand in the middle of a place and look all around you."
        breadcrumbs={[{ label: '360° views' }]}
      />
      <section className="wrap section-tight" aria-busy={loading}>
        {loading && <p className="text-muted">Looking for views</p>}
        {!loading && !tour && (
          <div className="rounded-[10px] bg-mist p-7 md:p-12">
            <h2 className="t-section">The first views are on their way</h2>
            <p className="t-lead mt-3 text-muted">Until then, the gallery has photos of the city and the zone.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button to="/gallery">Open the gallery</Button>
              <Button variant="outline" to="/destinations">All places</Button>
            </div>
          </div>
        )}
        {tour && (
          <div className="grid gap-x-10 gap-y-8 lg:grid-cols-12">
            <div className="lg:col-span-9">
              <Panorama key={tour.id} tour={tour} open={Boolean(chosen)} className="h-[70svh] min-h-[22rem]" />
              <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-muted">
                Drag to look around. On a phone, use two fingers.
                <Link to={`/destinations/${tour.place}`} viewTransition className="link text-ink">About {placeName(tour.place)}</Link>
              </p>
            </div>
            <div className="lg:col-span-3">
              <h2 className="t-item">Choose a view</h2>
              <ul className="mt-3">
                {tours.map((item) => (
                  <li key={item.id} className="border-b border-line first:border-t">
                    <button
                      type="button"
                      aria-pressed={item === tour}
                      onClick={() => setParams({ view: item.id }, { replace: true, preventScrollReset: true })}
                      className={`w-full py-3 text-left transition-colors ${item === tour ? 'text-cherry' : 'hover:text-cherry'}`}
                    >
                      <span className="block font-semibold">{item.title}</span>
                      <span className="block text-[0.9375rem] text-muted">{placeName(item.place)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>
    </>
  )
}

export default Views360
