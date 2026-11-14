import { useState } from 'react'
import { Menu, X, Globe, Calendar } from 'lucide-react'
import healthcraftLogo from '../../assets/healthcraft_logo.jpg'

export default function Navbar() {
  const [region, setRegion] = useState('DELHI')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about', active: true },
    { name: 'Case Studies', href: '#why-us' },
    { name: 'Portfolio', href: '#what-we-do' },
    { name: 'Pricing', href: '#network' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ]

  const regions = [
    { code: 'DELHI', label: 'Delhi NCR (HQ)' },
    { code: 'MUMBAI', label: 'Mumbai Office' },
    { code: 'HYD', label: 'Hyderabad Desk' },
    { code: 'BLR', label: 'Bengaluru Hub' },
    { code: 'GLOBAL', label: 'International Desk' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white font-sans border-b border-slate-200 select-none shadow-xs">
      {/* Top Announcement Bar */}
      <div className="bg-[#080d1a] text-white text-[10.5px] sm:text-[11.5px] py-1.5 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-[1700px] mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-slate-300">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#fedb00] animate-ping" />
              <strong className="text-[#fedb00] font-semibold">Health Craft Media:</strong> Hospital Marketing Agency & Patient Acquisition System
            </span>
            <span className="hidden md:inline-block text-slate-600">•</span>
            <span className="hidden md:inline-block text-slate-300">
              Generating 200+ Verified OPD Consultations Per Month
            </span>
          </div>

          <div className="flex items-center gap-5">
            {/* Bureau / Region Selector */}
            <div className="relative flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors cursor-pointer">
              <Globe className="w-3.5 h-3.5 text-[#00b9e4]" />
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="bg-transparent border-none text-[11px] font-semibold text-slate-200 focus:outline-none cursor-pointer"
              >
                {regions.map((r) => (
                  <option key={r.code} value={r.code} className="bg-[#080d1a] text-white">
                    {r.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        
        {/* Exact Health Craft Logo Box */}
        <a href="#about" className="flex items-center gap-3.5 group">
          <div className="w-[54px] h-[54px] rounded-xl bg-white border border-slate-300 shadow-sm flex items-center justify-center p-1.5 overflow-hidden transition-all duration-300 group-hover:scale-105 group-hover:border-[#fedb00] group-hover:shadow-[0_8px_20px_rgba(254,219,0,0.25)]">
            <img
              src={healthcraftLogo}
              alt="Health Craft Media Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-['Space_Grotesk'] font-bold text-[20px] tracking-tight text-[#080d1a] leading-tight">
              Health Craft <span className="text-[#fedb00]">Media</span>
            </span>
          </div>
        </a>

        {/* Center Desktop Navigation Pill */}
        <nav className="hidden xl:flex items-center gap-7 text-[13.5px] font-semibold text-slate-700">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`transition-colors py-1 relative ${
                link.active
                  ? 'text-[#080d1a] font-bold'
                  : 'hover:text-[#00b9e4]'
              }`}
            >
              {link.name}
              {link.active && (
                <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#fedb00] rounded-full" />
              )}
            </a>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#fedb00] hover:bg-[#00b9e4] text-[#030508] text-[12.5px] font-bold tracking-wide uppercase transition-all shadow-sm hover:shadow-[0_0_20px_rgba(0,185,228,0.4)] duration-300"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book Strategy Call</span>
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="xl:hidden p-2 text-slate-800 hover:bg-slate-100 rounded-md"
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-slate-200 px-6 py-6 space-y-4 text-base font-semibold">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-1.5 ${
                link.active ? 'text-[#fedb00]' : 'text-slate-800 hover:text-[#00b9e4]'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-center bg-[#fedb00] text-[#030508] py-3 rounded-full text-sm font-bold uppercase mt-4"
          >
            Book Strategy Call ↗
          </a>
        </div>
      )}
    </header>
  )
}
