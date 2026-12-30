import { Link } from 'react-router-dom'
import Logo from './Logo'
import { FOOTER_HIGHLIGHTS, NAV_ITEMS } from '../data/navigation'

function LinkList({ title, items }) {
  return (
    <div>
      <h2 className="font-sans font-semibold">{title}</h2>
      <ul className="mt-3">
        {items.map((item) => (
          <li key={item.to}>
            <Link to={item.to} viewTransition className="inline-block py-1.5 text-white/80 underline-offset-4 hover:text-white hover:underline">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Footer() {
  return (
    <footer className="on-dark bg-ink text-white">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-6">
          <Logo />
          <p className="mt-6 max-w-[38ch] leading-relaxed text-white/80">
            An independent guide to Jimma City and the Jimma Zone, in the Oromia
            Region of southwestern Ethiopia.
          </p>
        </div>
        <div className="md:col-span-3"><LinkList title="Explore" items={NAV_ITEMS} /></div>
        <div className="md:col-span-3"><LinkList title="Popular pages" items={FOOTER_HIGHLIGHTS} /></div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 pb-10 text-[0.9375rem] text-white/70">
        <p>© 2026 Visit Jimma. Not an official government site.</p>
        <Link to="/gallery#credits" viewTransition className="underline underline-offset-4 hover:text-white">Photo credits</Link>
      </div>
    </footer>
  )
}

export default Footer
