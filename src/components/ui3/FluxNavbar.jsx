import { useState, useEffect } from 'react'
import { ArrowUpRight, ArrowRight, Menu, X, Mail } from 'lucide-react'

export default function FluxNavbar({ onOpenAudit, onOpenContact }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'What We Offer', href: '#services' },
    { label: 'Our Approach', href: '#approach' },
    { label: 'Work', href: '#work' },
    { label: 'FAQ', href: '#faq' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#121212]/90 backdrop-blur-md border-b border-white/10 py-3.5 shadow-2xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-2.5 text-white group"
            aria-label="Health Craft Media Home"
          >
            <div className="w-8 h-8 rounded-lg bg-[#87E64B] flex items-center justify-center font-black text-[#121212] text-lg tracking-tighter group-hover:scale-105 transition-transform shadow-[0_0_20px_rgba(135,230,75,0.4)]">
              F
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-base tracking-tight text-white flex items-center gap-1.5">
                Health Craft Media
                <span className="w-1.5 h-1.5 rounded-full bg-[#87E64B] animate-pulse"></span>
              </span>
              <span className="text-[9px] uppercase tracking-widest text-[#FFF5ED]/60 font-mono">
                HEALTH & WELLNESS
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#1c1c1c]/80 border border-white/10 px-4 py-1.5 rounded-full backdrop-blur-md">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3.5 py-1.5 text-xs font-medium text-[#FFF5ED]/80 hover:text-[#87E64B] transition-colors rounded-full hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="mailto:growth@healthcraftmedia.com"
              className="hidden xl:flex items-center gap-1.5 text-xs font-mono text-[#FFF5ED]/70 hover:text-[#87E64B] transition-colors px-3 py-1.5"
            >
              <Mail className="w-3.5 h-3.5 text-[#87E64B]" />
              <span>growth@healthcraftmedia.com</span>
            </a>

            <button
              onClick={onOpenAudit}
              className="px-4 py-2 rounded-full border border-white/20 text-[#FFF5ED] hover:border-[#87E64B] hover:text-[#87E64B] text-xs font-semibold transition-all hover:bg-white/5"
            >
              Free Audit
            </button>

            <button
              onClick={onOpenContact}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#87E64B] text-[#121212] hover:bg-[#74FA5F] text-xs font-bold transition-all shadow-[0_0_25px_rgba(135,230,75,0.3)] hover:shadow-[0_0_35px_rgba(135,230,75,0.5)] hover:scale-105"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-white/5 text-white hover:text-[#87E64B] border border-white/10"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[60px] bg-[#141414] border-b border-white/10 px-6 py-6 flex flex-col gap-4 shadow-2xl backdrop-blur-xl">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-[#FFF5ED]/90 hover:text-[#87E64B] transition-colors py-1 border-b border-white/5"
            >
              {link.label}
            </a>
          ))}
          <div className="flex flex-col gap-2.5 pt-4">
            <button
              onClick={() => {
                setMobileMenuOpen(false)
                onOpenAudit()
              }}
              className="w-full py-3 rounded-full border border-white/20 text-[#FFF5ED] font-semibold text-sm hover:border-[#87E64B]"
            >
              Get Free Audit
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false)
                onOpenContact()
              }}
              className="w-full py-3 rounded-full bg-[#87E64B] text-[#121212] font-bold text-sm flex items-center justify-center gap-2"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

