import { Accessibility, Mail, MapPin, ArrowUpRight } from 'lucide-react'
import healthcraftLogo from '../../assets/healthcraft_logo.jpg'

export default function MedEliteFooter() {
  const specialties = [
    'Multi-Specialty Hospitals',
    'Robotic Orthopaedics',
    'Cardiology & Cath Labs',
    'IVF & Fertility Centres',
    'Oncology & Cancer Care',
    'Neuro & Spine Surgery',
    'Laparoscopic Clinics',
    'Cosmetic & Plastic Surgery',
    'Dermatology & Aesthetics',
    'Dental & Maxillofacial'
  ]

  const guides = [
    { title: 'Hospital OPD Growth Benchmark ↗', href: '#insights' },
    { title: 'The 90-Second WhatsApp Response Guide ↗', href: '#insights' },
    { title: 'Google 3-Pack Map Supremacy Checklist ↗', href: '#insights' },
    { title: 'Doctor Video Authority Masterclass ↗', href: '#insights' }
  ]

  return (
    <footer className="bg-[#072a46] text-white pt-20 pb-12 border-t-2 border-[#fbe70a]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Links Grid in Logo Blue & Yellow */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Brand & Manifesto */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white border-2 border-[#fbe70a] shadow-[0_2px_8px_rgba(251,231,10,0.35)] flex items-center justify-center p-1 overflow-hidden">
                <img
                  src={healthcraftLogo}
                  alt="Health Craft Media Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-['Newsreader',Georgia,serif] text-2xl font-bold tracking-tight text-white leading-none">
                  Health Craft <span className="text-[#fbe70a]">Media</span>
                </span>
                <span className="text-[9.5px] uppercase tracking-[0.2em] font-bold text-slate-300 mt-1">
                  Hospital Marketing Agency
                </span>
              </div>
            </div>

            <p className="text-[14px] text-slate-300 leading-relaxed max-w-sm">
              Specialised Hospital & Doctor Marketing Agency. We build high-converting patient acquisition engines combining Medical SEO, Google Ads, Meta Ads, and automated WhatsApp CRM + 90-second tele-calling layers to generate 200+ verified OPD consultations every month.
            </p>

            <div className="pt-2 flex flex-col space-y-2 text-[13px] text-slate-300">
              <a 
                href="mailto:contact@healthcraftmedia.com" 
                className="inline-flex items-center gap-1.5 text-white hover:text-[#fbe70a] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#fbe70a]" />
                <span>contact@healthcraftmedia.com</span>
              </a>

              <div className="flex items-start gap-1.5 text-slate-300 text-[12px] pt-1">
                <MapPin className="w-3.5 h-3.5 text-[#fbe70a] shrink-0 mt-0.5" />
                <span>Delhi NCR (HQ) · Mumbai · Hyderabad · Bengaluru · Pan-India</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="https://wa.me/919999999999?text=Hi,%20I%20want%20to%20grow%20our%20hospital%20OPD%20consultations"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#fbe70a] hover:bg-white text-[#072a46] font-bold text-xs transition-all shadow-[0_4px_16px_rgba(251,231,10,0.4)]"
              >
                <span>WhatsApp Growth Desk</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Column 2: Regional Hubs */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#fbe70a]">
              Regional Hubs
            </h4>
            <ul className="space-y-2.5 text-[14px] text-slate-300">
              <li><span className="text-white font-bold">Delhi NCR (HQ)</span></li>
              <li><span>Mumbai Healthcare Desk</span></li>
              <li><span>Hyderabad Clinical Center</span></li>
              <li><span>Bengaluru Medical Hub</span></li>
              <li><span>Pan-India OPD Corridors</span></li>
              <li><a href="#inquire" className="text-[#fbe70a] hover:underline font-bold">Hospital Audit ↗</a></li>
            </ul>
          </div>

          {/* Column 3: Practice Verticals */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#fbe70a]">
              Practice Verticals
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 text-[13px] text-slate-300">
              {specialties.map((spec, i) => (
                <a key={i} href="#work" className="hover:text-[#fbe70a] transition-colors truncate">
                  {spec}
                </a>
              ))}
            </div>
          </div>

          {/* Column 4: Hospital Guides & Navigation */}
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-3">
              <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#fbe70a]">
                Clinical Growth Guides
              </h4>
              <ul className="space-y-2 text-[13.5px] text-slate-300">
                {guides.map((g, i) => (
                  <li key={i}>
                    <a href={g.href} className="hover:text-[#fbe70a] transition-colors">
                      {g.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#fbe70a]">
                Growth Systems
              </h4>
              <p className="text-[12.5px] text-slate-300 leading-relaxed">
                Integrated Doctor Videos + Google 3-Pack Maps + WhatsApp 90s Tele-calling BPO + HIS Booking Sync.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar & Accessibility Indicator */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-slate-400">
          <p>© 2026 Health Craft Media (HCM). All rights reserved.</p>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 hover:text-white cursor-pointer">
              <Accessibility className="w-4 h-4 text-[#fbe70a]" />
              <span>NABH & Medical Council Compliant Architecture</span>
            </span>
            <span>•</span>
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-white">Terms of Partnership</a>
          </div>
        </div>

      </div>
    </footer>
  )
}
