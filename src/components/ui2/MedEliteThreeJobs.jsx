import { Search, HeartHandshake, CalendarCheck2 } from 'lucide-react'

export default function MedEliteThreeJobs() {
  const jobs = [
    {
      num: "01",
      title: "Dominate Google 3-Pack & AI",
      icon: Search,
      subtitle: "Permanent #1 visibility for life-critical procedures.",
      desc: "Lock the top position when prospective patients search for super-specialty treatments, surgical centers, and emergency care across your city's Google Map 3-pack, organic search, and AI answer engines."
    },
    {
      num: "02",
      title: "Build Doctor Authority",
      icon: HeartHandshake,
      subtitle: "Patients choose doctors, not corporate slogans.",
      desc: "We film high-production doctor explanation reels and patient outcome testimonials. Authentic surgeon video presence establishes instant clinical trust, reducing consultation hesitation."
    },
    {
      num: "03",
      title: "90-Second WhatsApp BPO Desk",
      icon: CalendarCheck2,
      subtitle: "Immediate qualification and confirmed OPD calendar locks.",
      desc: "Incoming patient inquiries are contacted within 90 seconds by trained healthcare tele-callers and WhatsApp automated bots to assess urgency, explain hospital fees, and lock confirmed consultations."
    }
  ]

  return (
    <section className="py-24 bg-white border-b border-[#072a46]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#072a46] flex items-center justify-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#fbe70a]" />
            THE HEALTH CRAFT ACQUISITION FORMULA
          </span>
          <h2 className="font-['Newsreader',Georgia,serif] text-4xl sm:text-5xl font-medium text-[#072a46] leading-[1.15]">
            Hospital patient acquisition<br />
            <span className="italic font-normal underline decoration-[#fbe70a] decoration-4 underline-offset-8">has three vital pillars.</span>
          </h2>
          <p className="text-[17px] text-[#475569] leading-relaxed">
            Every digital hospital campaign we engineer is strictly calibrated to synchronize these three core pillars.
          </p>
        </div>

        {/* 3 Numbered Columns in Logo Blue and Yellow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {jobs.map((job) => {
            const Icon = job.icon
            return (
              <div 
                key={job.num}
                className="bg-[#fbfcfd] p-8 sm:p-10 rounded-3xl border-2 border-[#072a46]/8 flex flex-col justify-between hover:border-[#fbe70a] hover:shadow-xl transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-['Newsreader',Georgia,serif] text-4xl font-bold text-[#072a46] italic">
                      {job.num}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-[#fbe70a]/20 border border-[#fbe70a] flex items-center justify-center text-[#072a46] group-hover:scale-110 group-hover:bg-[#fbe70a] transition-all">
                      <Icon className="w-5 h-5 stroke-[2.2]" />
                    </div>
                  </div>

                  <h3 className="font-['Newsreader',Georgia,serif] text-2xl sm:text-3xl font-bold text-[#072a46] mb-3">
                    {job.title}
                  </h3>

                  <p className="text-[14px] font-bold text-[#072a46] mb-4">
                    {job.subtitle}
                  </p>

                  <p className="text-[15px] text-[#475569] leading-relaxed">
                    {job.desc}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#072a46]/10 flex items-center gap-2 text-[12px] font-bold text-[#072a46] uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-[#fbe70a]" />
                  <span>HCM Core Engine {job.num}</span>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
