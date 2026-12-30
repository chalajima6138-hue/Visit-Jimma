import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import BackToTop from '../components/BackToTop'

/**
 * Shared layout shell wrapping every page with consistent navigation,
 * automatic scroll reset on route change, back-to-top control, and footer.
 */
function MainLayout({ children, transparentNav = false }) {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  return (
    <div className="min-h-screen flex flex-col bg-cream text-ink">
      <Navbar transparentTop={transparentNav} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}

export default MainLayout
