import { ArrowUpRight } from 'lucide-react'

export default function Insights() {
  const articles = [
    {
      tag: 'SEO / HYDERABAD',
      title: 'How clinics can build a stronger local search presence',
      desc: 'Location relevance, service architecture and the signals that help patients discover you.',
    },
    {
      tag: 'CONTENT / HEALTHCARE',
      title: 'What patients actually need from a healthcare website',
      desc: 'Design information around confidence, clarity, proof and the next useful action.',
    },
    {
      tag: 'GROWTH / HOSPITALS',
      title: 'From “hospital near me” to a qualified enquiry',
      desc: 'Connect search intent to the right service page, proof and conversion path.',
    },
  ]

  return (
    <section id="insights" className="py-24 sm:py-36 bg-white">
      <div className="max-w-[1180px] w-[calc(100%-52px)] mx-auto">
        {/* Section Head */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <div className="text-[10px] uppercase font-extrabold tracking-[0.18em] text-[#087cf2] mb-3">
              06 / INSIGHTS
            </div>
            <h2 className="font-['Manrope'] font-extrabold text-[36px] sm:text-[48px] lg:text-[60px] leading-[0.98] tracking-[-0.055em] text-[#071421]">
              Useful thinking for<br />
              <em className="font-['Playfair_Display'] font-semibold italic text-[#087cf2]">healthcare growth.</em>
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#087cf2] hover:underline"
          >
            <span>Get the healthcare SEO checklist</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 3 Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {articles.map((art, idx) => (
            <article
              key={idx}
              className="border border-[#dfe7ef] p-7 rounded-[22px] min-h-[290px] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_25px_55px_rgba(9,46,80,0.1)] group bg-white"
            >
              <div>
                <small className="block text-[9px] uppercase tracking-[0.18em] font-extrabold text-[#087cf2] mb-12">
                  {art.tag}
                </small>
                <h3 className="font-['Manrope'] font-bold text-[21px] sm:text-[23px] leading-[1.2] tracking-[-0.03em] text-[#071421] mb-4 group-hover:text-[#087cf2] transition-colors">
                  {art.title}
                </h3>
              </div>
              <p className="text-[12.5px] leading-[1.7] text-[#7c8999]">
                {art.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

