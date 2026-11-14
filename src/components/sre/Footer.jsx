import healthcraftLogo from '../../assets/healthcraft_logo.jpg'
import { Mail, MapPin, ArrowUpRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#030508] text-white border-t border-slate-800 pt-16 pb-12" id="contact">
      <div className="max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">

          {/* Brand Info (2 cols) */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="w-[50px] h-[50px] rounded-xl bg-white border border-slate-200 shadow-md flex items-center justify-center p-1 overflow-hidden">
                <img
                  src={healthcraftLogo}
                  alt="Health Craft Media Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-['Space_Grotesk'] font-bold text-xl tracking-tight text-white leading-none">
                  Health Craft<span className="text-[#fedb00]"> Media</span>
                </span>
                <span className="text-[9.5px] uppercase tracking-[0.2em] font-extrabold text-[#00b9e4] mt-1">
                  Hospital Marketing Agency
                </span>
              </div>
            </div>

            <p className="text-slate-400 text-[13.5px] leading-relaxed max-w-[420px]">
              Specialised Hospital & Doctor Marketing Agency. We build high-converting patient acquisition engines combining Medical SEO, Google Ads, Meta Ads, and automated WhatsApp CRM + 90-second tele-calling layers to generate 200+ verified OPD patient consultations every month.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-[13px] text-slate-300">
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#fedb00] text-[#030508] font-bold hover:bg-white transition-all text-xs"
              >
                <span>WhatsApp Us</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="mailto:contact@healthcraftmedia.com"
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#00b9e4] transition-colors text-xs font-semibold"
              >
                <Mail className="w-3.5 h-3.5 text-[#00b9e4]" />
                <span>contact@healthcraftmedia.com</span>
              </a>
            </div>

            <div className="text-[12px] text-slate-500 font-medium pt-2 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#fedb00]" />
              <span>Delhi NCR (HQ) · Mumbai · Hyderabad · Bengaluru · Pan-India Healthcare Corridors</span>
            </div>
          </div>

          {/* Column 1: Hospital Desks */}
          <div>
            <h4 className="font-['Space_Grotesk'] font-bold text-[14px] text-[#fedb00] uppercase tracking-wider mb-4">
              Regional Hubs
            </h4>
            <ul className="space-y-2.5 text-[13px] text-slate-400">
              <li className="hover:text-white transition-colors">

              </li>
              <li className="hover:text-white transition-colors">Mumbai Healthcare Desk</li>
              <li className="hover:text-white transition-colors">Hyderabad Clinical Center</li>
              <li className="hover:text-white transition-colors">Bengaluru Medical Hub</li>
              <li className="hover:text-white transition-colors">Pan-India OPD Networks</li>
            </ul>
          </div>

          {/* Column 2: Growth Systems */}
          <div>
            <h4 className="font-['Space_Grotesk'] font-bold text-[14px] text-[#fedb00] uppercase tracking-wider mb-4">
              Patient Systems
            </h4>
            <ul className="space-y-2.5 text-[13px] text-slate-400">
              <li className="hover:text-white transition-colors">90-Sec WhatsApp Tele-calling</li>
              <li className="hover:text-white transition-colors">Hospital & Clinic Local SEO</li>
              <li className="hover:text-white transition-colors">High-Intent Google Ads</li>
              <li className="hover:text-white transition-colors">Doctor Personal Branding</li>
              <li className="hover:text-white transition-colors">OPD Patient Funnel Optimization</li>
            </ul>
          </div>

          {/* Column 3: Quick Navigation */}
          <div>
            <h4 className="font-['Space_Grotesk'] font-bold text-[14px] text-[#fedb00] uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-[13px] text-slate-400">
              <li><a href="#about" className="hover:text-[#00b9e4] transition-colors">Agency Overview</a></li>
              <li><a href="#services" className="hover:text-[#00b9e4] transition-colors">Practice Verticals</a></li>
              <li><a href="#why-us" className="hover:text-[#00b9e4] transition-colors">Why Hospitals Choose Us</a></li>
              <li><a href="#network" className="hover:text-[#00b9e4] transition-colors">Acquisition Network</a></li>
              <li>
                <a
                  href="https://healthcraft2.dsdspl.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#fedb00] hover:text-white transition-colors"
                >
                  <span>Live Platform Portal</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Health Craft Media. All rights reserved. Patient Acquisition & Healthcare Marketing System.</p>
          <div className="flex items-center gap-6 text-slate-400">
            <span className="hover:text-white cursor-pointer transition-colors">Medical Ethics Compliant</span>
            <span className="hover:text-white cursor-pointer transition-colors">Patient Data Confidentiality</span>
            <span className="hover:text-white cursor-pointer transition-colors">ROI Attribution</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
