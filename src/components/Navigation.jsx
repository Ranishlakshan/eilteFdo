import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container-custom py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="text-2xl font-bold text-gray-900">EliteFdo</div>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 items-center">
          <li><Link to="/" className="text-gray-700 hover:text-blue-600 font-medium transition">Home</Link></li>
          <li><Link to="/services" className="text-gray-700 hover:text-blue-600 font-medium transition">Services</Link></li>
          <li><Link to="/case-studies" className="text-gray-700 hover:text-blue-600 font-medium transition">Case Studies</Link></li>
          <li><Link to="/pricing" className="text-gray-700 hover:text-blue-600 font-medium transition">Pricing</Link></li>
          <li><Link to="/about" className="text-gray-700 hover:text-blue-600 font-medium transition">About</Link></li>
          <li><Link to="/contact" className="btn-primary">Contact</Link></li>
        </ul>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-gray-700"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <ul className="container-custom py-4 flex flex-col gap-4">
            <li><Link to="/" className="text-gray-700 hover:text-blue-600 block py-2">Home</Link></li>
            <li><Link to="/services" className="text-gray-700 hover:text-blue-600 block py-2">Services</Link></li>
            <li><Link to="/case-studies" className="text-gray-700 hover:text-blue-600 block py-2">Case Studies</Link></li>
            <li><Link to="/pricing" className="text-gray-700 hover:text-blue-600 block py-2">Pricing</Link></li>
            <li><Link to="/about" className="text-gray-700 hover:text-blue-600 block py-2">About</Link></li>
            <li><Link to="/contact" className="btn-primary block text-center">Contact</Link></li>
          </ul>
        </div>
      )}
    </nav>
  )
}
