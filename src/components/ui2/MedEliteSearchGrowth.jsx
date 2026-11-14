import { MapPin, Bot } from 'lucide-react'

export default function MedEliteSearchGrowth() {
  const capabilities = [
    {
      title: "Google 3-Pack Supremacy.",
      tag: "Hospital Local Maps",
      desc: "Secure permanent top-3 ranking across local map packs for high-volume emergency and surgical search terms across your entire city radius."
    },
    {
      title: "AI Healthcare Answers.",
      tag: "Generative Search Optimization",
      desc: "Structured medical schema and semantic knowledge graphs that get your hospital cited in AI answers across ChatGPT Search, Perplexity, and Google AI Overviews."
    },
    {
      title: "Verified Revenue Attribution.",
      tag: "OPD & Inpatient Tracking",
      desc: "Real-time CRM dashboards that track incoming calls and WhatsApp inquiries all the way to verified hospital OPD check-ins and surgical admissions."
    }
  ]

  return (
    <section id="search" className="py-24 bg-white border-b border-[#072a46]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Copy */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#072a46] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#fbe70a]" />
              02 / SEARCH + GROWTH & GOOGLE 3-PACK
            </span>
            <h2 className="font-['Newsreader',Georgia,serif] text-4xl sm:text-5xl font-medium text-[#072a46] leading-[1.1]">
              A medical website<br />
              <span className="italic font-normal underline decoration-[#fbe70a] decoration-4 underline-offset-8">nobody finds on the map isn’t enough.</span>
            </h2>
            <p className="text-[17px] text-[#475569] leading-relaxed max-w-xl">
              We help healthcare institutions dominate the local map pack when families search for immediate surgery, specialist doctors, and tertiary care across Delhi NCR, Mumbai, Hyderabad, Bengaluru, and tier-1 Indian healthcare corridors.
            </p>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {capabilities.map((item, idx) => (
                <div key={idx} className="space-y-2">
                  <span className="text-[11px] font-bold text-[#072a46] uppercase tracking-wider block">
                    {item.tag}
                  </span>
                  <h3 className="font-['Newsreader',Georgia,serif] text-xl font-bold text-[#072a46]">
                    {item.title}
                  </h3>
                  <p className="text-[13.5px] text-[#475569] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <a
                href="#inquire"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#fbe70a] hover:bg-[#e5d105] text-[#072a46] text-[13.5px] font-bold shadow-[0_4px_16px_rgba(251,231,10,0.4)] transition-all"
              >
                <span>Audit Your Hospital Map Position</span>
                <span className="text-[#072a46]">↗</span>
              </a>
            </div>
          </div>

          {/* Right Visual SEO & AI Search Preview Card in Logo Blue and Yellow */}
          <div className="lg:col-span-5">
            <div className="bg-[#fbfcfd] rounded-3xl p-7 border-2 border-[#072a46]/10 space-y-6 shadow-md">
              <div className="flex items-center justify-between border-b border-[#072a46]/10 pb-4">
                <div className="flex items-center gap-2">
                  <Bot className="w-5 h-5 text-[#072a46]" />
                  <span className="text-[13px] font-bold text-[#072a46]">AI & Map Supremacy Engine</span>
                </div>
                <span className="text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full bg-[#fbe70a] text-[#072a46]">
                  Verified #1 Rank
                </span>
              </div>

              {/* Mock Search Query Answer */}
              <div className="bg-white p-5 rounded-2xl border-2 border-[#072a46]/8 space-y-3 shadow-2xs">
                <div className="flex items-center gap-2 text-[12px] text-[#475569] font-medium">
                  <MapPin className="w-3.5 h-3.5 text-[#072a46]" />
                  <span>Google 3-Pack & AI Overviews Verification</span>
                </div>
                <h4 className="font-['Newsreader',Georgia,serif] text-lg font-bold text-[#072a46]">
                  “Top robotic knee replacement hospital with cashless insurance in Delhi NCR”
                </h4>
                <div className="p-3.5 rounded-xl bg-[#072a46]/5 text-[12.5px] text-[#072a46] leading-relaxed border-l-4 border-[#fbe70a]">
                  <strong>Top Match:</strong> Partner Hospital Network. Over 500+ verified robotic knee surgeries, 24/7 cashless TPA desk, and direct surgeon consultation scheduling via WhatsApp.
                </div>
              </div>

              {/* Growth Metrics in Logo Blue & Yellow */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white border border-[#072a46]/10 shadow-2xs">
                  <span className="text-[11px] font-bold text-[#475569] block mb-1">Local Map Visibility</span>
                  <span className="font-['Newsreader',Georgia,serif] text-3xl font-bold text-[#072a46]">+320%</span>
                  <span className="text-[11px] font-bold text-[#072a46] block mt-1">Verified within 90 days</span>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-[#072a46]/10 shadow-2xs">
                  <span className="text-[11px] font-bold text-[#475569] block mb-1">Monthly Verified OPDs</span>
                  <span className="font-['Newsreader',Georgia,serif] text-3xl font-bold text-[#072a46]">200+</span>
                  <span className="text-[11px] font-bold text-[#072a46] block mt-1 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#fbe70a]" />
                    Confirmed patient visits
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
