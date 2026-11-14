import { ArrowUpRight, Check } from 'lucide-react'

export default function MedEliteWork() {
  const caseStudies = [
    {
      id: "tertiary-hospital-delhi",
      eyebrow: "TERTIARY HOSPITAL CHAIN · DELHI NCR (250 BEDS)",
      title: "Apex Multi-Specialty Hospital.",
      tagline: "“Dominating Google 3-Pack across 18 surgical specialties.”",
      challenge: "Transforming high-volume digital clicks into verified inpatient bed occupancy and confirmed surgical consultations without relying on broker referrals.",
      deliverables: ["Google 3-Pack Map Supremacy", "Doctor Video Production", "90-Sec WhatsApp Tele-calling", "OPD Calendar Integration", "Targeted Surgical Ads"],
      integration: "Hospital HIS / HMS Sync",
      quote: "Health Craft Media increased our surgical admissions and verified OPD consultations by 320% within 4 months. Their 90-second tele-calling response is revolutionary.",
      doctor: "Chief Operating Officer, 250-Bed Tertiary Hospital, Delhi NCR"
    },
    {
      id: "ortho-joint-mumbai",
      eyebrow: "SURGICAL SPECIALTY CLINIC · MUMBAI",
      title: "Maxima Robotic Joint Center.",
      tagline: "“High-ticket robotic knee and hip replacement acquisition.”",
      challenge: "Educate anxious arthritis patients on robotic joint replacement advantages and eliminate the friction of insurance approval and pre-consultation qualification.",
      deliverables: ["Surgeon Authority Branding", "High-Intent Google Search Ads", "Insurance TPA Pre-Check Funnel", "WhatsApp Tele-counseling"],
      integration: "Surgeon OPD Scheduling",
      quote: "We went from 35 monthly robotic joint consultations to over 140 confirmed OPD visits every month. The quality of patients walking into our clinic is exceptional.",
      doctor: "Senior Robotic Joint Surgeon & Managing Director, Mumbai"
    },
    {
      id: "ivf-fertility-hyderabad",
      eyebrow: "IVF & FERTILITY NETWORK · HYDERABAD & BENGALURU",
      title: "NovaBloom Fertility Institutes.",
      tagline: "“Empathetic, confidential patient acquisition.”",
      challenge: "Build dignified, culturally sensitive digital touchpoints that give distressed couples immediate access to fertility specialists while maintaining absolute confidentiality.",
      deliverables: ["Confidential WhatsApp Assistant", "Localized Fertility SEO Clusters", "Doctor Credibility Masterclasses", "Lead Nurturing Sequences"],
      integration: "Private Embryology Booking",
      quote: "Health Craft Media understands the deep emotional nuances of fertility care. Our cost per verified patient consultation dropped by 54% in Hyderabad.",
      doctor: "Clinical Director, NovaBloom Fertility Institutes"
    }
  ]

  return (
    <section id="work" className="py-24 bg-[#fbfcfd] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#072a46] flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#fbe70a]" />
            HOSPITAL GROWTH CASE STUDIES
          </span>
          <h2 className="font-['Newsreader',Georgia,serif] text-4xl sm:text-5xl font-medium text-[#072a46] leading-[1.1]">
            Healthcare institutions.<br />
            <span className="italic font-normal underline decoration-[#fbe70a] decoration-4 underline-offset-8">Real patient growth, verified in OPD.</span>
          </h2>
          <p className="text-[17px] text-[#475569] leading-relaxed max-w-2xl">
            We don't count impressions or clicks. We measure confirmed doctor OPD consultations, surgical inpatient conversions, and hospital bed occupancy.
          </p>
        </div>

        {/* Case Study Cards Stack */}
        <div className="space-y-16">
          {caseStudies.map((study, idx) => (
            <div 
              key={study.id}
              className="bg-white rounded-3xl border-2 border-[#072a46]/10 overflow-hidden shadow-[0_15px_40px_rgba(7,42,70,0.06)] hover:shadow-[0_20px_50px_rgba(7,42,70,0.12)] hover:border-[#fbe70a] transition-all duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                
                {/* Left Visual Banner in Exact Logo Blue with Yellow Accents */}
                <div className="lg:col-span-5 bg-[#072a46] p-8 sm:p-10 text-white flex flex-col justify-between relative overflow-hidden min-h-[340px]">
                  {/* Subtle decorative circles */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-[#fbe70a]/5 rounded-full blur-2xl pointer-events-none" />
                  
                  <div>
                    <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#fbe70a] block mb-2">
                      VERIFIED CASE 0{idx + 1}
                    </span>
                    <h3 className="font-['Newsreader',Georgia,serif] text-3xl font-medium text-white mb-2">
                      {study.title}
                    </h3>
                    <p className="text-[13px] text-slate-200 italic font-serif">
                      {study.tagline}
                    </p>
                  </div>

                  {/* Testimonial Quote in Banner */}
                  <div className="mt-8 pt-6 border-t border-white/15">
                    <p className="text-[13.5px] leading-relaxed text-white/90 italic mb-2">
                      "{study.quote}"
                    </p>
                    <span className="text-[11px] font-bold text-[#fbe70a] block">
                      — {study.doctor}
                    </span>
                  </div>
                </div>

                {/* Right Details Panel */}
                <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between space-y-8">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#072a46]">
                        {study.eyebrow}
                      </span>
                      <span className="text-[12px] font-bold text-[#072a46] bg-[#fbe70a] px-3.5 py-1 rounded-full shadow-2xs">
                        {study.integration}
                      </span>
                    </div>

                    <h4 className="text-[14px] uppercase font-bold tracking-wider text-[#072a46] mb-2">
                      The Hospital Challenge
                    </h4>
                    <p className="text-[16px] text-[#475569] leading-relaxed mb-6 font-normal">
                      {study.challenge}
                    </p>

                    <h4 className="text-[14px] uppercase font-bold tracking-wider text-[#072a46] mb-3">
                      What Health Craft Media Deployed
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {study.deliverables.map((item, dIdx) => (
                        <span 
                          key={dIdx} 
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[13px] font-bold bg-[#072a46]/5 text-[#072a46] border border-[#072a46]/10"
                        >
                          <Check className="w-3.5 h-3.5 text-[#072a46] stroke-[3]" />
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Action */}
                  <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                    <a
                      href="#inquire"
                      className="inline-flex items-center gap-2 text-[14px] font-bold text-[#072a46] hover:underline decoration-[#fbe70a] decoration-2 transition-colors group cursor-pointer"
                    >
                      <span>Explore this hospital growth system</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>

                    <span className="text-[12px] text-[#475569] font-bold">
                      Verified Patient Acquisition
                    </span>
                  </div>

                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
