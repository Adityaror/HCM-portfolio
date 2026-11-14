import { useState } from 'react'
import { Layers, Compass, Palette, Rocket } from 'lucide-react'

export default function FluxApproach({ onOpenContact: _onOpenContact }) {
  const [activeStep, setActiveStep] = useState(0)

  const steps = [
    {
      num: '01',
      title: 'Understand',
      color: 'dark',
      icon: Compass,
      desc: 'We learn about your clinical services, your target patient demographic, and your revenue goals so we can identify what your brand and website need to communicate.',
      chips: ['Clinical Services', 'Target Patient Profile', 'Revenue Goals'],
      highlight: 'Deep Discovery & Patient Journey Mapping',
    },
    {
      num: '02',
      title: 'Define',
      color: 'green',
      icon: Layers,
      desc: 'We plan your strategic messaging, visual style, content architecture, and technical requirements before writing a single line of code or designing pixels.',
      chips: ['Brand Strategy', 'Visual Identity System', 'Information Architecture'],
      highlight: 'Blueprint, Tone of Voice & Wireframes',
    },
    {
      num: '03',
      title: 'Design & Build',
      color: 'dark',
      icon: Palette,
      desc: 'We craft high-fidelity UI screens and build a responsive, sub-second loading website optimized for patient trust and mobile appointment conversions.',
      chips: ['Figma Prototypes', 'Production React Code', 'CRM WhatsApp Integration'],
      highlight: 'Pixel-Perfect Medical UI & High-Speed Build',
    },
    {
      num: '04',
      title: 'Refine & Launch',
      color: 'dark',
      icon: Rocket,
      desc: 'We rigorously test across devices, conduct cross-browser QA, optimize Core Web Vitals, and launch your platform with full analytics and search indexing.',
      chips: ['Cross-Device QA', 'Local SEO & Schema', 'Zero-Downtime Launch'],
      highlight: 'Quality Assurance & Go-Live Strategy',
    },
  ]

  return (
    <section id="approach" className="py-24 sm:py-32 bg-[#171717] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Head */}
        <div className="max-w-3xl mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#87E64B] tracking-wider uppercase mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#87E64B]" />
            Our Approach
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#FFF5ED] tracking-tight leading-[1.15] mb-5">
            Good design starts with understanding your practice
          </h2>

          <p className="text-base sm:text-lg text-[#FFF5ED]/60 leading-relaxed">
            From our first conversation to launch, we give your project a clear direction and involve you in the decisions that shape your brand and website.
          </p>
        </div>

        {/* Step Selector Pills for Easy Nav */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {steps.map((step, idx) => (
            <button
              key={step.num}
              onClick={() => setActiveStep(idx)}
              className={`flex items-center gap-2.5 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeStep === idx
                  ? 'bg-[#87E64B] text-[#121212] shadow-[0_0_20px_rgba(135,230,75,0.3)]'
                  : 'bg-white/5 text-[#FFF5ED]/70 hover:text-white border border-white/10'
              }`}
            >
              <span className="font-mono">{step.num}</span>
              <span>{step.title}</span>
            </button>
          ))}
        </div>

        {/* 4 Cards Grid - Health Craft Media Stacking Deck representation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const isGreen = step.color === 'green'
            const isCurrent = activeStep === idx
            const Icon = step.icon

            return (
              <div
                key={step.num}
                onClick={() => setActiveStep(idx)}
                className={`rounded-3xl p-7 transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[380px] relative overflow-hidden group ${
                  isGreen
                    ? 'bg-[#87E64B] text-[#121212] border-2 border-[#87E64B] shadow-[0_0_40px_rgba(135,230,75,0.25)]'
                    : isCurrent
                    ? 'bg-[#222222] text-[#FFF5ED] border-2 border-[#87E64B]/60 shadow-2xl scale-[1.02]'
                    : 'bg-[#1c1c1c] text-[#FFF5ED] border border-white/10 hover:border-white/20'
                }`}
              >
                {/* Top Number and Progress Dots */}
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span
                      className={`font-mono text-3xl font-extrabold ${
                        isGreen ? 'text-[#121212]' : 'text-[#87E64B]'
                      }`}
                    >
                      {step.num}
                    </span>

                    {/* 4 Dots */}
                    <div className="flex items-center gap-1.5">
                      {[0, 1, 2, 3].map((dotIdx) => (
                        <span
                          key={dotIdx}
                          className={`w-2 h-2 rounded-full transition-all ${
                            dotIdx <= idx
                              ? isGreen
                                ? 'bg-[#121212]'
                                : 'bg-[#87E64B]'
                              : isGreen
                              ? 'bg-[#121212]/20'
                              : 'bg-white/15'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <Icon className={`w-5 h-5 ${isGreen ? 'text-[#121212]' : 'text-[#87E64B]'}`} />
                    <h3
                      className={`text-xl font-extrabold tracking-tight ${
                        isGreen ? 'text-[#121212]' : 'text-[#FFF5ED]'
                      }`}
                    >
                      {step.title}
                    </h3>
                  </div>

                  <p
                    className={`text-xs leading-relaxed mb-6 font-normal ${
                      isGreen ? 'text-[#121212]/80' : 'text-[#FFF5ED]/65'
                    }`}
                  >
                    {step.desc}
                  </p>
                </div>

                {/* Bottom Chips */}
                <div>
                  <div
                    className={`text-[10px] font-mono uppercase tracking-wider mb-2.5 font-bold ${
                      isGreen ? 'text-[#121212]/60' : 'text-[#87E64B]'
                    }`}
                  >
                    {step.highlight}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {step.chips.map((chip, cIdx) => (
                      <span
                        key={cIdx}
                        className={`text-[10px] px-2.5 py-1 rounded-full font-medium ${
                          isGreen
                            ? 'bg-[#121212]/10 text-[#121212]'
                            : 'bg-white/5 text-[#FFF5ED]/75 border border-white/5'
                        }`}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
