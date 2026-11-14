import { useState, useEffect } from 'react'
import { ChevronDown, ArrowUpRight, Menu, X } from 'lucide-react'
import healthcraftLogo from '../../assets/healthcraft_logo.jpg'

export default function MedEliteNavbar({ onStartProject }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [specialtiesOpen, setSpecialtiesOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const specialties = [
    { name: 'Multi-Specialty Hospitals', count: 'Tertiary Care' },
    { name: 'Surgical Specialty Clinics', count: 'High-Ticket Surgeries' },
    { name: 'Cardiology & Cath Labs', count: 'Emergency & OPD' },
    { name: 'Robotic Orthopaedics', count: 'Joint Replacements' },
    { name: 'Oncology & Cancer Care', count: 'Specialist Inflow' },
    { name: 'IVF & Fertility Centres', count: 'High-Intent Leads' },
    { name: 'Neuro Surgery & Spine', count: 'Patient Acuity' },
    { name: 'Cosmetic & Plastic Surgery', count: 'Elective Care' },
    { name: 'Dermatology & Aesthetics', count: 'Local Authority' },
    { name: 'Dental & Maxillofacial', count: 'Clinical Inflow' }
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pt-2.5 sm:pt-4 px-3 sm:px-6 transition-all duration-300 pointer-events-none">
      <div 
        className={`max-w-[1320px] mx-auto rounded-full transition-all duration-300 pointer-events-auto ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-xl shadow-[0_12px_36px_rgba(7,42,70,0.12)] border border-[#072a46]/15 py-2 px-4 sm:px-6' 
            : 'bg-white/90 backdrop-blur-md shadow-[0_6px_24px_rgba(7,42,70,0.06)] border border-[#072a46]/10 py-2.5 px-4 sm:px-6'
        } flex items-center justify-between gap-4`}
      >
        {/* Brand Logo - Health Craft Media with Exact Logo Colors */}
        <a href="#hero" className="flex items-center gap-3 group shrink-0">
          <div className="w-10 h-10 rounded-full bg-white border-2 border-[#fbe70a] shadow-[0_2px_10px_rgba(251,231,10,0.35)] flex items-center justify-center p-1 overflow-hidden transition-transform duration-300 group-hover:scale-105">
            <img
              src={healthcraftLogo}
              alt="Health Craft Media Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-['Newsreader',Georgia,serif] text-[20px] sm:text-[21px] font-bold text-[#072a46] tracking-tight leading-none whitespace-nowrap">
              Health Craft <span className="text-[#072a46] underline decoration-[#fbe70a] decoration-2 underline-offset-4">Media</span>
            </span>
            <span className="text-[9px] uppercase tracking-[0.22em] font-bold text-[#072a46]/70 mt-1 whitespace-nowrap">
              Hospital Growth Agency
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1.5 text-[13.5px] font-bold text-[#072a46]">
          <a 
            href="#work" 
            className="px-3.5 py-1.5 rounded-full hover:bg-[#072a46]/6 transition-all whitespace-nowrap"
          >
            Hospital Work
          </a>

          {/* Practice Verticals Dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => setSpecialtiesOpen(true)}
            onMouseLeave={() => setSpecialtiesOpen(false)}
          >
            <button 
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full hover:bg-[#072a46]/6 transition-all cursor-pointer focus:outline-hidden whitespace-nowrap"
              onClick={() => setSpecialtiesOpen(!specialtiesOpen)}
            >
              <span>Verticals</span>
              <ChevronDown className={`w-3.5 h-3.5 text-[#072a46] transition-transform duration-200 ${specialtiesOpen ? 'rotate-180' : ''}`} />
            </button>

            {specialtiesOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[480px] z-50">
                <div className="bg-white border-2 border-[#072a46]/10 rounded-2xl shadow-[0_20px_50px_rgba(7,42,70,0.15)] p-4 animate-in fade-in slide-in-from-top-2 duration-200 backdrop-blur-xl">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#072a46]/10">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#072a46] flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#fbe70a]" />
                      Specialist Frameworks
                    </span>
                    <span className="text-[11px] font-bold text-[#072a46]">200+ Verified OPDs</span>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5">
                    {specialties.map((item, idx) => (
                      <a
                        key={idx}
                        href="#work"
                        onClick={() => setSpecialtiesOpen(false)}
                        className="p-2.5 rounded-xl hover:bg-[#fbe70a]/15 border border-transparent hover:border-[#fbe70a]/50 flex flex-col transition-all group"
                      >
                        <span className="text-[13px] font-bold text-[#072a46] leading-tight truncate">
                          {item.name}
                        </span>
                        <span className="text-[11px] text-[#475569] mt-0.5">
                          {item.count}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <a 
            href="#search" 
            className="px-3.5 py-1.5 rounded-full hover:bg-[#072a46]/6 transition-all whitespace-nowrap"
          >
            Google 3-Pack & AI
          </a>
          <a 
            href="#expertise" 
            className="px-3.5 py-1.5 rounded-full hover:bg-[#072a46]/6 transition-all whitespace-nowrap"
          >
            90s CRM Desk
          </a>
          <a 
            href="#about" 
            className="px-3.5 py-1.5 rounded-full hover:bg-[#072a46]/6 transition-all whitespace-nowrap"
          >
            About
          </a>
          <a 
            href="#insights" 
            className="px-3.5 py-1.5 rounded-full hover:bg-[#072a46]/6 transition-all whitespace-nowrap"
          >
            Insights
          </a>
          <a 
            href="#faq" 
            className="px-3.5 py-1.5 rounded-full hover:bg-[#072a46]/6 transition-all whitespace-nowrap"
          >
            FAQ
          </a>
        </nav>

        {/* Action CTAs in Logo Yellow and Blue */}
        <div className="hidden sm:flex items-center gap-2.5 shrink-0">
          <a
            href="https://wa.me/919999999999?text=Hi,%20I%20want%20to%20audit%20our%20hospital%20patient%20acquisition%20funnel"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden xl:inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[12px] font-bold text-[#072a46] bg-[#fbe70a]/20 hover:bg-[#fbe70a]/35 border border-[#fbe70a] transition-all whitespace-nowrap"
          >
            <span className="w-2 h-2 rounded-full bg-[#fbe70a] shadow-[0_0_8px_#fbe70a]" />
            <span>90s OPD Audit</span>
          </a>

          <a
            href="#inquire"
            onClick={onStartProject}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-[13px] font-bold text-[#072a46] bg-[#fbe70a] hover:bg-[#e5d105] shadow-[0_4px_16px_rgba(251,231,10,0.45)] transition-all duration-200 group cursor-pointer whitespace-nowrap"
          >
            <span>Book Growth Call</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#072a46] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="#inquire"
            onClick={onStartProject}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-bold text-[#072a46] bg-[#fbe70a] whitespace-nowrap"
          >
            <span>Book Call</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-full text-[#072a46] hover:bg-slate-100 transition-colors"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slideout Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 max-w-[1320px] mx-auto bg-white/98 backdrop-blur-xl border-2 border-[#072a46]/10 rounded-3xl p-5 shadow-2xl space-y-3 pointer-events-auto animate-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col space-y-1 text-[14.5px] font-bold text-[#072a46]">
            <a 
              href="#work" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl hover:bg-[#fbe70a]/15 transition-colors"
            >
              Hospital Case Studies
            </a>
            <a 
              href="#work" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl hover:bg-[#fbe70a]/15 transition-colors"
            >
              10 Practice Verticals
            </a>
            <a 
              href="#search" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl hover:bg-[#fbe70a]/15 transition-colors"
            >
              Google 3-Pack & AI Search
            </a>
            <a 
              href="#expertise" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl hover:bg-[#fbe70a]/15 transition-colors"
            >
              90-Second WhatsApp CRM Desk
            </a>
            <a 
              href="#about" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl hover:bg-[#fbe70a]/15 transition-colors"
            >
              About Health Craft Media
            </a>
            <a 
              href="#insights" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl hover:bg-[#fbe70a]/15 transition-colors"
            >
              OPD Growth Insights
            </a>
            <a 
              href="#faq" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl hover:bg-[#fbe70a]/15 transition-colors"
            >
              Frequently Asked Questions
            </a>
            
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <a 
                href="https://wa.me/919999999999?text=Hi,%20I%20want%20to%20audit%20our%20hospital%20patient%20acquisition%20funnel"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl bg-[#fbe70a]/20 text-[#072a46] font-bold text-center flex items-center justify-center gap-2 border border-[#fbe70a]"
              >
                <span className="w-2 h-2 rounded-full bg-[#fbe70a]" />
                <span>90s OPD Audit on WhatsApp</span>
              </a>

              <a 
                href="#inquire" 
                onClick={() => {
                  setMobileMenuOpen(false)
                  if (onStartProject) onStartProject()
                }}
                className="px-4 py-3 rounded-full bg-[#fbe70a] hover:bg-[#e5d105] text-[#072a46] font-bold text-center flex items-center justify-center gap-2 shadow-md"
              >
                <span>Book Hospital Growth Call</span>
                <ArrowUpRight className="w-4 h-4 text-[#072a46]" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
