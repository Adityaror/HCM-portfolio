import { ArrowUpRight } from 'lucide-react'

export default function MedEliteInsights() {
  const articles = [
    {
      category: "Hospital Growth Strategy",
      title: "What does a verified surgical OPD patient actually cost in 2026?",
      excerpt: "A realistic economic analysis comparing digital acquisition costs against doctor referral commissions, aggregator fees, and traditional outdoor hoardings.",
      readTime: "6 min read"
    },
    {
      category: "Patient Conversion Science",
      title: "The 90-Second WhatsApp Response Window in Hospital Care",
      excerpt: "Why over 70% of anxious patients in acute pain book with another hospital if their digital inquiry isn't answered within 5 minutes, and how BPO automation fixes it.",
      readTime: "8 min read"
    },
    {
      category: "Local Map Supremacy",
      title: "Outranking Practo & Justdial on the Google 3-Pack Map",
      excerpt: "How hospital chains and specialist surgical clinics can permanently capture the #1 local map position without wasting lakhs on generic broad match PPC.",
      readTime: "5 min read"
    }
  ]

  return (
    <section id="insights" className="py-24 bg-white border-b border-[#072a46]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl space-y-4">
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#072a46] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#fbe70a]" />
              HOSPITAL GROWTH RESEARCH & BENCHMARKS
            </span>
            <h2 className="font-['Newsreader',Georgia,serif] text-4xl sm:text-5xl font-medium text-[#072a46] leading-[1.1]">
              Strategic insights for<br />
              <span className="italic font-normal underline decoration-[#fbe70a] decoration-4 underline-offset-8">hospital leadership & surgeons.</span>
            </h2>
            <p className="text-[17px] text-[#475569] leading-relaxed">
              Actionable essays on patient acquisition funnels, hospital marketing economics, and medical SEO realities.
            </p>
          </div>

          <a
            href="#insights"
            className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#072a46] hover:underline decoration-[#fbe70a] decoration-2 transition-colors"
          >
            <span>Explore all hospital insights</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* 3 Editorial Articles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((item, idx) => (
            <div 
              key={idx}
              className="bg-[#fbfcfd] p-8 rounded-3xl border-2 border-[#072a46]/8 flex flex-col justify-between hover:border-[#fbe70a] hover:shadow-xl transition-all duration-200 group cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#072a46] mb-5">
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#fbe70a]" />
                    {item.category}
                  </span>
                  <span className="text-slate-400 font-normal">{item.readTime}</span>
                </div>

                <h3 className="font-['Newsreader',Georgia,serif] text-2xl font-bold text-[#072a46] mb-3 group-hover:underline decoration-[#fbe70a] transition-all leading-snug">
                  {item.title}
                </h3>

                <p className="text-[14.5px] text-[#475569] leading-relaxed">
                  {item.excerpt}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-200 flex items-center justify-between text-[13px] font-bold text-[#072a46]">
                <span>Read analysis</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
