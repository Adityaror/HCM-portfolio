import { useState } from 'react'
import { Plus, Minus, HelpCircle } from 'lucide-react'

export default function FluxFaq() {
  const [openIdx, setOpenIdx] = useState(0)

  const faqs = [
    {
      q: 'Who do you work with?',
      a: 'We work with health and wellness professionals who want their online presence to reflect the care and expertise they bring to their work. That includes multi-specialty hospitals, chiropractors, physical therapists, dentists, medical spas, naturopathic doctors, wellness coaches, nutritionists, mental health practices, skincare clinics, and surgical practices.',
    },
    {
      q: 'Do you offer both branding and websites?',
      a: 'Yes. Most of our clients come to us for both, since a strong brand and a high-converting website perform best when they are built together in tandem. We also take on branding-only or website-only projects if you already have an established visual identity.',
    },
    {
      q: 'What does the free audit cover?',
      a: 'Our complimentary 9-point audit inspects your current website for patient trust signals, mobile usability, appointment conversion roadblocks, Google Core Web Vitals speed scores, and local search visibility. We provide actionable screen recordings and feedback with zero sales pressure.',
    },
    {
      q: 'How much does a project cost?',
      a: 'Projects vary based on scope. Full website design and build sprints typically start between $3,500 and $8,500 depending on custom feature requirements, physician profiles, and booking integrations. Complete branding packages range from $2,000 to $4,500. We offer clear milestone-based pricing with no hidden fees.',
    },
    {
      q: 'How long does a project take?',
      a: 'A typical end-to-end branding and website sprint takes 4 to 6 weeks from kick-off to launch. We maintain rapid momentum with weekly staging demos and structured feedback windows so your practice goes live on schedule.',
    },
    {
      q: 'How do I get started?',
      a: 'Click "Contact Us" or "Get a Free Audit" to submit your practice details. We review your site and clinical goals, followed by an introductory 25-minute strategy call to align on scope, deliverables, and timeline.',
    },
  ]

  const toggle = (idx) => {
    setOpenIdx(openIdx === idx ? -1 : idx)
  }

  return (
    <section id="faq" className="py-24 sm:py-32 bg-[#141414] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Title & Lead */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#87E64B] tracking-wider uppercase w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-[#87E64B]" />
              FAQs
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#FFF5ED] tracking-tight leading-[1.15]">
              Questions About<br />Working Together?
            </h2>

            <p className="text-base text-[#FFF5ED]/60 leading-relaxed max-w-md">
              Find answers about our design sprints, free practice audit, pricing, and what to expect from your project.
            </p>

            <div className="mt-4 p-5 rounded-2xl bg-[#1c1c1c] border border-white/10 flex items-start gap-3.5">
              <HelpCircle className="w-5 h-5 text-[#87E64B] shrink-0 mt-0.5" />
              <div className="text-xs text-[#FFF5ED]/80 leading-relaxed">
                Have a unique requirement or question not listed here? Email us directly at{' '}
                <a href="mailto:growth@healthcraftmedia.com" className="text-[#87E64B] underline font-semibold">
                  growth@healthcraftmedia.com
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Accordion List */}
          <div className="lg:col-span-7 flex flex-col gap-3.5">
            {faqs.map((faq, idx) => {
              const isOpen = openIdx === idx

              return (
                <div
                  key={idx}
                  className={`rounded-2xl transition-all duration-300 border ${
                    isOpen
                      ? 'bg-[#1e1e1e] border-[#87E64B]/40 shadow-xl'
                      : 'bg-[#181818] border-white/5 hover:border-white/15'
                  }`}
                >
                  <button
                    onClick={() => toggle(idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base sm:text-lg font-bold text-[#FFF5ED]">
                      {faq.q}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen ? 'bg-[#87E64B] text-[#121212]' : 'bg-white/5 text-white'
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4 stroke-[2.5]" /> : <Plus className="w-4 h-4 stroke-[2.5]" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-[#FFF5ED]/70 leading-relaxed border-t border-white/5">
                      {faq.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

