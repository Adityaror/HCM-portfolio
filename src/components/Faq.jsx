import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(0)

  const faqs = [
    {
      q: 'Do you specialise in clinics and hospitals?',
      a: 'Yes. The agency is positioned specifically around healthcare businesses in Hyderabad, including clinics, hospitals, doctors and diagnostic brands.',
    },
    {
      q: 'Can you help a clinic rank on Google?',
      a: 'We build and execute an SEO strategy designed to improve organic visibility and search rankings. Rankings are never guaranteed because Google results depend on competition, authority, relevance and continuous algorithmic factors.',
    },
    {
      q: 'Do you handle Google Business Profile and local SEO?',
      a: 'Yes. Local search is integrated with service pages, location relevance, review generation strategy, citations and Google Business Profile optimisation.',
    },
    {
      q: 'Will the website be SEO-ready from day one?',
      a: 'Yes. The structure includes semantic headings, metadata, canonical URLs, internal linking, structured data schema, descriptive image text, sitemap and robots directives.',
    },
  ]

  return (
    <section className="py-24 sm:py-36 bg-[#f7f9fc]">
      <div className="max-w-[1180px] w-[calc(100%-52px)] mx-auto grid grid-cols-1 lg:grid-cols-[0.75fr_1.25fr] gap-12 lg:gap-24">
        {/* Left Heading */}
        <div>
          <div className="text-[10px] uppercase font-extrabold tracking-[0.18em] text-[#087cf2] mb-3">
            07 / FAQ
          </div>
          <h2 className="font-['Manrope'] font-extrabold text-[36px] sm:text-[48px] lg:text-[58px] leading-[0.98] tracking-[-0.055em] text-[#071421]">
            Before we<br />
            <em className="font-['Playfair_Display'] font-semibold italic text-[#087cf2]">get started.</em>
          </h2>
        </div>

        {/* Right Accordion List */}
        <div>
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx
            return (
              <div
                key={idx}
                className="border-t border-[#dfe7ef] last:border-b py-5"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full text-left flex items-center justify-between gap-4 font-['Manrope'] font-bold text-[16px] sm:text-[17px] text-[#071421] hover:text-[#087cf2] transition-colors"
                >
                  <span>{faq.q}</span>
                  <span className="text-[#087cf2] shrink-0">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-3.5 text-[#788596] text-[13.5px] sm:text-[14px] leading-[1.7] max-w-[700px]">
                    {faq.a}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

