import { ArrowUpRight, ArrowUp, MapPin } from 'lucide-react'

export default function FluxFooter({ onOpenContact: _onOpenContact, onOpenAudit }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#0f0f0f] border-t border-white/10 pt-20 pb-12 text-[#FFF5ED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Massive Call To Action Header */}
        <div className="pb-16 mb-16 border-b border-white/10">
          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#87E64B] tracking-wider uppercase mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#87E64B]" />
              Let’s Talk
            </span>

            <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-[#FFF5ED] mb-8 leading-[1.05]">
              Have a project<br />in mind?
            </h2>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <a
                href="mailto:growth@healthcraftmedia.com"
                className="group inline-flex items-center gap-3 text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#87E64B] hover:text-[#74FA5F] transition-colors"
              >
                <span>growth@healthcraftmedia.com</span>
                <ArrowUpRight className="w-6 h-6 sm:w-8 sm:h-8 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        {/* Directory Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16 text-xs text-[#FFF5ED]/70">
          {/* Logo & Agency Info */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-md bg-[#87E64B] flex items-center justify-center font-black text-[#121212] text-sm">
                F
              </div>
              <span className="font-extrabold text-base tracking-tight text-white">
                Health Craft Media
              </span>
            </div>

            <p className="text-xs text-[#FFF5ED]/60 leading-relaxed max-w-sm mb-4">
              A specialized branding &amp; web design studio for health, medical, and wellness professionals. We turn clinical expertise into high-converting digital authority.
            </p>

            <div className="flex items-center gap-2 text-xs text-[#FFF5ED]/50 font-mono">
              <MapPin className="w-3.5 h-3.5 text-[#87E64B]" />
              <span>Delhi NCR &bull; Mumbai &bull; Global Clients</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-mono uppercase tracking-widest text-[#FFF5ED] font-bold mb-4 text-xs">
              Company
            </h3>
            <ul className="flex flex-col gap-2.5">
              <li><a href="#home" className="hover:text-[#87E64B] transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-[#87E64B] transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-[#87E64B] transition-colors">What We Offer</a></li>
              <li><a href="#approach" className="hover:text-[#87E64B] transition-colors">Our Approach</a></li>
              <li><a href="#work" className="hover:text-[#87E64B] transition-colors">Work</a></li>
              <li><a href="#faq" className="hover:text-[#87E64B] transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Offerings */}
          <div>
            <h3 className="font-mono uppercase tracking-widest text-[#FFF5ED] font-bold mb-4 text-xs">
              Capabilities
            </h3>
            <ul className="flex flex-col gap-2.5">
              <li><span className="text-[#FFF5ED]/80">Healthcare Branding</span></li>
              <li><span className="text-[#FFF5ED]/80">Medical UI/UX Design</span></li>
              <li><span className="text-[#FFF5ED]/80">Hospital Web Sprints</span></li>
              <li><span className="text-[#FFF5ED]/80">Patient Tele-calling Desk</span></li>
              <li><span className="text-[#FFF5ED]/80">Google 3-Pack Growth</span></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-mono uppercase tracking-widest text-[#FFF5ED] font-bold mb-4 text-xs">
              Connect
            </h3>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a
                  href="#work"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#87E64B] transition-colors flex items-center gap-1.5"
                >
                  <span>Behance</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#87E64B] transition-colors flex items-center gap-1.5"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenAudit}
                  className="hover:text-[#87E64B] transition-colors text-left cursor-pointer"
                >
                  Request Audit
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF5ED]/40 font-mono">
          <div>
            &copy; 2026 Health Craft Media / Health Craft Media. All rights reserved.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 hover:text-[#87E64B] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
