import { ArrowUpRight } from 'lucide-react'

export default function Services() {
  const services = [
    {
      num: '01',
      title: 'Healthcare SEO',
      desc: 'Search strategy, keyword architecture, service pages, technical SEO, internal linking and content designed around real patient intent.',
      link: '#contact',
      linkLabel: 'Explore healthcare SEO',
      icon: '⌁',
    },
    {
      num: '02',
      title: 'Hospital & Clinic Local SEO',
      desc: 'Build visibility across Hyderabad searches with location pages, Google Business Profile strategy, reviews, citations and local relevance.',
      link: '#contact',
      linkLabel: 'Explore local growth',
      icon: '◎',
    },
    {
      num: '03',
      title: 'Healthcare Content',
      desc: 'Doctor-led, patient-first content that answers questions clearly while strengthening topical authority and organic discovery.',
      link: '#contact',
      linkLabel: 'Plan your content',
      icon: '✦',
    },
    {
      num: '04',
      title: 'Healthcare Websites',
      desc: 'Premium, fast websites with clean information architecture, conversion paths, schema, mobile UX and SEO-ready foundations.',
      link: '#contact',
      linkLabel: 'Build a better website',
      icon: '↗',
    },
    {
      num: '05',
      title: 'Performance Marketing',
      desc: 'Google and social campaigns aligned with services, locations, landing pages and measurable lead goals.',
      link: '#contact',
      linkLabel: 'Discuss performance',
      icon: '◒',
    },
  ]

  return (
    <section id="services" className="py-24 sm:py-36 bg-[#f7f9fc]">
      <div className="max-w-[1180px] w-[calc(100%-52px)] mx-auto">
        {/* Section Head */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <div className="text-[10px] uppercase font-extrabold tracking-[0.18em] text-[#087cf2] mb-3">
              03 / CAPABILITIES
            </div>
            <h2 className="font-['Manrope'] font-extrabold text-[38px] sm:text-[50px] lg:text-[62px] leading-[0.98] tracking-[-0.055em] text-[#071421]">
              Everything your<br />
              <em className="font-['Playfair_Display'] font-semibold italic text-[#087cf2]">search presence</em> needs.
            </h2>
          </div>
          <p className="max-w-[340px] text-[#778597] text-[14px] leading-[1.7]">
            Designed as a connected growth system, not a menu of disconnected services.
          </p>
        </div>

        {/* Services List */}
        <div className="border-t border-[#d8e1ea]">
          {services.map((item) => (
            <article
              key={item.num}
              className="group grid grid-cols-[40px_1fr] sm:grid-cols-[70px_1fr_70px] items-start gap-5 py-8 border-b border-[#d8e1ea] transition-all duration-300 hover:pl-3.5 hover:bg-gradient-to-r hover:from-white/80 hover:to-transparent"
            >
              <span className="text-[11px] font-extrabold text-[#087cf2]">
                {item.num}
              </span>
              <div>
                <h3 className="font-['Manrope'] font-bold text-[22px] sm:text-[26px] tracking-[-0.025em] text-[#071421] mb-2 group-hover:text-[#087cf2] transition-colors">
                  {item.title}
                </h3>
                <p className="max-w-[650px] text-[#758396] text-[13.5px] sm:text-[14px] leading-[1.65] mb-4">
                  {item.desc}
                </p>
                <a
                  href={item.link}
                  className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#087cf2] hover:underline"
                >
                  <span>{item.linkLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="hidden sm:block text-right font-serif text-3xl text-[#a9cbe9] group-hover:text-[#087cf2] transition-colors">
                {item.icon}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

