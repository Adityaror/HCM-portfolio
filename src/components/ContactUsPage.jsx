import { useState } from 'react'
import { MapPin, Phone, Mail, Send, ChevronRight, CheckCircle2 } from 'lucide-react'
import contactHeroImg from '../assets/hcm_telehealth_bpo.jpg'

const LOCATIONS = [
  {
    id: 'pune',
    tabLabel: 'PUNE HEADQUARTERS (INDIA)',
    addressTitle: 'OFFICE ADDRESS',
    address: 'Health Craft Media, Baner – Balewadi High Street, Pune, Maharashtra 411045',
    phoneTitle: 'PHONE NUMBER',
    phone: '+91 98765 43210',
    hours: 'Mon - Sat: 10:00 AM - 7:00 PM IST',
    emailTitle: 'EMAIL ADDRESS',
    email: 'contact@healthcraftmedia.com',
    emailSub: 'Healthcare growth response within 24h',
    mapSrc:
      'https://maps.google.com/maps?q=Baner,Pune,Maharashtra,India&t=&z=13&ie=UTF8&iwloc=&output=embed',
  },
  {
    id: 'delhi',
    tabLabel: 'DELHI NCR / MUMBAI DESK',
    addressTitle: 'REGIONAL DESK ADDRESS',
    address: 'Health Craft Media, Connaught Place Healthcare Corridor, New Delhi 110001',
    phoneTitle: 'PHONE NUMBER',
    phone: '+91 99999 88888',
    hours: 'Mon - Fri: 10:00 AM - 6:30 PM IST',
    emailTitle: 'EMAIL ADDRESS',
    email: 'contact@healthcraftmedia.com',
    emailSub: 'Hospital & MedTech desk response within 24h',
    mapSrc:
      'https://maps.google.com/maps?q=Connaught+Place,New+Delhi,India&t=&z=13&ie=UTF8&iwloc=&output=embed',
  },
]

