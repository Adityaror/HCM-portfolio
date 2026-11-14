import { ArrowRight, Star, ShieldCheck } from 'lucide-react'
import agencyHeroImg from '../../assets/hcm_agency_hero.jpg'

export default function MedEliteHero({ onStartProject }) {
  return (
    <section 
      id="hero" 
      className="relative w-full min-h-[640px] lg:min-h-[720px] bg-cover bg-center flex items-center justify-start overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-24 lg:pt-48 lg:pb-28"
      style={{ backgroundImage: `url(${agencyHeroImg})` }}
    >
      {/* Soft gradient overlay matching UI 1: clean white on the left for crisp typography, fading gracefully so the hospital agency backdrop is visible on the right */}
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/40 lg:via-white/90 lg:to-transparent pointer-events-none" />

      {/* Ambient subtle yellow radial glow */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: 'radial-gradient(circle at 20% 30%, rgba(251, 231, 10, 0.25) 0%, transparent 60%)'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-2xl lg:max-w-3xl space-y-7 animate-in fade-in slide-in-from-left-4 duration-500">
          
          {/* Eyebrow badge with plenty of clearance from navbar */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border-2 border-[#fbe70a] text-[11px] font-bold tracking-[0.18em] uppercase text-[#072a46] shadow-xs">
            <span className="w-2.5 h-2.5 rounded-full bg-[#fbe70a] shadow-[0_0_8px_#fbe70a]" />
            <span>Engineered For Patient Growth · Health Craft Media</span>
          </div>

          {/* Simple, Bold, Powerful Headline like UI 1 */}
          <h1 className="font-['Newsreader',Georgia,serif] text-[42px] sm:text-[58px] lg:text-[70px] leading-[1.05] text-[#072a46] font-medium tracking-tight">
            Exceptional clinical care.<br />
            <span className="italic font-normal text-[#072a46] underline decoration-[#fbe70a] decoration-4 underline-offset-8">
              200+ verified monthly OPDs.
            </span>
          </h1>

          {/* Clear Subtitle Paragraph */}
          <p className="text-[17px] sm:text-[19px] text-[#475569] leading-[1.65] max-w-xl font-normal">
            We help tertiary hospitals, surgical clinics, and super-specialist doctors dominate Google local search, build patient trust, and convert incoming leads into verified monthly OPD consultations.
          </p>

          {/* Luxury Brand Overline in Logo Blue & Yellow */}
          <div className="flex flex-wrap items-center gap-2 text-[10.5px] sm:text-[11.5px] font-bold tracking-[0.16em] uppercase text-[#072a46] pt-1">
            <span className="px-3 py-1 rounded-md bg-[#072a46]/5 border border-[#072a46]/10">Doctor SEO</span>
            <span className="px-3 py-1 rounded-md bg-[#072a46]/5 border border-[#072a46]/10">Targeted Ads</span>
            <span className="px-3 py-1 rounded-md bg-[#fbe70a]/25 border border-[#fbe70a]">90s WhatsApp CRM</span>
            <span className="px-3 py-1 rounded-md bg-[#072a46]/5 border border-[#072a46]/10">Verified OPDs</span>
          </div>

          {/* Call to Actions */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#inquire"
              onClick={onStartProject}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#fbe70a] hover:bg-[#e5d105] text-[#072a46] font-bold text-[14px] shadow-[0_8px_25px_rgba(251,231,10,0.45)] hover:shadow-[0_10px_30px_rgba(251,231,10,0.55)] transition-all duration-200 group cursor-pointer"
            >
              <span>Book Hospital Strategy Call</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#work"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-white hover:bg-[#072a46]/5 text-[#072a46] border-2 border-[#072a46] font-bold text-[14px] shadow-2xs transition-all duration-200"
            >
              <span>View Hospital Case Studies</span>
            </a>
          </div>

          {/* Social Proof Review Pill */}
          <div className="pt-3 flex flex-wrap items-center gap-5 text-[13px] text-[#072a46]">
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-[#072a46]/15 shadow-xs">
              <div className="flex text-[#fbe70a]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current stroke-[#072a46]/20" />
                ))}
              </div>
              <span className="font-bold text-[#072a46]">5.0</span>
              <span className="text-[#475569] text-[12px] font-medium">• 48+ Leading Hospital Partners</span>
            </div>
            
            <span className="text-[#475569] text-[13px] flex items-center gap-1.5 font-bold">
              <ShieldCheck className="w-4 h-4 text-[#072a46]" />
              Delhi NCR (HQ) · Mumbai · Hyderabad · Bengaluru
            </span>
          </div>

        </div>
      </div>
    </section>
  )
}
