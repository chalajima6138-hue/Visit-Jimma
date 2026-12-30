import { Link } from 'react-router-dom'
import { Compass, Mail, MapPin } from 'lucide-react'
import Logo from './Logo'
import { FOOTER_HIGHLIGHTS, NAV_ITEMS } from '../data/navigation'

const CURRENT_YEAR = new Date().getFullYear()

function Footer() {
  return (
    <footer className="bg-forest text-cream border-t border-gold/20">
      <div className="container-editorial py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="light" showTagline />
            <p className="text-sm text-cream/80 leading-relaxed max-w-sm">
              Explore the history, culture, natural landscapes, and rich coffee
              heritage of Jimma in southwestern Ethiopia.
            </p>
            <div className="pt-2 flex items-center gap-3 text-xs text-gold/90">
              <Compass className="w-4 h-4 shrink-0" />
              <span className="tracking-wide uppercase font-medium">
                Discover the Beauty of Jimma
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-4">
              Explore Platform
            </h2>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-cream/80 hover:text-gold transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Featured Destinations */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-4">
              Highlights
            </h2>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_HIGHLIGHTS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-cream/80 hover:text-gold transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visitor Info Placeholders */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Visitor Inquiries
            </h2>
            <div className="space-y-3 text-sm text-cream/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>Jimma, Oromia Region, Southwestern Ethiopia</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>contact@visitjimma.example (Placeholder)</span>
              </p>
            </div>
            <div className="pt-2">
              <p className="text-xs text-cream/60 mb-2">Follow (Placeholders)</p>
              <div className="flex flex-wrap gap-2 text-xs">
                {['Instagram', 'Facebook', 'YouTube'].map((platform) => (
                  <Link
                    key={platform}
                    to="/contact"
                    className="px-3 py-1.5 rounded-sm border border-white/20 text-cream/85 hover:border-gold hover:text-gold transition-colors"
                  >
                    {platform}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="container-editorial py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/65">
          <p>&copy; {CURRENT_YEAR} Visit Jimma. Independent Digital Tourism Guide.</p>
          <p>Designed with respect for Jimma&apos;s people, culture, and coffee heritage.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
