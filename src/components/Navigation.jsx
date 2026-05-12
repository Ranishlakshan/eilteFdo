import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const links = [
    ['Home', '/'],
    ['Services', '/services'],
    ['Case Studies', '/case-studies'],
    ['Pricing', '/pricing'],
    ['About', '/about'],
  ]

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#041b16]/90 backdrop-blur-xl">
      <div className="container-custom flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="font-['Space_Grotesk'] text-2xl font-bold tracking-tight text-white">EliteFdo</div>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <li key={href}>
              <Link to={href} className="text-sm font-semibold text-[#d9e8e1] transition hover:text-[#4dd592]">
                {label}
              </Link>
            </li>
          ))}
          <li><Link to="/contact" className="btn-primary">Contact</Link></li>
        </ul>

        <button 
          className="rounded-full border border-white/10 p-2 text-white md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#07241e] md:hidden">
          <ul className="container-custom flex flex-col gap-3 py-4">
            {links.map(([label, href]) => (
              <li key={href}>
                <Link
                  to={href}
                  className="block rounded-2xl border border-white/8 px-4 py-3 text-sm font-semibold text-[#d9e8e1] transition hover:border-[#4dd592]/40 hover:bg-white/5"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li><Link to="/contact" className="btn-primary block text-center">Contact</Link></li>
          </ul>
        </div>
      )}
    </nav>
  )
}
