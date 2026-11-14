import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react'

export default function FluxHero({ onOpenAudit, onOpenContact }) {
  const scrollToAbout = () => {
    const el = document.getElementById('about')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-[#141414] overflow-hidden"
    >
      {/* Background Ambient Glow & Grid Mesh */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Subtle radial gradients mimicking the video ambience */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#87E64B]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-[#072a46]/30 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-10 right-10 w-[500px] h-[400px] bg-[#87E64B]/5 rounded-full blur-[150px] pointer-events-none" />

        {/* Minimal grid lines */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-[#141414]/80" />
      </div>

      {/* Hero Inner Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center flex-1 flex flex-col items-center justify-center my-auto">
        {/* Eyebrow Badge with Pulsing Live Dot */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs sm:text-sm text-[#FFF5ED] mb-8 backdrop-blur-md hover:border-[#87E64B]/40 transition-colors shadow-lg">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#87E64B] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#87E64B]"></span>
          </span>
          <span className="tracking-wide font-medium">
            Branding &amp; Web Design for Health &amp; Wellness Professionals
          </span>
        </div>

        {/* Hero Main Headline (Split text style) */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-extrabold tracking-tight text-[#FFF5ED] leading-[1.1] sm:leading-[1.08] max-w-4xl mx-auto mb-8">
          Your Expertise, Reflected{' '}
          <span className="block mt-1 sm:mt-2 text-transparent bg-clip-text bg-gradient-to-r from-[#FFF5ED] via-white to-[#87E64B]">
            in Your Brand &amp; Website
          </span>
        </h1>

        {/* Subhead / Value Proposition */}
        <p className="text-base sm:text-lg md:text-xl text-[#FFF5ED]/70 max-w-2xl mx-auto leading-relaxed mb-10 font-normal">
          We create clear, credible brands and easy-to-use websites for medical &amp; wellness practices, helping patients understand your clinical authority and book consultations effortlessly.
        </p>

        {/* Dual Call To Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <button
            onClick={onOpenContact}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#87E64B] text-[#121212] hover:bg-[#74FA5F] font-extrabold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all shadow-[0_0_35px_rgba(135,230,75,0.35)] hover:shadow-[0_0_50px_rgba(135,230,75,0.6)] hover:scale-105 active:scale-95 group"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4 stroke-[3] group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onOpenAudit}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#87E64B]/60 text-[#FFF5ED] font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-all backdrop-blur-md hover:scale-105 active:scale-95"
          >
            <Sparkles className="w-4 h-4 text-[#87E64B]" />
            <span>Get a Free Audit</span>
          </button>
        </div>

        {/* Social Proof Tags under CTA */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-[#FFF5ED]/50 uppercase tracking-widest font-mono">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#87E64B]" />
            Verified Patient Trust
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#87E64B]" />
            HIPAA &amp; Clinical UX
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#87E64B]" />
            High-Converting Funnels
          </span>
        </div>
      </div>

      {/* Bottom Metadata & Scroll Indicator Strip */}
      <div className="relative z-10 max-w-7xl mx-auto w-full pt-10 mt-8 border-t border-white/10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#FFF5ED]/60">
          <button
            onClick={scrollToAbout}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-[#FFF5ED]/80 hover:text-[#87E64B] transition-all cursor-pointer group"
          >
            <span className="font-mono uppercase tracking-wider text-[10px]">Explore Agency</span>
            <ChevronDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
          </button>

          <p className="text-center md:text-right max-w-xl text-[#FFF5ED]/50 leading-relaxed font-sans">
            Specialized design studio dedicated exclusively to doctors, surgical clinics, dental practices, and high-growth healthcare brands.
          </p>
        </div>
      </div>
    </section>
  )
}

