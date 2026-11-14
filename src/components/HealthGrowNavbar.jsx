import { useState } from 'react'
import { ChevronDown, ArrowRight, Menu, X } from 'lucide-react'
import healthcraftLogo from '../assets/healthcraft_logo.jpg'

export default function HealthGrowNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="relative z-30 w-full pt-4 px-4 sm:px-8 lg:px-12 bg-white">
      <div className="max-w-[1360px] mx-auto flex items-center justify-between">
        {/* Brand Logo - Health Craft Media */}
        <a href="#home" className="flex items-center gap-3.5 group">
          <div className="w-[50px] h-[50px] rounded-xl bg-white border border-slate-300 shadow-sm flex items-center justify-center p-1.5 overflow-hidden transition-all duration-300 group-hover:scale-105 group-hover:border-[#FEDB00] group-hover:shadow-[0_8px_20px_rgba(254,219,0,0.25)]">
            <img
              src={healthcraftLogo}
              alt="Health Craft Media Logo"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="flex flex-col">
            <span className="font-['Space_Grotesk'] font-bold text-[20px] text-[#0B1B3D] tracking-tight leading-none">
              Health Craft <span className="text-[#FEDB00]">Media</span>
            </span>
            <span className="text-[10px] text-slate-500 font-semibold tracking-normal mt-1">
              Hospital Marketing Agency
            </span>
          </div>
        </a>

        {/* Center Navigation Links */}
        <nav className="hidden lg:flex items-center gap-9 text-[13.5px] font-semibold">
          <a
            href="#home"
            className="text-[#0B1B3D] font-bold relative pb-1 hover:text-[#0B1B3D] transition-colors"
          >
            Home
            <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#FBBF24] rounded-full" />
          </a>

          <div className="flex items-center gap-1 text-[#0B1B3D]/80 hover:text-[#0B1B3D] cursor-pointer transition-colors group">
            <span>Services</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#0B1B3D] transition-transform group-hover:translate-y-0.5" />
          </div>

          <a
            href="#work"
            className="text-[#0B1B3D]/80 hover:text-[#0B1B3D] transition-colors"
          >
            Our Work
          </a>

          <a
            href="#about"
            className="text-[#0B1B3D]/80 hover:text-[#0B1B3D] transition-colors"
          >
            About Us
          </a>

          <a
            href="#testimonials"
            className="text-[#0B1B3D]/80 hover:text-[#0B1B3D] transition-colors"
          >
            Testimonials
          </a>

          <a
            href="#contact"
            className="text-[#0B1B3D]/80 hover:text-[#0B1B3D] transition-colors"
          >
            Contact
          </a>
        </nav>

        {/* Right CTA Button */}
        <div className="hidden sm:block">
          <a
            href="#contact"
            className="bg-[#FBBF24] hover:bg-[#F59E0B] text-[#0B1B3D] font-bold text-[13.5px] px-6 py-2.5 rounded-full inline-flex items-center gap-1.5 shadow-sm hover:shadow transition-all group"
          >
            <span>Get In Touch</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-[#0B1B3D] hover:bg-slate-100 rounded-lg"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-white flex flex-col justify-start overflow-y-auto px-8 pt-20 pb-12 space-y-6 text-xl font-bold font-['Plus_Jakarta_Sans'] shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300">
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 transition-colors"
            aria-label="Close menu"
          >
            <X className="w-6 h-6 text-[#0B1B3D]" />
          </button>
          <a
            href="#home"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[#0B1B3D] flex items-center justify-between"
          >
            <span>Home</span>
            <span className="w-2 h-2 rounded-full bg-[#FBBF24]" />
          </a>
          <a
            href="#services"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[#0B1B3D]/80 hover:text-[#0B1B3D]"
          >
            Services
          </a>
          <a
            href="#work"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[#0B1B3D]/80 hover:text-[#0B1B3D]"
          >
            Our Work
          </a>
          <a
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[#0B1B3D]/80 hover:text-[#0B1B3D]"
          >
            About Us
          </a>
          <a
            href="#testimonials"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[#0B1B3D]/80 hover:text-[#0B1B3D]"
          >
            Testimonials
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[#0B1B3D]/80 hover:text-[#0B1B3D]"
          >
            Contact
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="bg-[#FBBF24] text-[#0B1B3D] text-center py-3.5 rounded-full mt-4"
          >
            Get In Touch →
          </a>
        </div>
      )}
    </header>
  )
}

