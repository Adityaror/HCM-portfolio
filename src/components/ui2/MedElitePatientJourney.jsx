import { useState } from 'react'
import { Eye, BookOpen, ShieldCheck, CalendarCheck, CheckCircle2 } from 'lucide-react'

export default function MedElitePatientJourney() {
  const [activeStep, setActiveStep] = useState(0)

  const steps = [
    {
      num: "01",
      id: "find",
      title: "Discover",
      patientThought: "“My father needs knee replacement surgery in Delhi NCR from an experienced specialist.”",
      icon: Eye,
      summary: "Connecting super-specialties, surgical procedures, and local hospital facilities with high-intent patient queries.",
      details: [
        "Hyper-local Google 3-Pack rankings for high-intent surgical search terms.",
        "Procedure landing pages tailored around symptoms, recovery timelines, and insurance cashless support.",
        "AI Search presence answering patient questions on Perplexity, ChatGPT, and Google SGE."
      ]
    },
    {
      num: "02",
      id: "evaluate",
      title: "Evaluate",
      patientThought: "“What is the surgeon’s surgical track record? How many robotic surgeries have they performed?”",
      icon: BookOpen,
      summary: "Direct clinical clarity that addresses patient fears before they step into the hospital.",
      details: [
        "Specialist doctor profiles showcasing fellowships, international cases, and surgical volumes.",
        "Detailed treatment walkthroughs explaining robotic vs. conventional surgery.",
        "Clear guidance on accepted TPAs, Ayushman / CGHS panels, and private cashless health insurance."
      ]
    },
    {
      num: "03",
      id: "trust",
      title: "Trust",
      patientThought: "“I saw the doctor explain the procedure on video and watched recovery stories from real patients.”",
      icon: ShieldCheck,
      summary: "Doctor-led educational video branding that eliminates clinical hesitation.",
      details: [
        "Cinematic doctor video reels explaining diagnosis, risk factors, and post-op care.",
        "Verified video case studies of successful patient recovery under strict medical guidelines.",
        "NABH / NABL / JCI hospital accreditation trust markers prominently highlighted."
      ]
    },
    {
      num: "04",
      id: "act",
      title: "Convert",
      patientThought: "“I clicked WhatsApp and received a polite, knowledgeable medical call back in 90 seconds.”",
      icon: CalendarCheck,
      summary: "The 90-Second WhatsApp BPO Desk turns intent into confirmed hospital OPD visits.",
      details: [
        "Instant automated WhatsApp greeting qualifying patient city, urgency, and medical history.",
        "Dedicated tele-caller callback within 90 seconds to answer hospital questions and verify intent.",
        "Confirmed appointment slot synchronized directly with the hospital OPD calendar and SMS confirmation."
      ]
    }
  ]

  const current = steps[activeStep]
  const CurrentIcon = current.icon

  return (
    <section className="py-24 bg-[#fbfcfd] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-14 space-y-4">
          <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#072a46] flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#fbe70a]" />
            HOW PATIENTS CHOOSE HOSPITALS & SURGEONS
          </span>
          <h2 className="font-['Newsreader',Georgia,serif] text-4xl sm:text-5xl font-medium text-[#072a46] leading-[1.15]">
            Make choosing<br />
            <span className="italic font-normal underline decoration-[#fbe70a] decoration-4 underline-offset-8">your hospital natural and immediate.</span>
          </h2>
          <p className="text-[17px] text-[#475569] leading-relaxed max-w-2xl">
            A healthcare digital asset shouldn't just be an institutional brochure. It must guide anxious families through every step of deciding on treatment.
          </p>
        </div>

        {/* Step Navigation Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {steps.map((step, idx) => (
            <button
              key={step.id}
              onClick={() => setActiveStep(idx)}
              className={`text-left p-5 rounded-2xl border-2 transition-all duration-200 cursor-pointer ${
                activeStep === idx
                  ? 'bg-[#072a46] text-white border-[#072a46] shadow-xl scale-[1.02]'
                  : 'bg-white text-[#072a46] border-[#072a46]/10 hover:border-[#fbe70a] hover:shadow-md'
              }`}
            >
              <span className={`text-[11px] font-bold tracking-wider block mb-1 ${
                activeStep === idx ? 'text-[#fbe70a]' : 'text-[#072a46]/70'
              }`}>
                STAGE 0{idx + 1}
              </span>
              <span className="font-['Newsreader',Georgia,serif] text-2xl font-bold block">
                {step.title}
              </span>
            </button>
          ))}
        </div>

        {/* Interactive Active Stage Showcase in Logo Blue & Yellow */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border-2 border-[#072a46]/10 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: What the patient is feeling */}
            <div className="lg:col-span-5 space-y-6 lg:border-r border-[#072a46]/10 lg:pr-8">
              <div className="w-12 h-12 rounded-2xl bg-[#fbe70a]/20 border border-[#fbe70a] flex items-center justify-center text-[#072a46]">
                <CurrentIcon className="w-6 h-6 stroke-[2.2]" />
              </div>
              
              <div>
                <span className="text-[11px] font-bold tracking-widest uppercase text-[#072a46] block mb-2 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#fbe70a]" />
                  THE PATIENT'S INNER THOUGHT
                </span>
                <blockquote className="font-['Newsreader',Georgia,serif] text-2xl sm:text-3xl font-medium text-[#072a46] leading-snug italic">
                  {current.patientThought}
                </blockquote>
              </div>

              <p className="text-[15px] text-[#475569] leading-relaxed">
                {current.summary}
              </p>
            </div>

            {/* Right: How the website architecture solves it */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-[11px] font-bold tracking-widest uppercase text-[#072a46] block">
                HOW HEALTH CRAFT MEDIA POWERS STAGE 0{activeStep + 1}
              </span>

              <div className="space-y-4">
                {current.details.map((point, pIdx) => (
                  <div 
                    key={pIdx} 
                    className="p-4 rounded-xl bg-[#fbfcfd] border-2 border-[#072a46]/8 flex items-start gap-3.5"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#072a46] shrink-0 mt-0.5 fill-[#fbe70a]" />
                    <span className="text-[15px] text-[#072a46] font-bold leading-relaxed">
                      {point}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2 text-[13px] text-[#475569] font-medium">
                Stage {activeStep + 1} of 4 · Engineered to reduce patient friction and drive 200+ verified monthly OPDs.
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}
