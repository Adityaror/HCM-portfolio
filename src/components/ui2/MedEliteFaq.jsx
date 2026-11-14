import { useState } from 'react'
import { Plus, Minus, ArrowUpRight } from 'lucide-react'

export default function MedEliteFaq({ onStartProject }) {
  const [openIdx, setOpenIdx] = useState(0)

  const faqs = [
    {
      q: "What does the Health Craft Media acquisition engine include?",
      a: "An integrated end-to-end hospital growth system: Doctor Authority Video Production, Google 3-Pack Local Map Optimization, High-Intent Surgical Search Ads, Automated WhatsApp Bot Funnels, and our proprietary 90-Second Medical Tele-calling Desk that qualifies patient urgency and locks confirmed OPD consultations on your hospital calendar. Partnerships are calibrated to generate 100 to 200+ verified monthly consultations."
    },
    {
      q: "How does the 90-second WhatsApp tele-calling desk operate?",
      a: "When an anxious patient submits an inquiry or messages your WhatsApp link, our automated bot captures symptoms and city details immediately. Within 90 seconds, our trained healthcare tele-callers contact the patient, answer doctor credential and fee questions, explain cashless insurance facilities, and confirm an OPD consultation slot."
    },
    {
      q: "Can you integrate with our existing Hospital Information System (HIS / HMS)?",
      a: "Yes. We configure seamless booking webhooks and calendar synchronization with leading healthcare software including Attune, KareXpert, MocDoc, Practo Ray, Cerner, or custom proprietary hospital databases."
    },
    {
      q: "How do you ensure medical advertising ethics and NABH compliance?",
      a: "We adhere strictly to National Medical Council guidelines and NABH patient privacy standards. We never publish unethical claims or misleading guarantees. All campaigns focus on authentic doctor qualifications, procedure education, and verifiable clinical facilities."
    },
    {
      q: "Which clinical specialties see the highest surgical conversion?",
      a: "Our highest surgical volume funnels are in Orthopaedics (Robotic Knee & Hip Replacements), Cardiology & Cath Lab interventions, IVF & Fertility Treatments, Oncology & Surgical Biopsies, Neuro Surgery & Spine, Laparoscopic Surgeries, and Cosmetic Aesthetics."
    },
    {
      q: "What is the timeline from agreement to full OPD launch?",
      a: "Our hospital onboarding protocol typically takes 14 to 21 business days. This includes catchment area auditing, doctor video production shoots, landing page deployment, and tele-calling desk training."
    }
  ]

  return (
    <section id="faq" className="py-24 bg-[#fbfcfd] border-b border-[#072a46]/10 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4 max-w-xl">
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#072a46] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#fbe70a]" />
              HOSPITAL LEADERSHIP FAQ
            </span>
            <h2 className="font-['Newsreader',Georgia,serif] text-4xl sm:text-5xl font-medium text-[#072a46] leading-[1.1]">
              Hospital questions.<br />
              <span className="italic font-normal underline decoration-[#fbe70a] decoration-4 underline-offset-8">Direct, transparent answers.</span>
            </h2>
            <p className="text-[17px] text-[#475569] leading-relaxed">
              Everything you need to know about scaling verified hospital patient consultations with zero junk leads.
            </p>
          </div>

          <a
            href="#inquire"
            onClick={onStartProject}
            className="shrink-0 inline-flex items-center gap-1.5 text-[14px] font-bold text-[#072a46] hover:underline decoration-[#fbe70a] decoration-2 transition-colors"
          >
            <span>Ask about your hospital</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Accordion list */}
        <div className="space-y-4">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border-2 border-[#072a46]/8 overflow-hidden shadow-2xs hover:border-[#fbe70a] transition-all duration-200"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full text-left p-6 sm:p-7 flex items-center justify-between gap-4 cursor-pointer focus:outline-hidden"
                  aria-expanded={isOpen}
                >
                  <h3 className="font-['Newsreader',Georgia,serif] text-xl sm:text-2xl font-bold text-[#072a46]">
                    {item.q}
                  </h3>
                  <div className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-200 ${
                    isOpen 
                      ? 'bg-[#072a46] text-[#fbe70a] border-[#072a46] rotate-180 shadow-xs' 
                      : 'bg-[#fbe70a]/20 text-[#072a46] border-[#fbe70a]'
                  }`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 sm:px-7 pb-7 pt-1 text-[15.5px] text-[#475569] leading-relaxed border-t border-slate-100 animate-in fade-in duration-200">
                    <p>{item.a}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
