import { ArrowUpRight } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="py-28 sm:py-36 bg-[#071421] text-white relative overflow-hidden">
      {/* Background radial gradient & centered glowing orb */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(8,124,242,0.24), transparent 42%)'
        }}
      />
      <div 
        className="absolute w-[360px] sm:w-[580px] h-[360px] sm:h-[580px] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border border-[#59bdff]/25 rounded-full pointer-events-none shadow-[0_0_100px_rgba(8,124,242,0.15)]"
      />

      <div className="max-w-[1180px] w-[calc(100%-52px)] mx-auto text-center relative z-10">
        <div className="text-[10px] uppercase font-extrabold tracking-[0.18em] text-[#6cc2ff] mb-4">
          Let's talk
        </div>

        <h2 className="font-['Manrope'] font-extrabold text-[42px] sm:text-[62px] lg:text-[84px] leading-[0.93] tracking-[-0.06em] mb-6">
          Your next patient<br />
          may already be <em className="font-['Playfair_Display'] font-semibold italic text-[#54baff]">searching.</em>
        </h2>

        <p className="text-[#9aabbe] max-w-[530px] mx-auto text-[15px] sm:text-[16px] leading-[1.7] mb-10">
          Let's build the digital system that helps them find you — and gives them a reason to choose you.
        </p>

        <a
          href="mailto:hello@brandingbells.in"
          className="inline-flex items-center gap-4 px-8 py-4.5 bg-white text-[#071421] hover:bg-slate-100 rounded-full font-extrabold text-[12.5px] tracking-wide shadow-xl transition-all group"
        >
          <span>Start a healthcare growth conversation</span>
          <ArrowUpRight className="w-4 h-4 text-[#087cf2] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>

        <small className="block text-[#63758a] text-[10px] mt-6">
          Ready to scale your medical practice or hospital in Hyderabad? Get in touch today.
        </small>
      </div>
    </section>
  )
}

