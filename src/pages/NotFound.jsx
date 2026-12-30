import Button from '../components/Button'
import Basketry from '../components/Basketry'
import { usePageTitle } from '../hooks/usePageTitle'

function NotFound({
  title = 'This page is not here',
  message = 'The link may be old or mistyped. The destinations page lists every place we cover.',
}) {
  usePageTitle(title)

  return (
    <section className="wrap section-tight grid items-center gap-12 md:grid-cols-2">
      <div>
        <h1 className="t-page">{title}</h1>
        <p className="t-lead mt-6 max-w-[44ch] text-muted">{message}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/destinations">See all destinations</Button>
          <Button variant="outline" to="/">Go to the homepage</Button>
        </div>
      </div>
      <div className="photo aspect-square max-md:aspect-[3/2]"><Basketry seed="not-found" /></div>
    </section>
  )
}

export default NotFound
