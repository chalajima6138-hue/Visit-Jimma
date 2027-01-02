import { Link } from 'react-router-dom'
import Logo from './Logo'
import { CHECK_BOOKING, NAV_ITEMS } from '../data/navigation'

const GROUPS = NAV_ITEMS.filter((item) => item.children)
const YEAR = new Date().getFullYear()
const SINGLES = [...NAV_ITEMS.filter((item) => !item.children), CHECK_BOOKING]

function Footer() {
  return (
    <footer className="on-dark bg-ink text-white">
      <div className="wrap grid gap-x-10 gap-y-10 py-14 lg:grid-cols-[1.2fr_3fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-[30ch] leading-relaxed text-white/80">Your guide to Jimma City and the Jimma Zone.</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-8 md:grid-cols-3">
          {[...GROUPS, { label: 'Visit Jimma', children: SINGLES }].map((group) => (
            <div key={group.label}>
              <h2 className="font-sans font-semibold">{group.label}</h2>
              <ul className="mt-2">
                {group.children.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} viewTransition className="inline-block py-1.5 text-white/80 underline-offset-4 hover:text-white hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <p className="wrap pb-8 text-[0.9375rem] text-white/70">
        © {YEAR} Visit Jimma. Not an official government site.
      </p>
    </footer>
  )
}

export default Footer
