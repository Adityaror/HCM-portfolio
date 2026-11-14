import { ArrowUpRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="pt-16 pb-8 bg-white border-t border-[#dfe7ef]">
      <div className="max-w-[1180px] w-[calc(100%-52px)] mx-auto">
        {/* Main Tier */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#087cf2] to-[#54baff] flex items-center justify-center text-white shadow-sm">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C8.686 2 6 4.686 6 8C6 11.5 4 14 4 15H20C20 14 18 11.5 18 8C18 4.686 15.314 2 12 2Z" fill="currentColor" opacity="0.9"/>
                <path d="M10 18C10 19.105 10.895 20 12 20C13.105 20 14 19.105 14 18H10Z" fill="currentColor"/>
              </svg>
            </div>
            <div>
              <span className="font-['Manrope'] font-extrabold text-lg text-[#071421] tracking-tight">
                branding<span className="text-[#087cf2]">bells</span>
              </span>
              <p className="text-[10px] text-[#9ba8b6] font-semibold uppercase tracking-wider">
                Healthcare Digital Marketing
              </p>
            </div>
          </div>

          <div>
            <small className="block text-[9px] uppercase tracking-[0.16em] text-[#9ba8b6]">
              Location & Headquarters
            </small>
            <strong className="block font-['Manrope'] font-bold text-[13px] text-[#071421] mt-0.5">
              Hyderabad · Telangana · India
            </strong>
          </div>

          <a
            href="mailto:hello@brandingbells.in"
            className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#071421] hover:text-[#087cf2] transition-colors"
          >
            <span>hello@brandingbells.in</span>
            <ArrowUpRight className="w-4 h-4 text-[#087cf2]" />
          </a>
        </div>

        {/* Bottom Tier */}
        <div className="border-t border-[#dfe7ef] pt-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[#9ba7b4] text-[10px]">
          <span>© 2026 Branding Bells. All rights reserved.</span>
          <span>Branding · SEO · Content · Performance · Web</span>
        </div>

        {/* Sub-footer Links */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap gap-5 text-[11px] text-[#6e7d8e]">
          <a href="#home" className="hover:text-[#087cf2] transition-colors">Home</a>
          <a href="#services" className="hover:text-[#087cf2] transition-colors">Services</a>
          <a href="#clients" className="hover:text-[#087cf2] transition-colors">Clients</a>
          <a href="#expertise" className="hover:text-[#087cf2] transition-colors">Healthcare Marketing</a>
          <a href="#services" className="hover:text-[#087cf2] transition-colors">Healthcare SEO</a>
          <a href="#contact" className="hover:text-[#087cf2] transition-colors">Google Business Profile Audit</a>
          <a href="#contact" className="hover:text-[#087cf2] transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  )
}

