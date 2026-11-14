import { CheckCircle2 } from 'lucide-react'

export default function MedEliteProcess() {
  const steps = [
    {
      num: "01",
      title: "Hospital audit & territory analysis",
      desc: "We analyze your catchment area, current Google map rank, competitor hospital spend, and existing OPD leakages across key surgical specialties."
    },
    {
      num: "02",
      title: "Doctor video & procedure funnels",
      desc: "Our production team records cinematic authority video masterclasses with your surgeons and builds high-converting clinical landing pages."
    },
    {
      num: "03",
      title: "90-second WhatsApp CRM integration",
      desc: "We configure automated WhatsApp bots and train our medical tele-calling desk to handle patient queries, assess clinical urgency, and verify intent."
    },
    {
      num: "04",
      title: "OPD launch & revenue scale",
      desc: "Campaigns go live with synchronized Google 3-Pack ads, real-time hospital calendar booking, and monthly verified patient consultation reporting."
    }
  ]

  return (
    <section className="py-24 bg-[#fbfcfd] border-b border-[#072a46]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#072a46] flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#fbe70a]" />
            OUR 4-STAGE GROWTH PROTOCOL
          </span>
          <h2 className="font-['Newsreader',Georgia,serif] text-4xl sm:text-5xl font-medium text-[#072a46] leading-[1.1]">
            What working with<br />
            <span className="italic font-normal underline decoration-[#fbe70a] decoration-4 underline-offset-8">Health Craft Media looks like.</span>
          </h2>
          <p className="text-[17px] text-[#475569] leading-relaxed max-w-2xl">
            A structured, clinical growth rollout engineered to integrate seamlessly into your hospital administration and OPD workflow.
          </p>
        </div>

        {/* 4 Process Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item) => (
            <div 
              key={item.num}
              className="bg-white p-7 rounded-2xl border-2 border-[#072a46]/8 flex flex-col justify-between hover:border-[#fbe70a] hover:shadow-md transition-all duration-200"
            >
              <div>
                <span className="font-['Newsreader',Georgia,serif] text-2xl font-bold text-[#072a46] italic block mb-5">
                  Phase {item.num}
                </span>
                <h3 className="font-['Newsreader',Georgia,serif] text-xl font-bold text-[#072a46] mb-3">
                  {item.title}
                </h3>
                <p className="text-[14px] text-[#475569] leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-bold text-[#072a46] uppercase tracking-wider">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#072a46] fill-[#fbe70a]" />
                <span>Protocol Verified</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
