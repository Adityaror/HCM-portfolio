import agencyHeroImg from '../assets/hcm_agency_hero.jpg'

export default function HcmAgencyHero() {
  return (
    <section 
      className="relative w-full min-h-[460px] sm:min-h-[500px] lg:h-[62vh] lg:min-h-[520px] bg-cover bg-center flex items-center justify-start overflow-hidden py-10 sm:py-14 md:py-0"
      style={{ backgroundImage: `url(${agencyHeroImg})` }}
      id="home"
    >
      {/* Soft gradient overlay: Opaque white on the left for crisp text readability, transparent on the right so the modern agency studio is clearly visible */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/40 md:from-white/95 md:via-white/75 md:to-transparent pointer-events-none" />

      {/* Main Content Container - LEFT ALIGNED */}
      <div className="max-w-[92%] xl:max-w-[1440px] mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-10 flex justify-center md:justify-start">
        <div className="w-full max-w-full sm:max-w-md md:max-w-none md:w-[56%] lg:w-[48%] text-center md:text-left flex flex-col items-center md:items-start space-y-3.5 sm:space-y-4 md:space-y-5 animate-in fade-in slide-in-from-left duration-700 bg-white/90 md:bg-transparent backdrop-blur-md md:backdrop-blur-none rounded-2xl md:rounded-none p-5 sm:p-6 md:p-0 shadow-lg md:shadow-none border border-slate-200/60 md:border-none">
          
          {/* Heading with Lora italic + Cinzel Decorative bold */}
          <div className="text-[#0B1B3D] text-center md:text-left">
            <h2 className="font-['Lora',serif] italic text-base sm:text-xl md:text-2xl lg:text-3xl text-[#0B1B3D]/90 font-light leading-tight">
              Engineered For Patient Growth
            </h2>
            <h1 className="font-['Cinzel_Decorative','Cinzel',serif] text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-wider text-[#0B1B3D] mt-2 leading-tight">
              Healthcare <span className="text-[#FEDB00] drop-shadow-xs">Marketing</span>
            </h1>
          </div>

          {/* Subtitle Paragraph in Lora */}
          <p className="font-['Lora',serif] text-xs sm:text-sm md:text-base text-[#0B1B3D]/85 leading-relaxed max-w-lg text-center md:text-left">
            We help tertiary hospitals, surgical clinics, and super-specialist doctors dominate Google local search, build patient trust, and generate 200+ verified monthly OPD consultations.
          </p>

          {/* Luxury Brand Overline in Cinzel uppercase */}
          <p className="font-['Cinzel',serif] text-[9px] sm:text-[10px] md:text-xs font-semibold tracking-[0.16em] sm:tracking-[0.22em] text-[#0B1B3D] uppercase text-center md:text-left leading-relaxed">
            DOCTOR SEO · TARGETED ADS · WHATSAPP CRM · VERIFIED OPDS
          </p>

          {/* Action Button */}
          <a
            href="#contact"
            className="border border-[#0B1B3D] px-6 sm:px-8 py-3 sm:py-3.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#0B1B3D] hover:bg-[#0B1B3D] hover:text-[#FEDB00] transition-all duration-300 backdrop-blur-sm cursor-pointer shadow-sm w-fit text-center group"
          >
            <span>Book Strategy Call</span>
            <span className="inline-block ml-1.5 transition-transform group-hover:translate-x-1">→</span>
          </a>

        </div>
      </div>
    </section>
  )
}
