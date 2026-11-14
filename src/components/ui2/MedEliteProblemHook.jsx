import { ArrowRight } from 'lucide-react'

export default function MedEliteProblemHook() {
  const frictionPoints = [
    {
      title: "Raw unverified leads",
      desc: "Traditional marketing agencies pass unverified contact numbers that bounce, fail to answer, or have zero clinical intent."
    },
    {
      title: "Delayed follow-up latency",
      desc: "When an anxious patient in acute pain inquires, waiting hours to call back results in over 70% booking with a competitor hospital."
    },
    {
      title: "Missing doctor video trust",
      desc: "Patients do not book surgical treatments from generic hospital billboards; they need to see and trust the operating surgeon's expertise."
    }
  ]

  return (
    <section className="py-20 bg-white border-y border-[#072a46]/10 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#072a46] flex items-center justify-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#fbe70a]" />
            THE HEALTHCARE CONVERSION PROBLEM
          </span>
          <h2 className="font-['Newsreader',Georgia,serif] text-3xl sm:text-4xl lg:text-5xl font-medium text-[#072a46] leading-tight">
            Leads don’t convert<br />
            <span className="italic font-normal underline decoration-[#fbe70a] decoration-3 underline-offset-6">without clinical speed.</span>
          </h2>
          <p className="text-[16px] sm:text-[18px] text-[#475569] leading-relaxed">
            While regular agencies deliver impressions and unverified clicks, hospitals and super-specialists struggle with empty OPD chairs and low treatment conversion.
          </p>
        </div>

        {/* 3 Friction Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {frictionPoints.map((item, index) => (
            <div 
              key={index} 
              className="bg-[#fbfcfd] p-8 rounded-2xl border-2 border-[#072a46]/8 hover:border-[#fbe70a] hover:shadow-lg transition-all duration-200"
            >
              <div className="w-8 h-8 rounded-full bg-[#fbe70a] flex items-center justify-center text-[#072a46] font-bold text-xs mb-5 shadow-xs">
                0{index + 1}
              </div>
              <h3 className="font-['Newsreader',Georgia,serif] text-xl font-bold text-[#072a46] mb-3">
                {item.title}
              </h3>
              <p className="text-[14.5px] text-[#475569] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Strategic Takeaway Banner in Exact Logo Blue and Yellow */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-[#072a46] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border-2 border-[#fbe70a]">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-['Newsreader',Georgia,serif] text-xl sm:text-2xl font-bold text-[#fbe70a]">
              The 90-Second WhatsApp CRM Advantage
            </h4>
            <p className="text-[14px] text-slate-200">
              Our tele-calling desk connects with incoming patients within 90 seconds to qualify treatment urgency and confirm consultations on your calendar.
            </p>
          </div>
          <a
            href="#inquire"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#fbe70a] hover:bg-[#e5d105] text-[#072a46] font-bold text-[13px] shadow-[0_4px_16px_rgba(251,231,10,0.4)] transition-all"
          >
            <span>See the 90s Funnel</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  )
}
