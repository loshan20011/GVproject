import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logoImg from '@/imports/WhatsApp_Image_2026-08-06_at_10.38.56_PM.jpeg'

const links = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Anara Residences', to: '/anara-residences' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navBg = (!isHome || scrolled || menuOpen)
    ? 'bg-white shadow-md'
    : 'bg-transparent'

  const textColor = (!isHome || scrolled || menuOpen)
    ? 'text-[#1C1C1C]'
    : 'text-white'

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-18">
        <Link to="/" className="flex items-center gap-3">
          <img src={logoImg} alt="Green Valley Developments" className="h-12 w-auto object-contain" />
        </Link>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className={`text-sm font-medium tracking-wide transition-colors hover:text-[#4A8C1C] ${
                  location.pathname === l.to ? 'text-[#4A8C1C]' : textColor
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          to="/contact"
          className="hidden lg:inline-flex items-center px-5 py-2.5 bg-[#4A8C1C] text-white text-sm font-semibold rounded-sm hover:bg-[#2E5A0F] transition-colors"
        >
          Inquire Now
        </Link>

        {/* Mobile burger */}
        <button
          className={`lg:hidden p-2 ${textColor}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-[#D4CEC4]">
          <ul className="flex flex-col py-4">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  onClick={() => setMenuOpen(false)}
                  className={`block px-6 py-3 text-sm font-medium hover:text-[#4A8C1C] hover:bg-[#F8F6F1] transition-colors ${
                    location.pathname === l.to ? 'text-[#4A8C1C]' : 'text-[#1C1C1C]'
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="px-6 pt-3">
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="block w-full text-center px-5 py-2.5 bg-[#4A8C1C] text-white text-sm font-semibold rounded-sm hover:bg-[#2E5A0F] transition-colors"
              >
                Inquire Now
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  )
}
