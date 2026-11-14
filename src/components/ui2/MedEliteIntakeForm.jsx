import { useState } from 'react'
import { ArrowRight, ArrowLeft, Check, ShieldAlert, Send } from 'lucide-react'

export default function MedEliteIntakeForm() {
  const [currentStep, setCurrentStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)

  // Form State
  const [formData, setFormData] = useState({
    hospitalName: '',
    websiteUrl: '',
    doctorName: '',
    email: '',
    phone: '',
    city: 'Delhi NCR',
    specialtyFocus: 'Multi-Specialty Hospital Chain',
    opdTarget: '100–200 Verified OPDs / mo'
  })

  const specialtyOptions = [
    'Multi-Specialty Hospital Chain',
    'Robotic Orthopaedics & Joint Replacement',
    'Cardiology & Heart Care Institute',
    'IVF & Fertility Clinic Network',
    'Oncology & Cancer Center',
    'Super-Specialist Doctor Authority Branding'
  ]

  const opdTargets = [
    '50–100 Verified OPDs / mo',
    '100–200 Verified OPDs / mo',
    '200–350+ Verified OPDs / mo',
    'Full Hospital BPO Tele-calling Desk'
  ]

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleNext = (e) => {
    e.preventDefault()
    if (currentStep === 1) {
      if (!formData.hospitalName || !formData.email || !formData.doctorName || !formData.phone) {
        alert('Please fill in your hospital name, your name, email, and phone number.')
        return
      }
      setCurrentStep(2)
    } else if (currentStep === 2) {
      setCurrentStep(3)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="inquire" className="py-24 bg-white relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#072a46] flex items-center justify-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#fbe70a]" />
            HOSPITAL GROWTH PARTNERSHIP
          </span>
          <h2 className="font-['Newsreader',Georgia,serif] text-4xl sm:text-5xl font-medium text-[#072a46] leading-[1.15]">
            Scale your hospital OPD.<br />
            <span className="italic font-normal underline decoration-[#fbe70a] decoration-4 underline-offset-8">Schedule your clinical growth audit.</span>
          </h2>
          <p className="text-[17px] text-[#475569] leading-relaxed">
            If your hospital wants predictable, verified patient volume backed by Google 3-Pack supremacy and a 90-second WhatsApp CRM desk, let's engineer your growth funnel.
          </p>
        </div>

        {/* Multi-Step Intake Container */}
        <div className="bg-[#fbfcfd] rounded-3xl border-2 border-[#072a46]/10 p-8 sm:p-12 shadow-lg relative overflow-hidden">
          
          {submitted ? (
            /* Success Screen */
            <div className="py-12 text-center max-w-lg mx-auto space-y-5 animate-in fade-in duration-300">
              <div className="w-16 h-16 rounded-full bg-[#072a46] text-[#fbe70a] flex items-center justify-center mx-auto mb-4 shadow-xl border-2 border-[#fbe70a]">
                <Check className="w-8 h-8 text-[#fbe70a]" />
              </div>
              <h3 className="font-['Newsreader',Georgia,serif] text-3xl font-bold text-[#072a46]">
                Thank you. We’ll take it from here.
              </h3>
              <p className="text-[15.5px] text-[#475569] leading-relaxed">
                Health Craft Media’s senior healthcare growth team will review your hospital catchment area and current map positions within one business day.
              </p>
              <div className="p-4 rounded-xl bg-white border border-[#072a46]/15 text-[13px] text-[#072a46] font-bold shadow-2xs">
                Audit confirmation sent to: <strong className="text-[#072a46] underline decoration-[#fbe70a]">{formData.email}</strong>
              </div>
            </div>
          ) : (
            <div>
              {/* Step indicator header */}
              <div className="flex items-center justify-between border-b border-[#072a46]/10 pb-5 mb-8">
                <div className="flex items-center gap-2">
                  <span className="text-[12px] font-bold tracking-widest uppercase text-[#072a46] flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#fbe70a]" />
                    {currentStep === 1 && '01 / HOSPITAL & LOCATION (Step 1 of 2)'}
                    {currentStep === 2 && '02 / TARGET SPECIALTY & OPD GOALS (Step 2 of 2)'}
                    {currentStep === 3 && '03 / REVIEW YOUR HOSPITAL AUDIT INQUIRY'}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <span className={`w-6 h-1.5 rounded-full ${currentStep >= 1 ? 'bg-[#072a46]' : 'bg-[#072a46]/20'}`} />
                  <span className={`w-6 h-1.5 rounded-full ${currentStep >= 2 ? 'bg-[#072a46]' : 'bg-[#072a46]/20'}`} />
                  <span className={`w-6 h-1.5 rounded-full ${currentStep === 3 ? 'bg-[#072a46]' : 'bg-[#072a46]/20'}`} />
                </div>
              </div>

              {/* Step 1: Hospital Details */}
              {currentStep === 1 && (
                <form onSubmit={handleNext} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[13px] font-bold text-[#072a46] mb-2 uppercase tracking-wider">
                        Hospital / Clinic Name *
                      </label>
                      <input
                        type="text"
                        name="hospitalName"
                        required
                        placeholder="e.g. Maxima Super-Specialty Hospital"
                        value={formData.hospitalName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#072a46]/20 text-[#072a46] placeholder-slate-400 focus:outline-hidden focus:border-[#fbe70a] shadow-2xs text-[15px]"
                      />
                    </div>

                    <div>
                      <label className="block text-[13px] font-bold text-[#072a46] mb-2 uppercase tracking-wider">
                        Current Website <span className="text-slate-400 font-normal">(optional)</span>
                      </label>
                      <input
                        type="text"
                        name="websiteUrl"
                        placeholder="e.g. www.maximahospital.com"
                        value={formData.websiteUrl}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#072a46]/20 text-[#072a46] placeholder-slate-400 focus:outline-hidden focus:border-[#fbe70a] shadow-2xs text-[15px]"
                      />
                    </div>

                    <div>
                      <label className="block text-[13px] font-bold text-[#072a46] mb-2 uppercase tracking-wider">
                        Doctor / Administrator Name *
                      </label>
                      <input
                        type="text"
                        name="doctorName"
                        required
                        placeholder="e.g. Dr. Rajesh Sharma (Medical Director)"
                        value={formData.doctorName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#072a46]/20 text-[#072a46] placeholder-slate-400 focus:outline-hidden focus:border-[#fbe70a] shadow-2xs text-[15px]"
                      />
                    </div>

                    <div>
                      <label className="block text-[13px] font-bold text-[#072a46] mb-2 uppercase tracking-wider">
                        Official Work Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="e.g. director@maximahospital.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#072a46]/20 text-[#072a46] placeholder-slate-400 focus:outline-hidden focus:border-[#fbe70a] shadow-2xs text-[15px]"
                      />
                    </div>

                    <div>
                      <label className="block text-[13px] font-bold text-[#072a46] mb-2 uppercase tracking-wider">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="e.g. +91 98765 43210"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#072a46]/20 text-[#072a46] placeholder-slate-400 focus:outline-hidden focus:border-[#fbe70a] shadow-2xs text-[15px]"
                      />
                    </div>

                    <div>
                      <label className="block text-[13px] font-bold text-[#072a46] mb-2 uppercase tracking-wider">
                        City / Primary Hub
                      </label>
                      <input
                        type="text"
                        name="city"
                        placeholder="e.g. Delhi NCR, Mumbai, Hyderabad, Bengaluru"
                        value={formData.city}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#072a46]/20 text-[#072a46] placeholder-slate-400 focus:outline-hidden focus:border-[#fbe70a] shadow-2xs text-[15px]"
                      />
                    </div>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-[13px] text-[#475569]">
                      Direct review by Health Craft Media leadership within 1 business day
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#fbe70a] hover:bg-[#e5d105] text-[#072a46] font-bold text-[14px] shadow-[0_4px_16px_rgba(251,231,10,0.45)] transition-all cursor-pointer"
                    >
                      <span>Continue to OPD Goals</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}

              {/* Step 2: Specialties & OPD Target */}
              {currentStep === 2 && (
                <form onSubmit={handleNext} className="space-y-8">
                  <div>
                    <label className="block text-[13px] font-bold text-[#072a46] mb-3 uppercase tracking-wider">
                      Primary Hospital Specialty Focus
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {specialtyOptions.map((type) => (
                        <label
                          key={type}
                          className={`p-4 rounded-xl border-2 flex items-center gap-3 cursor-pointer transition-all ${
                            formData.specialtyFocus === type
                              ? 'bg-[#072a46] text-white border-[#072a46] shadow-md'
                              : 'bg-white text-[#072a46] border-[#072a46]/10 hover:border-[#fbe70a]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="specialtyFocus"
                            value={type}
                            checked={formData.specialtyFocus === type}
                            onChange={handleChange}
                            className="hidden"
                          />
                          <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            formData.specialtyFocus === type ? 'border-[#fbe70a] bg-[#fbe70a]' : 'border-slate-300'
                          }`}>
                            {formData.specialtyFocus === type && <div className="w-2 h-2 rounded-full bg-[#072a46]" />}
                          </div>
                          <span className="text-[14px] font-bold">{type}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[13px] font-bold text-[#072a46] mb-3 uppercase tracking-wider">
                      Desired Monthly Verified OPD Consultation Volume
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {opdTargets.map((b) => (
                        <label
                          key={b}
                          className={`p-4 rounded-xl border-2 text-center cursor-pointer transition-all ${
                            formData.opdTarget === b
                              ? 'bg-[#072a46] text-[#fbe70a] border-[#072a46] shadow-md font-bold'
                              : 'bg-white text-[#072a46] border-[#072a46]/10 hover:border-[#fbe70a]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="opdTarget"
                            value={b}
                            checked={formData.opdTarget === b}
                            onChange={handleChange}
                            className="hidden"
                          />
                          <span className="text-[14px] font-bold block">{b}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#072a46] hover:underline decoration-[#fbe70a] decoration-2 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back to Hospital Details</span>
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#fbe70a] hover:bg-[#e5d105] text-[#072a46] font-bold text-[14px] shadow-[0_4px_16px_rgba(251,231,10,0.45)] transition-all cursor-pointer"
                    >
                      <span>Review Audit Request</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}

              {/* Step 3: Review & Submit */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-2xl border-2 border-[#072a46]/10 space-y-4 shadow-sm">
                    <h4 className="font-['Newsreader',Georgia,serif] text-xl font-bold text-[#072a46]">
                      Hospital Growth Audit Summary
                    </h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px]">
                      <div>
                        <span className="text-slate-400 block text-xs uppercase font-bold">Hospital</span>
                        <span className="font-bold text-[#072a46]">{formData.hospitalName}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-xs uppercase font-bold">Contact Person</span>
                        <span className="font-bold text-[#072a46]">{formData.doctorName}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-xs uppercase font-bold">Email</span>
                        <span className="font-bold text-[#072a46]">{formData.email}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-xs uppercase font-bold">Phone / WhatsApp</span>
                        <span className="font-bold text-[#072a46]">{formData.phone}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-xs uppercase font-bold">Location</span>
                        <span className="font-bold text-[#072a46]">{formData.city}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-xs uppercase font-bold">Specialty</span>
                        <span className="font-bold text-[#072a46]">{formData.specialtyFocus}</span>
                      </div>
                      <div className="sm:col-span-2">
                        <span className="text-slate-400 block text-xs uppercase font-bold">Target OPD Growth</span>
                        <span className="font-bold text-[#072a46]">{formData.opdTarget}</span>
                      </div>
                    </div>
                  </div>

                  {/* Ethics Note */}
                  <div className="p-4 rounded-xl bg-[#fbe70a]/20 border-2 border-[#fbe70a] flex items-start gap-3 text-[12.5px] text-[#072a46]">
                    <ShieldAlert className="w-4 h-4 text-[#072a46] shrink-0 mt-0.5" />
                    <span>
                      <strong>Hospital Confidentiality:</strong> Your inquiry is strictly confidential. Health Craft Media operates territory exclusivity across our partner hospital network.
                    </span>
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#072a46] hover:underline decoration-[#fbe70a] cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Edit Answers</span>
                    </button>
                    <button
                      onClick={handleSubmit}
                      className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#fbe70a] hover:bg-[#e5d105] text-[#072a46] font-bold text-[14px] shadow-[0_6px_20px_rgba(251,231,10,0.5)] transition-all cursor-pointer"
                    >
                      <span>Request Hospital Audit</span>
                      <Send className="w-4 h-4 text-[#072a46]" />
                    </button>
                  </div>
                </div>
              )}

            </div>
          )}

        </div>

      </div>
    </section>
  )
}