export default function ContactUsPage() {
  const [activeLoc, setActiveLoc] = useState('pune')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const currentLoc = LOCATIONS.find((l) => l.id === activeLoc) || LOCATIONS[0]

  const scrollToForm = () => {
    const el = document.getElementById('contact-form-section')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  return (
    <main className="bg-white text-[#0b1f3a]">
      {/* 1. Full-Width Dark Luxury Contact Hero */}
      <section className="relative w-full min-h-[540px] lg:min-h-[600px] bg-[#071426] flex flex-col justify-between overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${contactHeroImg})` }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(7, 20, 38, 0.96) 0%, rgba(11, 31, 58, 0.88) 46%, rgba(11, 31, 58, 0.48) 78%, rgba(7, 20, 38, 0.35) 100%)',
          }}
        />

        <div className="relative z-10 max-w-[1360px] mx-auto w-full px-4 sm:px-8 lg:px-12 pt-16 pb-10 sm:pt-24 sm:pb-14 flex-1 flex flex-col justify-center">
          <div className="max-w-[600px]">
            {/* Eyebrow: 01 + underline + CONTACT */}
            <div className="flex items-center gap-3 mb-5 font-['Plus_Jakarta_Sans'] text-[15px] font-semibold tracking-[3px] uppercase text-white/65">
              <span className="text-[#38bdf8] border-b-2 border-[#38bdf8] pb-0.5">01</span>
              <span>CONTACT</span>
            </div>

            {/* H1 */}
            <h1
              className="font-['Playfair_Display',Georgia,serif] font-medium text-white tracking-[-0.02em] leading-[1.1] mb-6"
              style={{ fontSize: 'clamp(38px, 5.5vw, 68px)' }}
            >
              Contact Us
            </h1>

            {/* Short Cyan Accent Bar */}
            <div className="w-14 h-[2.5px] bg-[#38bdf8] mb-6" />

            {/* Subtitle */}
            <p
              className="font-['Plus_Jakarta_Sans'] font-light text-white/82 leading-[1.8] max-w-[540px] mb-8"
              style={{ fontSize: 'clamp(16px, 1.3vw, 20px)' }}
            >
              Partner with Health Craft Media for healthcare website design, medical SEO, doctor branding, hospital growth strategies and compliant digital marketing across India.
            </p>

            {/* Pill CTA */}
            <button
              type="button"
              onClick={scrollToForm}
              className="h-[52px] px-8 rounded-full bg-white/8 border border-white/40 backdrop-blur-md hover:bg-white/15 text-white font-['Plus_Jakarta_Sans'] text-[13px] font-semibold tracking-[2px] uppercase inline-flex items-center gap-2.5 transition-all cursor-pointer"
            >
              <span>CONTACT US</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom-Center SCROLL Indicator */}
        <div className="relative z-10 pb-6 flex flex-col items-center justify-center gap-2 text-white/60">
          <span className="font-['Plus_Jakarta_Sans'] text-[10px] font-semibold tracking-[0.25em] uppercase">
            SCROLL
          </span>
          <div className="w-5 h-8 rounded-full border border-white/35 flex items-start justify-center p-1.5">
            <span className="w-1 h-2 rounded-full bg-[#38bdf8] animate-bounce" />
          </div>
        </div>
      </section>

      {/* 2. Centered Contact Form Card */}
      <section id="contact-form-section" className="py-16 sm:py-24 bg-white px-4 sm:px-6">
        <div className="max-w-[790px] mx-auto bg-white border border-slate-200/90 rounded-2xl shadow-[0_18px_50px_rgba(11,31,58,0.06)] p-7 sm:p-11">
          <h2 className="font-['Playfair_Display',Georgia,serif] text-[32px] font-medium leading-[1.2] text-[#0b1f3a] mb-8">
            Contact Form
          </h2>

          {submitted && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-emerald-800 font-['Plus_Jakarta_Sans'] text-sm">
              <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />
              <span>
                Thank you for reaching out to Health Craft Media. Our healthcare marketing team will contact you within 24 hours.
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Full Name*"
                className="w-full h-[52px] px-[18px] py-3 bg-white border border-[#e2e8f0] rounded-[12px] font-['Plus_Jakarta_Sans'] text-[14px] text-[#0b1f3a] placeholder:text-slate-400 focus:outline-none focus:border-[#0284c7] transition-colors"
              />
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Enter E-mail*"
                className="w-full h-[52px] px-[18px] py-3 bg-white border border-[#e2e8f0] rounded-[12px] font-['Plus_Jakarta_Sans'] text-[14px] text-[#0b1f3a] placeholder:text-slate-400 focus:outline-none focus:border-[#0284c7] transition-colors"
              />
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="Enter Phone*"
                className="w-full h-[52px] px-[18px] py-3 bg-white border border-[#e2e8f0] rounded-[12px] font-['Plus_Jakarta_Sans'] text-[14px] text-[#0b1f3a] placeholder:text-slate-400 focus:outline-none focus:border-[#0284c7] transition-colors"
              />
              <input
                type="text"
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Subject*"
                className="w-full h-[52px] px-[18px] py-3 bg-white border border-[#e2e8f0] rounded-[12px] font-['Plus_Jakarta_Sans'] text-[14px] text-[#0b1f3a] placeholder:text-slate-400 focus:outline-none focus:border-[#0284c7] transition-colors"
              />
            </div>

            <textarea
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Message*"
              className="w-full min-h-[140px] px-[18px] py-3.5 bg-white border border-[#e2e8f0] rounded-[12px] font-['Plus_Jakarta_Sans'] text-[14px] text-[#0b1f3a] placeholder:text-slate-400 focus:outline-none focus:border-[#0284c7] transition-colors resize-y"
            />

            <div className="pt-2">
              <button
                type="submit"
                className="h-[52px] px-9 rounded-full bg-[#0b1f3a] hover:bg-[#0284c7] text-white font-['Plus_Jakarta_Sans'] text-[13px] font-bold tracking-[0.14em] uppercase inline-flex items-center gap-2.5 transition-all cursor-pointer shadow-sm"
              >
                <span>SEND MESSAGE</span>
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 3. Find Us: Location Switcher + 3 Info Cards + Embedded Google Map */}
      <section className="pb-20 sm:pb-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 space-y-10">
          {/* Heading */}
          <div className="text-center space-y-3">
            <h2 className="font-['Playfair_Display',Georgia,serif] text-[36px] font-normal text-[#0b1f3a]">
              Find Us
            </h2>
            <div className="w-12 h-[2.5px] bg-[#0284c7] mx-auto rounded-full" />
          </div>

          {/* Centered Pill Location Switcher */}
          <div className="flex justify-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-1 p-1.5 rounded-full bg-slate-100 border border-slate-200/80">
              {LOCATIONS.map((loc) => {
                const isActive = loc.id === activeLoc
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setActiveLoc(loc.id)}
                    className={`px-5 py-2 rounded-full font-['Plus_Jakarta_Sans'] text-[12px] font-bold uppercase tracking-[0.05em] transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#0b1f3a] text-white shadow-xs'
                        : 'text-slate-600 hover:text-[#0b1f3a]'
                    }`}
                  >
                    {loc.tabLabel}
                  </button>
                )
              })}
            </div>
          </div>

          {/* 3-Column Equal-Height Office Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Address */}
            <div className="bg-[#f8fafc] border border-slate-200/80 rounded-2xl p-6 sm:p-7 space-y-2.5">
              <div className="flex items-center gap-2 text-[#0284c7] font-['Plus_Jakarta_Sans'] text-[11.5px] font-bold uppercase tracking-[0.12em]">
                <MapPin className="w-4 h-4" />
                <span>{currentLoc.addressTitle}</span>
              </div>
              <p className="font-['Plus_Jakarta_Sans'] text-[15px] font-bold text-[#0b1f3a] leading-relaxed">
                {currentLoc.address}
              </p>
            </div>

            {/* Phone */}
            <div className="bg-[#f8fafc] border border-slate-200/80 rounded-2xl p-6 sm:p-7 space-y-2.5">
              <div className="flex items-center gap-2 text-[#0284c7] font-['Plus_Jakarta_Sans'] text-[11.5px] font-bold uppercase tracking-[0.12em]">
                <Phone className="w-4 h-4" />
                <span>{currentLoc.phoneTitle}</span>
              </div>
              <p className="font-['Plus_Jakarta_Sans'] text-[15px] font-bold text-[#0b1f3a]">
                {currentLoc.phone}
              </p>
              <p className="font-['Plus_Jakarta_Sans'] text-[12.5px] text-slate-500">
                {currentLoc.hours}
              </p>
            </div>

            {/* Email */}
            <div className="bg-[#f8fafc] border border-slate-200/80 rounded-2xl p-6 sm:p-7 space-y-2.5">
              <div className="flex items-center gap-2 text-[#0284c7] font-['Plus_Jakarta_Sans'] text-[11.5px] font-bold uppercase tracking-[0.12em]">
                <Mail className="w-4 h-4" />
                <span>{currentLoc.emailTitle}</span>
              </div>
              <p className="font-['Plus_Jakarta_Sans'] text-[15px] font-bold text-[#0b1f3a] break-all">
                {currentLoc.email}
              </p>
              <p className="font-['Plus_Jakarta_Sans'] text-[12.5px] text-slate-500">
                {currentLoc.emailSub}
              </p>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="rounded-[24px] overflow-hidden border border-slate-200/80 shadow-sm">
            <iframe
              title={currentLoc.tabLabel}
              src={currentLoc.mapSrc}
              className="w-full h-[480px] border-0 block"
              style={{ filter: 'contrast(1.05)' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </main>
  )
}
