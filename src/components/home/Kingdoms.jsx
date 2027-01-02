import KingdomList from '../KingdomList'
import SectionHead from '../SectionHead'

const PICTURES = [
  {
    image: '/images/history/gibe-map-1887.jpg',
    alt: 'Old printed map with Guma, Limmu, Ghera and Gimma marked west of the Gibe river',
    caption: 'An Italian map from 1887. Look for Guma, Limmu, Ghera and Gimma.',
    span: 'md:col-span-7',
  },
  {
    image: '/images/history/abba-jifar-ii-and-queen.jpg',
    alt: 'The king in white and the queen sitting on a raised couch, with a guest in a dark suit beside them',
    caption: 'Abba Jifar II and Queen Genne Limmiti with a German visitor, 1905.',
    span: 'md:col-span-5',
  },
]

/** A short history of the region on the home page. */
function Kingdoms() {
  return (
    <section className="wrap section">
      <SectionHead
        title="The five kingdoms of Jimma"
        text="Two hundred years ago, five Oromo kingdoms grew up around the Gibe river. People call them the Shanan Gibe."
      />
      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
        <figure className="max-w-[21rem] lg:col-span-4 lg:max-w-none">
          <div className="photo aspect-[4/5]">
            <img src="/images/history/abba-jifar-ii.jpg" alt="King Abba Jifar II seated in a dark cloak with a light border" loading="lazy" style={{ objectPosition: '50% 0%' }} />
          </div>
          <figcaption className="mt-3 text-[0.9375rem] text-muted">Abba Jifar II, who became king of Jimma in 1878.</figcaption>
        </figure>
        <KingdomList className="lg:col-span-8" />
      </div>
      <div className="mt-10 grid gap-x-6 gap-y-8 md:mt-14 md:grid-cols-12">
        {PICTURES.map(({ image, alt, caption, span }) => (
          <figure key={image} className={span}>
            <div className="photo h-60 sm:h-80 lg:h-[23rem]"><img src={image} alt={alt} loading="lazy" /></div>
            <figcaption className="mt-3 text-[0.9375rem] text-muted">{caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export default Kingdoms
