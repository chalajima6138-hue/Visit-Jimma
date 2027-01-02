import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import Logo from './Logo'
import { CHECK_BOOKING, NAV_ITEMS } from '../data/navigation'

const inGroup = (item, path) =>
  item.children.some(({ to }) => path === to || path.startsWith(`${to}/`))

/** Site header. White text over the home film, solid white once scrolled. */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [openAt, setOpenAt] = useState(null) // path the mobile menu was opened on
  const [submenu, setSubmenu] = useState(null) // label of the open group
  const navRef = useRef(null)
  const { pathname } = useLocation()

  const isHome = pathname === '/'
  const menuOpen = openAt === pathname

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      setOpenAt(null)
      setSubmenu(null)
    }
    const onPointer = (event) => {
      if (!navRef.current?.contains(event.target)) setSubmenu(null)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointer)
    }
  }, [menuOpen])

  const solid = scrolled || menuOpen || !isHome
  const linkClass = (active) =>
    `inline-flex min-h-11 items-center gap-1 whitespace-nowrap px-2 font-medium xl:px-3 decoration-2 underline-offset-8 hover:underline ${
      active ? `underline ${solid ? 'decoration-cherry' : 'decoration-white'}` : ''
    }`

  return (
    <header
      className={`${isHome ? 'fixed' : 'sticky'} inset-x-0 top-0 z-50 transition-[background-color] duration-300 ${
        solid ? 'bg-white text-ink' : 'on-dark bg-transparent text-white'
      } ${scrolled && !menuOpen ? 'shadow-[0_1px_0_var(--color-line)]' : ''}`}
    >
      <div className="wrap flex h-[4.5rem] items-center justify-between md:h-20">
        <Logo />

        <nav ref={navRef} aria-label="Main" className="hidden items-center lg:flex">
          {NAV_ITEMS.map((item) =>
            item.children ? (
              <div key={item.label} className="relative">
                <button
                  type="button"
                  aria-expanded={submenu === item.label}
                  onClick={() => setSubmenu(submenu === item.label ? null : item.label)}
                  className={linkClass(inGroup(item, pathname))}
                >
                  {item.label}
                  <ChevronDown className={`size-4 transition-transform duration-200 ${submenu === item.label ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                {submenu === item.label && (
                  <ul className="absolute left-0 top-full w-56 rounded-[10px] bg-white py-2 text-ink shadow-[0_18px_50px_-12px_rgb(20_38_27/0.35)]">
                    {item.children.map((sub) => (
                      <li key={sub.to}>
                        <NavLink
                          to={sub.to}
                          end
                          viewTransition
                          onClick={() => setSubmenu(null)}
                          className="block px-5 py-2.5 font-medium hover:bg-mist aria-[current=page]:text-cherry"
                        >
                          {sub.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : item.button ? (
              <NavLink
                key={item.to}
                to={item.to}
                viewTransition
                className={`ml-2 inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-5 xl:ml-3 font-semibold transition-colors duration-200 ${
                  solid ? 'bg-cherry text-white hover:bg-ink' : 'bg-white text-ink hover:bg-cherry hover:text-white'
                }`}
              >
                {item.label}
              </NavLink>
            ) : (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} viewTransition className={({ isActive }) => linkClass(isActive)}>
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setOpenAt(menuOpen ? null : pathname)}
          className="-mr-3 inline-flex min-h-12 items-center gap-2 px-3 font-semibold lg:hidden"
        >
          {menuOpen ? 'Close' : 'Menu'}
          {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" aria-label="Main" className="h-[calc(100svh-4.5rem)] overflow-y-auto bg-white lg:hidden">
          <ul className="wrap grid gap-6 py-6 sm:grid-cols-2">
            {[...NAV_ITEMS, CHECK_BOOKING].map((item) => (
              <li key={item.label} className="border-t border-line pt-4">
                {item.children ? (
                  <>
                    <h2 className="text-2xl">{item.label}</h2>
                    <ul className="mt-1">
                      {item.children.map((sub) => (
                        <li key={sub.to}>
                          <NavLink to={sub.to} end viewTransition onClick={() => setOpenAt(null)} className="flex min-h-11 items-center font-medium text-muted aria-[current=page]:text-cherry">
                            {sub.label}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <NavLink to={item.to} end={item.to === '/'} viewTransition onClick={() => setOpenAt(null)} className="block font-display text-2xl aria-[current=page]:text-cherry">
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

export default Navbar
