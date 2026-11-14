import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="absolute top-0 left-0 right-0 z-40">
      <nav className="h-[105px] max-w-[1280px] w-[calc(100%-52px)] mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#087cf2] to-[#54baff] flex items-center justify-center text-white shadow-lg shadow-[#087cf2]/20">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C8.686 2 6 4.686 6 8C6 11.5 4 14 4 15H20C20 14 18 11.5 18 8C18 4.686 15.314 2 12 2Z" fill="currentColor" opacity="0.9"/>
              <path d="M10 18C10 19.105 10.895 20 12 20C13.105 20 14 19.105 14 18H10Z" fill="currentColor"/>
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-['Manrope'] font-extrabold text-xl tracking-tight text-[#071421] leading-tight">
              branding<span className="text-[#087cf2]">bells</span>
            </span>
            <span className="text-[9px] uppercase tracking-[0.2em] font-extrabold text-[#6e7d8e]">
              Healthcare Growth
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-[12px] font-bold tracking-wider">
          <a
            href="#expertise"
            className="text-[#071421]/65 hover:text-[#087cf2] transition-colors"
          >
            Expertise
          </a>
          <a
            href="#services"
            className="text-[#071421]/65 hover:text-[#087cf2] transition-colors"
          >
            Services
          </a>
          <a
            href="#process"
            className="text-[#071421]/65 hover:text-[#087cf2] transition-colors"
          >
            Process
          </a>
          <a
            href="#insights"
            className="text-[#071421]/65 hover:text-[#087cf2] transition-colors"
          >
            Insights
          </a>
          <a
            href="#contact"
            className="bg-[#071421] text-white px-5 py-3 rounded-full flex items-center gap-2 hover:bg-[#071421]/90 transition shadow-sm group"
          >
            <span>Discuss your growth</span>
            <ArrowUpRight className="w-4 h-4 text-[#54baff] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#071421] hover:bg-slate-100 rounded-lg transition"
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-white flex flex-col justify-center px-8 space-y-6 text-xl font-bold font-['Manrope'] shadow-2xl">
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100"
          >
            <X className="w-6 h-6 text-[#071421]" />
          </button>
          <a
            href="#expertise"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[#071421] hover:text-[#087cf2]"
          >
            Expertise
          </a>
          <a
            href="#services"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[#071421] hover:text-[#087cf2]"
          >
            Services
          </a>
          <a
            href="#process"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[#071421] hover:text-[#087cf2]"
          >
            Process
          </a>
          <a
            href="#insights"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[#071421] hover:text-[#087cf2]"
          >
            Insights
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-flex items-center justify-between bg-[#071421] text-white px-6 py-4 rounded-full mt-4"
          >
            <span>Discuss your growth</span>
            <ArrowUpRight className="w-5 h-5 text-[#54baff]" />
          </a>
        </div>
      )}
    </header>
  )
}

