import { useState, useEffect, useRef } from 'react'
import {
  ChevronDown,
  ChevronRight,
  ArrowRight,
  Menu,
  X,
  Users,
  User,
  Target,
  Monitor,
  MapPin,
  Share2,
  BarChart2,
  Megaphone,
  PenTool,
  PlaySquare,
  Newspaper,
  Presentation,
  Radio,
  Folder,
  PlayCircle,
  FileText,
  Mountain,
  Stethoscope,
} from 'lucide-react'
import healthcraftLogo from '../assets/healthcraft_logo.jpg'

const ABOUT_ITEMS = [
  {
    title: 'About Health Craft Media',
    subtitle: 'Our story, vision and mission',
    href: '/about',
    page: 'about',
    icon: Users,
    iconBg: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'Founder',
    subtitle: 'Meet Ritesh Sharma',
    href: '#founder',
    page: 'about',
    icon: User,
    iconBg: 'bg-emerald-50 text-emerald-600',
  },
  {
    title: 'Why Healthcare?',
    subtitle: 'Our focus, our expertise',
    href: '#why-healthcare',
    page: 'about',
    icon: Target,
    iconBg: 'bg-rose-50 text-rose-600',
  },
]

const SERVICES_ITEMS = [
  {
    title: 'Web Development',
    subtitle: 'Modern, high-performing websites',
    href: '/web-development',
    page: 'web-development',
    icon: Monitor,
    iconBg: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'Google Business Profile',
    subtitle: 'Improve visibility & get more patients',
    href: '#services',
    icon: MapPin,
    iconBg: 'bg-emerald-50 text-emerald-600',
  },
  {
    title: 'Social Media',
    subtitle: 'Strategy, content & growth',
    href: '#services',
    icon: Share2,
    iconBg: 'bg-purple-50 text-purple-600',
  },
  {
    title: 'SEO / AEO / GEO',
    subtitle: 'Rank higher. Reach further.',
    href: '#services',
    icon: BarChart2,
    iconBg: 'bg-indigo-50 text-indigo-600',
  },
  {
    title: 'Google & Meta Ads',
    subtitle: 'Targeted campaigns for real results',
    href: '#services',
    icon: Megaphone,
    iconBg: 'bg-rose-50 text-rose-600',
  },
  {
    title: 'Graphic Designing',
    subtitle: 'Creatives that communicate',
    href: '#services',
    icon: PenTool,
    iconBg: 'bg-emerald-50 text-emerald-600',
  },
  {
    title: 'YouTube',
    subtitle: 'Video strategy for long-term growth',
    href: '#services',
    icon: PlaySquare,
    iconBg: 'bg-amber-50 text-amber-600',
  },
  {
    title: 'Newspaper / Magazine',
    subtitle: 'Print campaigns that make an impact',
    href: '#services',
    icon: Newspaper,
    iconBg: 'bg-teal-50 text-teal-600',
  },
  {
    title: 'OOH',
    subtitle: 'High visibility. Real reach.',
    href: '#services',
    icon: Presentation,
    iconBg: 'bg-purple-50 text-purple-600',
  },
  {
    title: 'Radio',
    subtitle: 'Trusted. Local. Effective.',
    href: '#services',
    icon: Radio,
    iconBg: 'bg-rose-50 text-rose-600',
  },
]

const EXPLORE_ITEMS = [
  {
    title: 'Who We Work With',
    subtitle: 'Across the healthcare ecosystem',
    href: '#who-we-work-with',
    page: 'explore',
    icon: Users,
    iconBg: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'Our Work',
    subtitle: 'Real projects. Real impact.',
    href: '#our-work',
    page: 'explore',
    icon: Folder,
    iconBg: 'bg-emerald-50 text-emerald-600',
  },
  {
    title: 'Sample Videos',
    subtitle: 'See our creative work',
    href: '#sample-videos',
    page: 'explore',
    icon: PlayCircle,
    iconBg: 'bg-rose-50 text-rose-600',
  },
  {
    title: 'NMC Guidelines',
    subtitle: 'For doctors & hospitals',
    href: '#nmc-guidelines',
    page: 'explore',
    icon: FileText,
    iconBg: 'bg-indigo-50 text-indigo-600',
  },
]

