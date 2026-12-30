import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import Logo from './Logo'
import { NAV_ITEMS } from '../data/navigation'

/**
 * Global responsive navigation bar.
 * Starts transparent when `transparentTop` is true and transitions
 * smoothly to a solid surface on scroll or when the mobile menu opens.
 */
function Navbar({ transparentTop = false }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [openForPath, setOpenForPath] = useState(null)
  const [desktopDropdown, setDesktopDropdown] = useState(null)
  const { pathname } = useLocation()

  const mobileOpen = openForPath === pathname

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu and dropdowns on Escape key and lock body scroll while open
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenForPath(null)
        setDesktopDropdown(null)
      }
    }

    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    } else {
      document.body.style.overflow = ''
      window.addEventListener('keydown', handleKeyDown)
    }

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [mobileOpen])

  const useTransparentStyle = transparentTop && !isScrolled && !mobileOpen

  const headerPositionClass = transparentTop
    ? 'fixed top-0 inset-x-0 z-50'
    : 'sticky top-0 z-50'

  const headerSurfaceClass = useTransparentStyle
    ? 'bg-gradient-to-b from-forest/75 via-forest/40 to-transparent border-b border-white/10'
    : 'bg-white/95 backdrop-blur-md border-b border-border shadow-xs'

  return (
    <header
      className={`${headerPositionClass} ${headerSurfaceClass} transition-all duration-300`}
    >
      <div className="container-editorial flex items-center justify-between h-18 sm:h-20">
        <Logo variant={useTransparentStyle ? 'light' : 'dark'} showTagline />

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 xl:gap-2"
        >
          {NAV_ITEMS.map((item) => {
            const hasChildren = Boolean(item.children?.length)
            const isSubRouteActive =
              hasChildren &&
              (pathname.startsWith('/destinations') ||
                pathname === '/jimma-city' ||
                pathname === '/jimma-zone')

            return (
              <div
                key={item.to}
                className="relative"
                onMouseEnter={() => hasChildren && setDesktopDropdown(item.label)}
                onMouseLeave={() => hasChildren && setDesktopDropdown(null)}
              >
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setDesktopDropdown(null)}
                  className={({ isActive }) => {
                    const active = isActive || isSubRouteActive
                    const base =
                      'relative inline-flex items-center gap-1 px-3 py-2 text-[13px] xl:text-sm font-medium tracking-wide transition-colors duration-200 group'
                    if (useTransparentStyle) {
                      return `${base} ${
                        active ? 'text-gold' : 'text-white/90 hover:text-white'
                      }`
                    }
                    return `${base} ${
                      active
                        ? 'text-forest font-semibold'
                        : 'text-ink/80 hover:text-forest'
                    }`
                  }}
                >
                  {({ isActive }) => {
                    const active = isActive || isSubRouteActive
                    return (
                      <>
                        <span>{item.label}</span>
                        {hasChildren && (
                          <ChevronDown className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                        )}
                        <span
                          aria-hidden="true"
                          className={`absolute left-3 right-3 bottom-1 h-[2px] rounded-full transition-transform duration-300 origin-left ${
                            useTransparentStyle ? 'bg-gold' : 'bg-forest'
                          } ${
                            active
                              ? 'scale-x-100'
                              : 'scale-x-0 group-hover:scale-x-100'
                          }`}
                        />
                      </>
                    )
                  }}
                </NavLink>

                {hasChildren && desktopDropdown === item.label && (
                  <div className="absolute left-0 top-full pt-2 w-56 z-50">
                    <div className="bg-white rounded-md border border-border shadow-lg py-2">
                      {item.children.map((sub) => (
                        <NavLink
                          key={sub.to}
                          to={sub.to}
                          end
                          onClick={() => setDesktopDropdown(null)}
                          className={({ isActive }) =>
                            `block px-4 py-2.5 text-sm transition-colors ${
                              isActive
                                ? 'bg-surface text-forest font-semibold'
                                : 'text-ink/85 hover:bg-cream hover:text-forest'
                            }`
                          }
                        >
                          {sub.label}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() =>
            setOpenForPath((prev) => (prev === pathname ? null : pathname))
          }
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border transition-colors duration-200 cursor-pointer ${
            useTransparentStyle
              ? 'border-white/30 text-white hover:bg-white/10'
              : 'border-border text-forest hover:bg-surface'
          }`}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation-drawer"
        className={`lg:hidden overflow-y-auto transition-all duration-300 bg-white border-b border-border ${
          mobileOpen
            ? 'max-h-[85vh] opacity-100'
            : 'max-h-0 opacity-0 pointer-events-none border-b-0 overflow-hidden'
        }`}
      >
        <nav
          aria-label="Mobile Navigation"
          className="container-editorial py-5 flex flex-col divide-y divide-border/70"
        >
          {NAV_ITEMS.map((item) => (
            <div key={item.to} className="py-1">
              <NavLink
                to={item.to}
                end={item.to === '/'}
                onClick={() => setOpenForPath(null)}
                className={({ isActive }) =>
                  `py-3 px-2 text-base font-medium transition-colors flex items-center justify-between ${
                    isActive
                      ? 'text-forest font-semibold bg-surface/70 rounded-sm'
                      : 'text-ink/85 hover:text-forest'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-gold"
                        aria-hidden="true"
                      />
                    )}
                  </>
                )}
              </NavLink>
              {item.children && (
                <div className="pl-4 pb-2 flex flex-wrap gap-2">
                  {item.children.slice(1).map((sub) => (
                    <Link
                      key={sub.to}
                      to={sub.to}
                      onClick={() => setOpenForPath(null)}
                      className="text-xs px-3 py-1.5 rounded-sm bg-cream border border-border text-forest hover:border-gold"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
