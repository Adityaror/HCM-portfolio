import { useState } from 'react'
import { Sparkles, Layout, Code2, ArrowUpRight, CheckCircle2 } from 'lucide-react'

export default function FluxServices({ onOpenContact }) {
  const [activeService, setActiveService] = useState('branding')

  const services = {
    branding: {
      id: 'branding',
      title: 'Logo & Branding',
      badge: 'Visual Identity',
      desc: 'Build undeniable authority before patients even step foot into your clinic. We define your color theory, medical-grade typography, visual assets, and style guide.',
      deliverables: [
        'Complete Healthcare Brand Guidelines',
        'Primary & Secondary Logo Architecture',
        'Custom Color Palettes & Contrast Compliance',
        'Stationery, Prescription & Clinic Signage Assets',
      ],
      icon: Sparkles,
      color: '#87E64B',
    },
    uiux: {
      id: 'uiux',
      title: 'UI/UX Design',
      badge: 'Experience Architecture',
      desc: 'Intuitive, frictionless patient journeys. We eliminate confusion by structuring clear treatments, physician bios, pricing transparency, and 1-click booking funnels.',
      deliverables: [
        'Doctor & Clinic Booking Workflows',
        'Mobile-First Patient Experience',
        'Treatment & Speciality Landing Pages',
        'Conversion-Focused Wireframing & Prototyping',
      ],
      icon: Layout,
      color: '#87E64B',
    },
    webdev: {
      id: 'webdev',
      title: 'Web Development',
      badge: 'Engineering & Speed',
      desc: 'Blazing fast, accessible, and HIPAA-conscious code. Engineered for sub-second load times on mobile devices and bulletproof Google Core Web Vitals.',
      deliverables: [
        'Clean React & Tailwind Architecture',
        'Automated WhatsApp & Tele-calling Sync',
        'Fast Mobile Loading (<1s LCP)',
        'Local SEO & Schema Markup Integration',
      ],
      icon: Code2,
      color: '#87E64B',
    },
  }

  const current = services[activeService]

  return (
    <section id="services" className="py-24 sm:py-32 bg-[#141414] relative overflow-hidden border-t border-white/5">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#87E64B]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Head */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#87E64B] tracking-wider uppercase mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#87E64B]" />
            What We Offer
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#FFF5ED] tracking-tight leading-[1.15] mb-6">
            Design services built for wellness brands that want to grow with trust.
          </h2>

          <p className="text-base sm:text-lg text-[#FFF5ED]/60 max-w-2xl mx-auto leading-relaxed">
            From brand identity to website experience, we help wellness professionals look more credible, clear, and ready to book.
          </p>
        </div>

        {/* 3-Node Interactive Diagram Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Orbital Nodes */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center relative min-h-[420px] p-4">
            {/* Visual Orbit Tracks */}
            <div className="absolute w-[340px] h-[340px] rounded-full border border-white/10 border-dashed animate-spin-slow pointer-events-none" />
            <div className="absolute w-[220px] h-[220px] rounded-full border border-[#87E64B]/10 pointer-events-none" />

            {/* Orbital Node 1: Top (Branding) */}
            <button
              onClick={() => setActiveService('branding')}
              className={`absolute top-4 transition-all duration-300 flex flex-col items-center gap-2 p-5 rounded-2xl cursor-pointer ${
                activeService === 'branding'
                  ? 'bg-[#1e1e1e] border-2 border-[#87E64B] scale-110 shadow-[0_0_30px_rgba(135,230,75,0.3)] z-20'
                  : 'bg-[#181818]/90 border border-white/10 hover:border-white/30 z-10'
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                  activeService === 'branding' ? 'bg-[#87E64B] text-[#121212]' : 'bg-white/5 text-white'
                }`}
              >
                <Sparkles className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-[#FFF5ED] tracking-wide">Logo &amp; Branding</span>
            </button>

            {/* Orbital Node 2: Bottom Left (UI/UX) */}
            <button
              onClick={() => setActiveService('uiux')}
              className={`absolute bottom-6 left-4 sm:left-12 transition-all duration-300 flex flex-col items-center gap-2 p-5 rounded-2xl cursor-pointer ${
                activeService === 'uiux'
                  ? 'bg-[#1e1e1e] border-2 border-[#87E64B] scale-110 shadow-[0_0_30px_rgba(135,230,75,0.3)] z-20'
                  : 'bg-[#181818]/90 border border-white/10 hover:border-white/30 z-10'
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                  activeService === 'uiux' ? 'bg-[#87E64B] text-[#121212]' : 'bg-white/5 text-white'
                }`}
              >
                <Layout className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-[#FFF5ED] tracking-wide">UI/UX Design</span>
            </button>

            {/* Orbital Node 3: Bottom Right (Web Dev) */}
            <button
              onClick={() => setActiveService('webdev')}
              className={`absolute bottom-6 right-4 sm:right-12 transition-all duration-300 flex flex-col items-center gap-2 p-5 rounded-2xl cursor-pointer ${
                activeService === 'webdev'
                  ? 'bg-[#1e1e1e] border-2 border-[#87E64B] scale-110 shadow-[0_0_30px_rgba(135,230,75,0.3)] z-20'
                  : 'bg-[#181818]/90 border border-white/10 hover:border-white/30 z-10'
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                  activeService === 'webdev' ? 'bg-[#87E64B] text-[#121212]' : 'bg-white/5 text-white'
                }`}
              >
                <Code2 className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-[#FFF5ED] tracking-wide">Web Development</span>
            </button>

            {/* Center Core Badge */}
            <div className="w-20 h-20 rounded-full bg-[#121212] border-2 border-[#87E64B]/40 flex flex-col items-center justify-center text-center p-2 shadow-2xl">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#87E64B]">CORE</span>
              <span className="text-[11px] font-extrabold text-white">FLUX</span>
            </div>
          </div>

          {/* Right Selected Detail Card */}
          <div className="lg:col-span-6 bg-[#1b1b1b] border border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#87E64B]/10 rounded-full blur-[80px] pointer-events-none" />

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#87E64B]/10 border border-[#87E64B]/30 text-[11px] font-bold text-[#87E64B] uppercase tracking-wider mb-4">
              {current.badge}
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#FFF5ED] mb-4">
              {current.title}
            </h3>

            <p className="text-sm sm:text-base text-[#FFF5ED]/70 leading-relaxed mb-8">
              {current.desc}
            </p>

            <h4 className="text-xs font-mono uppercase tracking-widest text-[#FFF5ED]/50 mb-4">
              Included Deliverables:
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
              {current.deliverables.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#FFF5ED]/90">
                  <CheckCircle2 className="w-4 h-4 text-[#87E64B] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <button
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#87E64B] text-[#121212] hover:bg-[#74FA5F] text-xs font-bold transition-all shadow-[0_0_20px_rgba(135,230,75,0.3)] hover:scale-105"
            >
              <span>Discuss {current.title}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

