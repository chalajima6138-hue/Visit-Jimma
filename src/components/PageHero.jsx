import { Link } from 'react-router-dom'
import Basketry from './Basketry'
import { SMALL_IMAGES } from '../data/imageSizes'
import { usePageTitle } from '../hooks/usePageTitle'

function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap gap-x-2 text-[0.9375rem] text-muted">
        <li><Link to="/" viewTransition className="hover:text-cherry hover:underline">Home</Link></li>
        {items.map((crumb) => (
          <li key={crumb.label} className="flex gap-2">
            <span aria-hidden="true">/</span>
            {crumb.to ? (
              <Link to={crumb.to} viewTransition className="hover:text-cherry hover:underline">{crumb.label}</Link>
            ) : (
              <span aria-current="page" className="text-ink">{crumb.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

/**
 * Opening of every inner page. Large photographs run the full width; files too
 * small for that sit beside the title at a size they can carry.
 */
function PageHero({ title, description, image, imageAlt = '', breadcrumbs = [], actions, seed, focus = 'center', shared = false }) {
  usePageTitle(title)

  // Long official names drop a size so they stay within a few lines.
  const titleSize = title.length > 30 ? 't-section' : 't-page'
  const beside = image && SMALL_IMAGES.has(image)
  const style = { objectPosition: focus }
  const frame = shared ? { viewTransitionName: 'place-photo' } : undefined

  if (beside) {
    return (
      <header className="wrap grid items-end gap-10 pb-4 pt-10 md:grid-cols-12 md:pt-14">
        <div className="md:col-span-7 lg:col-span-7">
          <Breadcrumbs items={breadcrumbs} />
          <h1 className={titleSize}>{title}</h1>
          <p className="t-lead mt-7 max-w-[54ch] text-muted">{description}</p>
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </div>
        <div className="photo aspect-[4/3] w-full max-w-[34rem] md:col-span-5 md:justify-self-end" style={frame}>
          <img src={image} alt={imageAlt} style={style} />
        </div>
      </header>
    )
  }

  return (
    <header className="pt-8 md:pt-10">
      <div className="wrap">
        <Breadcrumbs items={breadcrumbs} />
        <div className="grid items-start gap-x-10 gap-y-7 lg:grid-cols-12">
          <h1 className={`${titleSize} lg:col-span-7`}>{title}</h1>
          <div className="lg:col-span-5 lg:pt-3">
            {description && <p className="t-lead max-w-[54ch] text-muted">{description}</p>}
            {actions && <div className="mt-6 flex flex-wrap gap-3">{actions}</div>}
          </div>
        </div>
        {(image || seed) && (
          <div className={`photo mt-8 md:mt-10 ${image ? 'aspect-[4/3] md:aspect-[5/2]' : 'aspect-[2/1] md:aspect-[5/1]'}`} style={frame}>
            {image ? <img src={image} alt={imageAlt} fetchPriority="high" style={style} /> : <Basketry seed={seed} />}
          </div>
        )}
      </div>
    </header>
  )
}

export default PageHero
