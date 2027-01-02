import { useSearchParams } from 'react-router-dom'
import DestinationVisual from './DestinationVisual'
import TourDialog from './TourDialog'

const views = (tour) => {
  const photos = tour.scenes.filter((scene) => !scene.camera).length
  if (!photos) return '3D landscape'
  const count = `${photos} ${photos === 1 ? 'view' : 'views'} in 360°`
  return photos < tour.scenes.length ? `${count} and a 3D landscape` : count
}

/** Pictures that open the views of a place. The open one is in the address, so it can be shared. */
function TourGrid({ tours }) {
  const [params, setParams] = useSearchParams()
  const open = tours.find((tour) => tour.id === params.get('view'))

  return (
    <>
      <ul className={`grid gap-x-6 gap-y-10 sm:grid-cols-2 ${tours.length > 2 ? 'lg:grid-cols-3' : ''}`}>
        {tours.map((tour) => (
          <li key={tour.id}>
            <button
              type="button"
              aria-label={`Open ${tour.title}: ${views(tour)}`}
              onClick={() => setParams({ view: tour.id }, { preventScrollReset: true })}
              className="group block w-full text-left"
            >
              <span className="photo relative block aspect-[4/3] lg:aspect-[3/2]">
                <DestinationVisual
                  image={tour.image}
                  alt=""
                  seed={tour.places[0]}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 grid place-items-center bg-ink/25 transition-colors duration-300 group-hover:bg-ink/10">
                  <span className="grid size-20 place-items-center rounded-full bg-white font-display text-2xl text-ink shadow-[0_10px_30px_-8px_rgb(20_38_27/0.6)] transition-colors duration-200 group-hover:bg-cherry group-hover:text-white">
                    {tour.scenes.every((scene) => scene.camera) ? '3D' : '360°'}
                  </span>
                </span>
              </span>
              <span className="t-item mt-4 block font-display group-hover:text-cherry">{tour.title}</span>
              <span className="mt-1 block text-[0.9375rem] text-muted">{views(tour)}</span>
            </button>
          </li>
        ))}
      </ul>
      {open && (
        <TourDialog key={open.id} tour={open} onClose={() => setParams({}, { replace: true, preventScrollReset: true })} />
      )}
    </>
  )
}

export default TourGrid
