export default function Manifesto() {
  const steps = [
    { num: '01', title: 'Understand', subtitle: 'Audience · market · intent' },
    { num: '02', title: 'Create', subtitle: 'Brand · content · experiences' },
    { num: '03', title: 'Amplify', subtitle: 'Search · social · performance' },
    { num: '04', title: 'Measure', subtitle: 'Data · analytics · iteration' },
  ]

  return (
    <section className="py-24 sm:py-36 bg-[#071421] text-white relative overflow-hidden">
      {/* Ambient background ring */}
      <div 
        className="absolute -right-44 -bottom-60 w-[480px] h-[480px] rounded-full border border-[#54baff]/15 pointer-events-none"
      />

      <div className="max-w-[1180px] w-[calc(100%-52px)] mx-auto grid grid-cols-1 md:grid-cols-[170px_1fr] gap-12 lg:gap-20 relative z-10">
        {/* Left Side Label */}
        <div className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-[#64c3ff] pt-2">
          02 / THE BELIEF
        </div>

        {/* Right Main Content */}
        <div>
          <div className="text-[10px] uppercase font-extrabold tracking-[0.18em] text-[#64c3ff] mb-3">
            Ideas need an engine.
          </div>

          <h2 className="font-['Manrope'] font-extrabold text-[38px] sm:text-[52px] lg:text-[66px] leading-[0.98] tracking-[-0.055em] mb-6">
            Good marketing is not<br />
            just <em className="font-['Playfair_Display'] font-semibold italic text-[#54baff]">being everywhere.</em>
          </h2>

          <p className="text-[#a6b6c8] text-[16px] sm:text-[18px] leading-[1.75] max-w-[700px] mb-12">
            It is knowing what to say, who needs to hear it, where they are looking, and what should happen next.
          </p>

          {/* 4 Execution Rows */}
          <div className="max-w-[760px]">
            {steps.map((step) => (
              <div
                key={step.num}
                className="grid grid-cols-[40px_140px_1fr] sm:grid-cols-[50px_170px_1fr] items-center py-5 border-t border-white/15 last:border-b"
              >
                <span className="text-[10px] text-[#64c3ff] font-extrabold">
                  {step.num}
                </span>
                <b className="font-['Manrope'] font-bold text-[15px] sm:text-[16px] text-white">
                  {step.title}
                </b>
                <small className="text-[#718498] text-[11px] sm:text-[12px] font-medium">
                  {step.subtitle}
                </small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