function DropdownList({ items, showArrow = false, onSelect }) {
  return items.map((item) => {
    const Icon = item.icon
    return (
      <a
        key={item.title}
        href={item.href}
        onClick={(e) => onSelect(e, item)}
        className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
      >
        <span
          className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${item.iconBg}`}
        >
          <Icon className="w-[18px] h-[18px]" />
        </span>
        <span className="flex flex-col flex-1 min-w-0">
          <span className="text-[13px] font-bold text-[#0B1B3D] leading-tight">
            {item.title}
          </span>
          <span className="text-[11px] font-medium text-slate-500 leading-snug mt-0.5">
            {item.subtitle}
          </span>
        </span>
        {showArrow && (
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover/item:text-[#0B1B3D] group-hover/item:translate-x-0.5 transition-all shrink-0" />
        )}
      </a>
    )
  })
}

export default function HealthGrowNavbar({ onNavigate, sticky = false }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const [mobileAccordion, setMobileAccordion] = useState(null)
  const navRef = useRef(null)

  const handleLinkClick = (e, itemOrHref, pageOverride) => {
    if (!onNavigate) return
    e.preventDefault()
    setActiveDropdown(null)
    setMobileMenuOpen(false)
    if (typeof itemOrHref === 'object') {
      onNavigate(
        itemOrHref.page || 'home',
        itemOrHref.href && itemOrHref.href.startsWith('#') ? itemOrHref.href : ''
      )
    } else {
      onNavigate(pageOverride || 'home', itemOrHref.startsWith('#') ? itemOrHref : '')
    }
  }

  useEffect(() => {
    function handleOutsideClick(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveDropdown(null)
      }
    }
    function handleEscape(e) {
      if (e.key === 'Escape') {
        setActiveDropdown(null)
        setMobileMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const toggleDropdown = (key) => {
    setActiveDropdown((prev) => (prev === key ? null : key))
  }

  const toggleMobileAccordion = (key) => {
    setMobileAccordion((prev) => (prev === key ? null : key))
  }

  return (
    <header
      className={`${
        sticky ? 'sticky top-0 shadow-xs' : 'relative'
      } z-40 w-full py-2.5 sm:py-3 px-4 sm:px-8 lg:px-12 bg-white transition-all`}
    >
      <div className="max-w-[1360px] mx-auto flex items-center justify-between">
        {/* Brand Logo - Health Craft Media */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home', 'home')}
          className="flex items-center gap-3.5 group shrink-0"
        >
          <div className="w-[48px] h-[48px] rounded-xl bg-white border border-slate-300 shadow-sm flex items-center justify-center p-1.5 overflow-hidden transition-all duration-300 group-hover:scale-105 group-hover:border-[#FEDB00] group-hover:shadow-[0_8px_20px_rgba(254,219,0,0.25)]">
            <img
              src={healthcraftLogo}
              alt="Health Craft Media Logo"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="flex flex-col">
            <span className="font-['Space_Grotesk'] font-bold text-[19px] sm:text-[20px] text-[#0B1B3D] tracking-tight leading-none whitespace-nowrap">
              Health Craft <span className="text-[#FEDB00]">Media</span>
            </span>
            <span className="text-[10px] text-slate-500 font-semibold tracking-normal mt-1 whitespace-nowrap">
              Hospital Marketing Agency
            </span>
          </div>
        </a>

        {/* Center Navigation Links with Exact Dropdowns */}
        <nav
          ref={navRef}
          className="hidden lg:flex items-center gap-7 xl:gap-8 text-[13.5px] font-semibold"
          aria-label="Main Navigation"
        >
          {/* 0. Home */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home', 'home')}
            className="text-[#0B1B3D] hover:text-[#0B1B3D] transition-colors px-2 py-1.5 whitespace-nowrap"
          >
            Home
          </a>

          {/* 1. About Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('about')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              type="button"
              onClick={() => toggleDropdown('about')}
              aria-expanded={activeDropdown === 'about'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                activeDropdown === 'about'
                  ? 'bg-slate-100 text-[#0B1B3D]'
                  : 'text-[#0B1B3D]/80 hover:text-[#0B1B3D] hover:bg-slate-50'
              }`}
            >
              <span>About</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  activeDropdown === 'about' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {activeDropdown === 'about' && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 z-50">
                <div className="w-[295px] bg-white rounded-2xl border border-slate-200/90 shadow-[0_20px_48px_rgba(11,27,61,0.12)] p-2.5">
                  <DropdownList
                    items={ABOUT_ITEMS}
                    onSelect={handleLinkClick}
                  />
                  <div className="mt-2 p-3.5 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200/70 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[13px] italic font-semibold text-[#0B1B3D] leading-snug">
                        Growing
                        <br />
                        Healthcare
                        <br />
                        Together
                      </p>
                      <span className="block w-7 h-[2.5px] bg-[#FBBF24] rounded-full mt-2" />
                    </div>
                    <Mountain className="w-12 h-12 text-slate-400/60 shrink-0" strokeWidth={1.3} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 2. Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('services')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              type="button"
              onClick={() => toggleDropdown('services')}
              aria-expanded={activeDropdown === 'services'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                activeDropdown === 'services'
                  ? 'bg-slate-100 text-[#0B1B3D]'
                  : 'text-[#0B1B3D]/80 hover:text-[#0B1B3D] hover:bg-slate-50'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  activeDropdown === 'services' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {activeDropdown === 'services' && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 z-50">
                <div className="w-[330px] max-h-[calc(100vh-100px)] overflow-y-auto bg-white rounded-2xl border border-slate-200/90 shadow-[0_20px_48px_rgba(11,27,61,0.12)] p-2.5">
                  <DropdownList
                    items={SERVICES_ITEMS}
                    showArrow
                    onSelect={handleLinkClick}
                  />
                </div>
              </div>
            )}
          </div>

          {/* 3. Explore HCM Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('explore')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              type="button"
              onClick={() => toggleDropdown('explore')}
              aria-expanded={activeDropdown === 'explore'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                activeDropdown === 'explore'
                  ? 'bg-slate-100 text-[#0B1B3D]'
                  : 'text-[#0B1B3D]/80 hover:text-[#0B1B3D] hover:bg-slate-50'
              }`}
            >
              <span>Explore HCM</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  activeDropdown === 'explore' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {activeDropdown === 'explore' && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 z-50">
                <div className="w-[305px] bg-white rounded-2xl border border-slate-200/90 shadow-[0_20px_48px_rgba(11,27,61,0.12)] p-2.5">
                  <DropdownList
                    items={EXPLORE_ITEMS}
                    showArrow
                    onSelect={handleLinkClick}
                  />
                  <div className="mt-2 p-3.5 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200/70 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[13px] italic font-semibold text-[#0B1B3D] leading-snug">
                        Marketing
                        <br />
                        for a Healthier
                        <br />
                        Tomorrow
                      </p>
                      <span className="block w-7 h-[2.5px] bg-[#FBBF24] rounded-full mt-2" />
                    </div>
                    <Stethoscope className="w-12 h-12 text-slate-400/60 shrink-0" strokeWidth={1.3} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 4. Blog */}
          <a
            href="/blog"
            onClick={(e) => handleLinkClick(e, '/blog', 'blog')}
            className="text-[#0B1B3D]/80 hover:text-[#0B1B3D] transition-colors px-2 py-1.5 whitespace-nowrap"
          >
            Blog
          </a>

          {/* 5. Contact Us */}
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact', 'contact')}
            className="text-[#0B1B3D]/80 hover:text-[#0B1B3D] transition-colors px-2 py-1.5 whitespace-nowrap"
          >
            Contact Us
          </a>
        </nav>

        {/* Right CTA Button */}
        <div className="hidden sm:flex items-center shrink-0">
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact', 'contact')}
            className="bg-[#FBBF24] hover:bg-[#F59E0B] text-[#0B1B3D] font-bold text-[12.5px] px-5 py-2 rounded-full inline-flex items-center gap-1.5 shadow-sm hover:shadow transition-all group whitespace-nowrap"
          >
            <span>Get In Touch</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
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
        <div className="lg:hidden fixed inset-0 z-50 bg-white flex flex-col justify-start overflow-y-auto px-6 pt-20 pb-12 space-y-5 text-lg font-bold font-['Plus_Jakarta_Sans'] shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300">
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 transition-colors"
            aria-label="Close menu"
          >
            <X className="w-6 h-6 text-[#0B1B3D]" />
          </button>

          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home', 'home')}
            className="text-[#0B1B3D] py-1"
          >
            Home
          </a>

          {/* Mobile About Accordion */}
          <div>
            <button
              type="button"
              onClick={() => toggleMobileAccordion('about')}
              className="w-full flex items-center justify-between text-[#0B1B3D] py-1"
            >
              <span>About</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${
                  mobileAccordion === 'about' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileAccordion === 'about' && (
              <div className="mt-2 pl-3 border-l-2 border-[#FBBF24] space-y-2.5">
                {ABOUT_ITEMS.map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1"
                  >
                    <div className="text-[15px] font-bold text-[#0B1B3D]">{item.title}</div>
                    <div className="text-[12px] font-medium text-slate-500">{item.subtitle}</div>
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Services Accordion */}
          <div>
            <button
              type="button"
              onClick={() => toggleMobileAccordion('services')}
              className="w-full flex items-center justify-between text-[#0B1B3D] py-1"
            >
              <span>Services</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${
                  mobileAccordion === 'services' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileAccordion === 'services' && (
              <div className="mt-2 pl-3 border-l-2 border-[#FBBF24] space-y-2.5">
                {SERVICES_ITEMS.map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item)}
                    className="block py-1"
                  >
                    <div className="text-[15px] font-bold text-[#0B1B3D]">{item.title}</div>
                    <div className="text-[12px] font-medium text-slate-500">{item.subtitle}</div>
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Explore HCM Accordion */}
          <div>
            <button
              type="button"
              onClick={() => toggleMobileAccordion('explore')}
              className="w-full flex items-center justify-between text-[#0B1B3D] py-1"
            >
              <span>Explore HCM</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${
                  mobileAccordion === 'explore' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileAccordion === 'explore' && (
              <div className="mt-2 pl-3 border-l-2 border-[#FBBF24] space-y-2.5">
                {EXPLORE_ITEMS.map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item)}
                    className="block py-1"
                  >
                    <div className="text-[15px] font-bold text-[#0B1B3D]">{item.title}</div>
                    <div className="text-[12px] font-medium text-slate-500">{item.subtitle}</div>
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href="/blog"
            onClick={(e) => handleLinkClick(e, '/blog', 'blog')}
            className="text-[#0B1B3D]/80 hover:text-[#0B1B3D] py-1"
          >
            Blog
          </a>
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact', 'contact')}
            className="text-[#0B1B3D]/80 hover:text-[#0B1B3D] py-1"
          >
            Contact Us
          </a>
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact', 'contact')}
            className="bg-[#FBBF24] text-[#0B1B3D] text-center py-3.5 rounded-full mt-4 text-base font-bold"
          >
            Get In Touch →
          </a>
        </div>
      )}
    </header>
  )
}
