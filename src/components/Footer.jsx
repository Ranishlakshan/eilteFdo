import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#031611] py-16 text-white">
      <div className="container-custom">
        <div className="mb-10 grid grid-cols-1 gap-10 md:grid-cols-4">
          <div>
            <h3 className="mb-4 font-['Space_Grotesk'] text-2xl font-bold">EliteFdo</h3>
            <p className="max-w-xs text-sm leading-7 text-[#9fb9af]">
              Precision-built websites, application systems, and infrastructure delivery for businesses that need sharper positioning and cleaner execution.
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#4dd592]">Services</h4>
            <ul className="space-y-3 text-sm text-[#9fb9af]">
              <li><Link to="/services" className="hover:text-white transition">Web Applications</Link></li>
              <li><Link to="/services" className="hover:text-white transition">Premium Websites</Link></li>
              <li><Link to="/services" className="hover:text-white transition">Cloud & DevOps</Link></li>
              <li><Link to="/services" className="hover:text-white transition">Security & Integrations</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#4dd592]">Company</h4>
            <ul className="space-y-3 text-sm text-[#9fb9af]">
              <li><Link to="/about" className="hover:text-white transition">About</Link></li>
              <li><Link to="/case-studies" className="hover:text-white transition">Case Studies</Link></li>
              <li><Link to="/pricing" className="hover:text-white transition">Pricing</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#4dd592]">Contact</h4>
            <ul className="space-y-3 text-sm text-[#9fb9af]">
              <li><a href="mailto:hello@elitefdo.com" className="hover:text-white transition">hello@elitefdo.com</a></li>
              <li><a href="tel:+1234567890" className="hover:text-white transition">+1 (234) 567-890</a></li>
              <li><span>Working remotely worldwide</span></li>
              <li><span>Replies within 12-24 hours</span></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-3 border-t border-white/10 pt-8 text-sm text-[#7f9b90] md:flex-row md:items-center md:justify-between">
          <p>&copy; 2026 EliteFdo. Premium engineering for growth-focused businesses.</p>
          <p>Structured pricing. Direct communication. Production-ready delivery.</p>
        </div>
      </div>
    </footer>
  )
}
