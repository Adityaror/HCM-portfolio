import { Award } from 'lucide-react'
import doctorLeaderImg from '../../assets/hcm_doctor_leader.jpg'

export default function MedEliteFounder() {
  return (
    <section id="about" className="py-24 bg-white border-b border-[#072a46]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Leadership Portrait Frame in Pure Logo Blue and Yellow */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Image Frame in Exact Logo Blue */}
              <div className="rounded-3xl overflow-hidden bg-[#072a46] aspect-4/5 relative shadow-2xl border-2 border-[#fbe70a]">
                <div 
                  className="w-full h-full bg-cover bg-center flex flex-col justify-end p-8 text-white relative"
                  style={{
                    backgroundImage: `linear-gradient(to top, rgba(7, 42, 70, 0.97) 0%, rgba(7, 42, 70, 0.4) 60%, transparent 100%), url(${doctorLeaderImg})`
                  }}
                >
                  <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#fbe70a] mb-1 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#fbe70a]" />
                    HEALTH CRAFT MEDIA · LEADERSHIP
                  </span>
                  <h3 className="font-['Newsreader',Georgia,serif] text-3xl font-bold text-white mb-2">
                    Hospital Growth Specialists
                  </h3>
                  <p className="text-[13px] text-slate-200 leading-relaxed font-normal">
                    Over 8 years scaling patient acquisition, doctor authority branding, and surgical OPD funnels across India's leading medical networks.
                  </p>
                </div>
              </div>

              {/* Floating Pill Tag */}
              <div className="absolute -bottom-5 right-6 bg-white border-2 border-[#072a46] rounded-2xl p-4 shadow-xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#fbe70a] flex items-center justify-center text-[#072a46]">
                  <Award className="w-5 h-5 text-[#072a46]" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#072a46] block">
                    Pan-India Presence
                  </span>
                  <span className="text-[13.5px] font-bold text-[#072a46]">
                    Delhi NCR · Mumbai · Hyderabad
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Right: Senior Commitment Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#072a46] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#fbe70a]" />
              SENIOR ATTENTION. CLINICAL RIGOR.
            </span>
            
            <h2 className="font-['Newsreader',Georgia,serif] text-4xl sm:text-5xl font-medium text-[#072a46] leading-[1.15]">
              Senior leadership,<br />
              <span className="italic font-normal underline decoration-[#fbe70a] decoration-4 underline-offset-8">from clinical strategy to OPD bookings.</span>
            </h2>

            <div className="space-y-4 text-[16.5px] text-[#475569] leading-relaxed font-normal">
              <p>
                At conventional digital agencies, hospital accounts are handed off to fresh graduates who have never stepped inside an operating theater, don’t understand surgical risk profiles, and treat doctor leads like retail shoppers.
              </p>
              <p>
                At Health Craft Media, your growth strategy is directed by healthcare marketing veterans who understand hospital economics, bed occupancy, NABH compliance, and high-ticket surgery funnels.
              </p>
              <p className="font-bold text-[#072a46]">
                We partner with a selective roster of hospital chains, high-volume surgical centers, and leading doctors nationwide to ensure dedicated attention and zero competitive conflicts within the same territory.
              </p>
            </div>

            {/* Inclusions summary pills in Logo Blue & Yellow */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-[#072a46]/5 border border-[#072a46]/10">
                <span className="text-[11px] text-[#072a46] uppercase font-bold block mb-1">Direct Strategy</span>
                <span className="text-[13px] font-bold text-[#072a46]">No junior middlemen</span>
              </div>
              <div className="p-4 rounded-xl bg-[#072a46]/5 border border-[#072a46]/10">
                <span className="text-[11px] text-[#072a46] uppercase font-bold block mb-1">90s Tele-calling</span>
                <span className="text-[13px] font-bold text-[#072a46]">Trained medical callers</span>
              </div>
              <div className="p-4 rounded-xl bg-[#fbe70a]/20 border-2 border-[#fbe70a]">
                <span className="text-[11px] text-[#072a46] uppercase font-bold block mb-1">Verified OPDs</span>
                <span className="text-[13px] font-bold text-[#072a46]">200+ target monthly</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
