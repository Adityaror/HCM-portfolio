import { ArrowRight, ShieldCheck, HeartPulse, Activity } from 'lucide-react'

export default function FluxWho({ onOpenContact }) {
  return (
    <section id="about" className="py-24 sm:py-32 bg-[#171717] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Badge and Sub-indicators */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#87E64B] tracking-wider uppercase w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-[#87E64B]" />
              About Us
            </span>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#FFF5ED] tracking-tight leading-snug">
              Your Design Partner in Health &amp; Wellness
            </h3>

            <p className="text-sm text-[#FFF5ED]/60 leading-relaxed">
              Most agency sites look like generic corporate tech templates. We take the time to understand your clinical specialties, patient mindset, and physician authority to craft an unmistakable brand.
            </p>

            <div className="pt-4 flex flex-col gap-3">
              <div className="flex items-center gap-3 text-xs text-[#FFF5ED]/80">
                <ShieldCheck className="w-4 h-4 text-[#87E64B]" />
                <span>Ethical &amp; HIPAA-conscious patient journeys</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-[#FFF5ED]/80">
                <HeartPulse className="w-4 h-4 text-[#87E64B]" />
                <span>Built for multi-specialty, surgeons &amp; wellness practitioners</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-[#FFF5ED]/80">
                <Activity className="w-4 h-4 text-[#87E64B]" />
                <span>Engineered for conversion, not vanity clicks</span>
              </div>
            </div>
          </div>

          {/* Right Column: Statement Typography & CTA */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <p className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-medium text-[#FFF5ED] leading-[1.25] tracking-tight">
              We create{' '}
              <span className="text-[#87E64B] font-semibold underline decoration-[#87E64B]/30 underline-offset-8">
                clear, credible brands
              </span>{' '}
              and easy-to-use websites for Health &amp; Wellness Professionals, helping potential clients understand your expertise, explore your services, and take the next step toward working with you.
            </p>

            <div className="pt-2 flex items-center gap-4">
              <button
                onClick={onOpenContact}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white/5 hover:bg-[#87E64B] hover:text-[#121212] border border-white/10 hover:border-[#87E64B] text-[#FFF5ED] text-sm font-bold transition-all duration-300 group"
              >
                <span>More About Us</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

