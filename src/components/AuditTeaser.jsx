import { ArrowUpRight } from 'lucide-react'

export default function AuditTeaser() {
  return (
    <section className="py-24 sm:py-32 bg-[#edf7ff] overflow-hidden">
      <div className="max-w-[1180px] w-[calc(100%-52px)] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left Copy & CTA */}
        <div>
          <div className="text-[10px] uppercase font-extrabold tracking-[0.18em] text-[#087cf2] mb-3">
            Free tool · Google Business Profile
          </div>

          <h2 className="font-['Manrope'] font-extrabold text-[36px] sm:text-[48px] lg:text-[58px] leading-[0.98] tracking-[-0.055em] text-[#071421] mb-5">
            How visible is<br />
            your business on <em className="font-['Playfair_Display'] font-semibold italic text-[#087cf2]">Google?</em>
          </h2>

          <p className="max-w-[540px] text-[#6e7d8d] text-[14px] sm:text-[15px] leading-[1.75] mb-8">
            Run a quick profile health check for your clinic, hospital, local business or brand. See what is strong, what is missing and what to fix next.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-4 px-7 py-4 bg-[#087cf2] hover:bg-[#0770db] text-white rounded-full font-extrabold text-[12px] shadow-[0_15px_35px_rgba(8,124,242,0.22)] transition-all group"
          >
            <span>Connect Google Business Profile</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Right Preview Card */}
        <div className="relative bg-[#071421] text-white rounded-[26px] p-8 sm:p-10 shadow-[0_35px_80px_rgba(4,42,75,0.17)] overflow-hidden min-h-[300px]">
          {/* Subtle background circle */}
          <div className="absolute -right-44 -top-44 w-[350px] h-[350px] rounded-full border border-[#54baff]/20 pointer-events-none" />

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
            {/* Dynamic CSS Conic Gradient Score Ring */}
            <div 
              className="w-[145px] h-[145px] rounded-full flex items-center justify-center relative shrink-0"
              style={{
                background: 'conic-gradient(#54baff 82%, rgba(255,255,255,0.09) 0)'
              }}
            >
              {/* Inner hole */}
              <div className="absolute inset-[11px] rounded-full bg-[#071421] flex flex-col items-center justify-center z-10">
                <strong className="font-['Manrope'] font-extrabold text-[42px] leading-none text-white">
                  82
                </strong>
                <small className="text-[10px] text-[#8ba0b4] font-semibold mt-1">
                  /100
                </small>
              </div>
            </div>

            {/* Score Meta */}
            <div className="text-center sm:text-left pt-2">
              <span className="text-[9px] uppercase tracking-[0.18em] text-[#61c4ff] font-extrabold">
                PROFILE HEALTH
              </span>
              <b className="block font-['Manrope'] font-bold text-[18px] text-white my-1">
                Good foundation
              </b>
              <small className="text-[#7d92a6] text-[11px] block">
                4 opportunities found
              </small>
            </div>
          </div>

          {/* Checklist Footer */}
          <div className="border-t border-white/12 pt-5 mt-8 flex flex-wrap gap-4 text-[11px] text-[#91a3b4]">
            <span className="flex items-center gap-1.5">
              <i className="not-italic text-[#61c4ff] font-bold">✓</i> Website present
            </span>
            <span className="flex items-center gap-1.5">
              <i className="not-italic text-[#61c4ff] font-bold">✓</i> Phone present
            </span>
            <span className="flex items-center gap-1.5">
              <i className="not-italic text-[#ffc46b] font-bold">!</i> Category depth
            </span>
            <span className="flex items-center gap-1.5">
              <i className="not-italic text-[#ffc46b] font-bold">!</i> Review velocity
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

