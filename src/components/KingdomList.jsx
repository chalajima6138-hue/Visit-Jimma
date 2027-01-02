import { Link } from 'react-router-dom'
import { KINGDOMS } from '../data/kingdoms'

function KingdomList({ className = '' }) {
  return (
    <dl className={className}>
      {KINGDOMS.map(({ name, note, visit }) => (
        <div key={name} className="grid gap-x-8 gap-y-1 border-b border-line py-4 first:border-t sm:grid-cols-[minmax(11rem,2fr)_3fr] sm:items-baseline">
          <dt className="font-display text-[clamp(1.5rem,2.2vw,2rem)] leading-tight">{name}</dt>
          <dd className="leading-relaxed text-muted">
            {note}
            {visit && <Link to={visit.to} viewTransition className="link mt-1 block w-fit py-1 text-ink">{visit.label}</Link>}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export default KingdomList
