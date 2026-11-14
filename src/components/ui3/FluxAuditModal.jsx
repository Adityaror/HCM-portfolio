import { useState } from 'react'
import { X, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react'

export default function FluxAuditModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    practice: '',
    email: '',
    website: '',
    phone: '',
    specialty: 'Hospital / Multi-Specialty',
  })

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="bg-[#181818] border border-white/10 rounded-3xl max-w-xl w-full p-6 sm:p-8 relative shadow-2xl overflow-y-auto max-h-[90vh]">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#87E64B]/10 border border-[#87E64B]/30 text-xs font-bold text-[#87E64B] uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Complimentary 9-Point Audit</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#FFF5ED] tracking-tight mb-2">
              Does Your Online Presence Reflect Your Expertise?
            </h3>

            <p className="text-xs sm:text-sm text-[#FFF5ED]/65 leading-relaxed mb-6">
              Get an honest, clinical UI/UX &amp; conversion breakdown of your medical practice website. We point out friction points, speed leaks, and lost patient bookings.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-[#FFF5ED]/70 mb-1.5 uppercase">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Dr. Rajesh Verma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#202020] border border-white/10 text-[#FFF5ED] text-sm focus:border-[#87E64B] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#FFF5ED]/70 mb-1.5 uppercase">
                    Practice / Clinic Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Apex Surgical & Heart Institute"
                    value={formData.practice}
                    onChange={(e) => setFormData({ ...formData, practice: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#202020] border border-white/10 text-[#FFF5ED] text-sm focus:border-[#87E64B] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-[#FFF5ED]/70 mb-1.5 uppercase">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="doctor@apexclinic.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#202020] border border-white/10 text-[#FFF5ED] text-sm focus:border-[#87E64B] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#FFF5ED]/70 mb-1.5 uppercase">
                    Website URL *
                  </label>
                  <input
                    type="url"
                    required
                    placeholder="https://apexclinic.com"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#202020] border border-white/10 text-[#FFF5ED] text-sm focus:border-[#87E64B] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-[#FFF5ED]/70 mb-1.5 uppercase">
                  Practice Type
                </label>
                <select
                  value={formData.specialty}
                  onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#202020] border border-white/10 text-[#FFF5ED] text-sm focus:border-[#87E64B] focus:outline-none"
                >
                  <option value="Hospital / Multi-Specialty">Hospital / Multi-Specialty</option>
                  <option value="Surgical & Ortho Clinic">Surgical &amp; Ortho Clinic</option>
                  <option value="Dermatology & Cosmetology">Dermatology &amp; Cosmetology</option>
                  <option value="Dental Practice">Dental Practice</option>
                  <option value="IVF & Fertility Center">IVF &amp; Fertility Center</option>
                  <option value="Wellness & Longevity Clinic">Wellness &amp; Longevity Clinic</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#87E64B] hover:bg-[#74FA5F] text-[#121212] font-extrabold text-sm flex items-center justify-center gap-2 transition-all shadow-[0_0_25px_rgba(135,230,75,0.4)] cursor-pointer"
                >
                  <span>Request Free Audit</span>
                  <ArrowRight className="w-4 h-4 stroke-[3]" />
                </button>
              </div>

              <p className="text-[11px] text-center text-[#FFF5ED]/40 font-mono">
                100% Confidential. Zero spam. Screen recording delivered within 48 business hours.
              </p>
            </form>
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-[#87E64B]/20 border border-[#87E64B] flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-8 h-8 text-[#87E64B]" />
            </div>

            <h3 className="text-2xl font-extrabold text-[#FFF5ED] mb-3">Audit Request Received!</h3>

            <p className="text-sm text-[#FFF5ED]/70 max-w-md mx-auto leading-relaxed mb-8">
              Thank you, <strong className="text-white">{formData.name}</strong>. Our lead healthcare UI/UX strategist will audit <span className="text-[#87E64B]">{formData.website}</span> and email your tailored review video to <span className="text-white">{formData.email}</span>.
            </p>

            <button
              onClick={() => {
                setSubmitted(false)
                onClose()
              }}
              className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-[#FFF5ED] text-xs font-bold"
            >
              Close Window
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

