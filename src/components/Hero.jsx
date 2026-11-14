import { ArrowUpRight, ArrowDown } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="min-h-[850px] bg-[#f7fbff] relative overflow-hidden flex items-center pt-28 pb-16">
      {/* Background radial gradient & ambient ring */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 76% 52%, rgba(84,186,255,0.20), transparent 27%), linear-gradient(115deg, #fff 0%, #f4f9fe 100%)'
        }}
      />
      <div 
        className="absolute -right-[5%] top-[8%] w-[680px] h-[680px] border border-[#d8eafa] rounded-full pointer-events-none hidden lg:block"
        style={{
          boxShadow: '0 0 0 70px rgba(8,124,242,0.018), 0 0 0 140px rgba(8,124,242,0.012)'
        }}
      />

      <div className="relative z-10 max-w-[1180px] w-[calc(100%-52px)] mx-auto grid grid-cols-1 lg:grid-cols-[1.02fr_0.98fr] items-center gap-12">
        {/* Left: Copy & Actions */}
        <div className="pt-6">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2.5 border border-[#d5e7f7] bg-white px-3.5 py-2 rounded-full shadow-xs mb-7">
            <span className="w-2 h-2 rounded-full bg-[#087cf2] shadow-[0_0_0_5px_#e8f4ff]" />
            <span className="text-[10px] uppercase font-extrabold tracking-[0.18em] text-[#087cf2]">
              Branding · Digital · Growth · Hyderabad
            </span>
          </div>

          {/* Main Title */}
          <h1 className="font-['Manrope'] font-extrabold text-[46px] sm:text-[62px] lg:text-[78px] leading-[0.93] tracking-[-0.065em] text-[#071421] mb-7">
            We make brands<br />
            <em className="font-['Playfair_Display'] font-semibold italic text-[#087cf2]">matter</em> in the<br />
            digital world.
          </h1>

          {/* Description */}
          <p className="max-w-[620px] text-[#526276] text-[16px] sm:text-[17px] leading-[1.7] mb-8">
            Branding Bells is a full-service branding and digital marketing agency. We build identities, campaigns, content, websites and growth systems — with <strong className="text-[#071421] font-semibold">specialised expertise for clinics, hospitals and healthcare brands.</strong>
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-14">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-5 px-7 py-4 bg-[#087cf2] hover:bg-[#0770db] text-white rounded-full font-extrabold text-[12px] tracking-wide shadow-[0_15px_35px_rgba(8,124,242,0.22)] hover:shadow-[0_20px_45px_rgba(8,124,242,0.28)] hover:-translate-y-0.5 transition-all group"
            >
              <span>Let's make something matter</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 text-[12px] font-extrabold text-[#071421] hover:text-[#087cf2] transition-colors"
            >
              <span>Explore what we do</span>
              <ArrowDown className="w-3.5 h-3.5 text-[#087cf2]" />
            </a>
          </div>

          {/* Microproof Bar */}
          <div className="flex flex-wrap gap-5 pt-4 border-t border-[#dce6ef] text-[#8492a1] text-[9px] font-extrabold tracking-[0.16em] uppercase">
            <span>BRAND</span>
            <span>CREATE</span>
            <span>GROW</span>
            <span>MEASURE</span>
            <span>REPEAT</span>
          </div>
        </div>

        {/* Right: 3D Animated Gyroscope Sculpture */}
        <div className="relative h-[480px] sm:h-[580px] w-full flex items-center justify-center">
          {/* Halos */}
          <div className="absolute w-[440px] h-[440px] rounded-full bg-radial from-[#087cf2]/20 via-[#087cf2]/5 to-transparent pointer-events-none" />
          <div className="absolute w-[320px] h-[320px] rounded-full bg-radial from-[#54baff]/25 via-transparent to-transparent pointer-events-none" />

          {/* Rotating Orbits */}
          <div className="absolute w-[420px] h-[175px] rounded-full border border-[#087cf2]/25 animate-orbit1 pointer-events-none" />
          <div className="absolute w-[370px] h-[155px] rounded-full border border-[#54baff]/30 animate-orbit2 pointer-events-none" />
          <div className="absolute w-[300px] h-[300px] rounded-full border border-[#54baff]/20 rotate-[65deg] pointer-events-none" />

          {/* Central Levitating Core */}
          <div className="relative w-[180px] h-[240px] animate-levitate flex flex-col items-center justify-center filter drop-shadow-[0_35px_30px_rgba(5,50,91,0.28)]">
            <div className="w-8 h-7 rounded-t-xl bg-gradient-to-r from-[#c7eaff] via-white to-[#69baff]" />
            <div 
              className="w-[140px] h-[160px] rounded-b-[24px] bg-gradient-to-br from-white via-[#d9efff] to-[#0785fa] shadow-[inset_15px_0_30px_rgba(255,255,255,0.7),inset_-20px_-15px_30px_rgba(0,40,90,0.3)] relative"
            >
              <div className="absolute inset-x-4 bottom-6 h-1 rounded-full bg-gradient-to-r from-transparent via-white to-transparent opacity-80" />
              <div className="absolute w-2.5 h-2.5 rounded-full bg-white top-8 left-6 shadow-[0_0_12px_#8fd3ff]" />
              <div className="absolute w-2.5 h-2.5 rounded-full bg-white bottom-12 right-6 shadow-[0_0_12px_#8fd3ff]" />
            </div>
          </div>

          {/* Floating Glassmorphic Cards */}
          <div className="absolute top-10 right-4 sm:right-10 bg-white/75 backdrop-blur-md border border-white/90 shadow-[0_20px_50px_rgba(9,64,115,0.12)] p-3.5 rounded-2xl rotate-4 min-w-[145px]">
            <span className="block text-[8px] font-extrabold text-[#087cf2] uppercase tracking-wider">BRAND</span>
            <strong className="block font-['Manrope'] font-extrabold text-[11px] text-[#071421] my-0.5">MAKE IT KNOWN</strong>
            <span className="block text-[9px] text-[#8391a1]">Positioning + identity</span>
          </div>

          <div className="absolute bottom-28 left-2 sm:left-6 bg-white/75 backdrop-blur-md border border-white/90 shadow-[0_20px_50px_rgba(9,64,115,0.12)] p-3.5 rounded-2xl -rotate-6 min-w-[145px]">
            <span className="block text-[8px] font-extrabold text-[#087cf2] uppercase tracking-wider">DIGITAL</span>
            <strong className="block font-['Manrope'] font-extrabold text-[11px] text-[#071421] my-0.5">MAKE IT SEEN</strong>
            <span className="block text-[9px] text-[#8391a1]">Content + social + SEO</span>
          </div>

          <div className="absolute bottom-8 right-8 sm:right-14 bg-white/75 backdrop-blur-md border border-white/90 shadow-[0_20px_50px_rgba(9,64,115,0.12)] p-3.5 rounded-2xl rotate-3 min-w-[145px]">
            <span className="block text-[8px] font-extrabold text-[#087cf2] uppercase tracking-wider">GROWTH</span>
            <strong className="block font-['Manrope'] font-extrabold text-[11px] text-[#071421] my-0.5">MAKE IT COUNT</strong>
            <span className="block text-[9px] text-[#8391a1]">Performance + analytics</span>
          </div>
        </div>
      </div>

      {/* Hero Foot Ticker */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 max-w-[1180px] w-[calc(100%-52px)] hidden md:flex items-center justify-between text-[#91a0af] text-[9px] font-extrabold uppercase tracking-[0.18em]">
        <span>Scroll to explore</span>
        <div className="w-10 h-[1px] bg-[#9eb2c5]" />
        <span>01 — 07</span>
      </div>
    </section>
  )
}

