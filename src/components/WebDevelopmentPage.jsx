import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import webdevHeroImg from '../assets/webdev_hero.jpg'
import webdevDoctorImg from '../assets/webdev_doctor_ui.jpg'
import webdevDevicesImg from '../assets/webdev_devices_showcase.jpg'

const HOOK_TEXT = 'Built with Healthcare Understanding. Delivered with Digital Precision.'

const OVERVIEW_PARAGRAPHS = [
  'Health Craft Media is a healthcare-focused website development company offering professional website design and development for doctors, hospitals, clinics and healthcare businesses. We create modern, user-friendly and marketing-focused websites that represent your speciality, treatments, expertise and brand.',
  'Whether you are looking for website design for doctors, hospital website development or a professional healthcare website, our team understands the healthcare industry and how patients search for information online.',
  'We create websites that are SEO-ready, mobile-friendly, fast, easy to navigate and designed to generate enquiries and appointments. From individual doctors and hospitals to medical device companies, HealthTech and healthcare brands, we build websites that support your overall digital marketing strategy.',
]

const WORKS_FOR_YOU_PARAGRAPHS = [
  'For doctors, hospitals and healthcare businesses, a website is more than an online address. It is often the first place where a patient, caregiver or potential customer learns about your speciality, services, treatments and expertise. A well-planned website can help establish credibility even before someone makes a call or visits your facility.',
  'At Health Craft Media, we first understand your speciality, your audience and your business goals. Whether you are a doctor looking to build your practice, a hospital looking to increase enquiries, or a healthcare company introducing a product or service, we structure the website around what you want it to achieve.',
  'We focus on creating a website that is clear, professional and easy to navigate. Your important information — treatments, services, doctor profiles, facilities, procedures, locations and contact details — should be presented in a way that makes it easy for visitors to find what they are looking for.',
  'We also look at the website from a marketing perspective. The structure, content and user journey are planned to support your SEO, Google Business Profile, social media, YouTube and advertising efforts. This means your website becomes an active part of your digital marketing rather than simply being an online brochure.',
  'Depending on your requirements, we can develop your website using custom coding or WordPress. We also take care of the supporting requirements such as domain, hosting, SSL, security, backups, maintenance and ongoing updates.',
  "Most importantly, we don't believe every healthcare business needs the same kind of website. A specialist doctor, a multispeciality hospital, a diagnostic centre and a medical device company have very different audiences and objectives. Our approach is to build around those differences.",
  'The objective is simple — create a website that represents your healthcare brand professionally, builds trust and contributes to your long-term marketing and business growth.',
]

const WHAT_WE_DO_ITEMS = [
  'Website Design for Doctors',
  'Hospital Website Development',
  'Clinic & Healthcare Website Development',
  'Custom-Coded Websites',
  'WordPress Websites',
  'Healthcare Website Redesign',
  'Landing Pages',
  'Domain & Hosting',
  'Website Security & SSL',
  'Website Maintenance & Updates',
]

const UI_OPTIONS = [
  { id: 'ui1', label: 'UI 1 · Editorial Split' },
  { id: 'ui2', label: 'UI 2 · Minimal Typography' },
  { id: 'ui3', label: 'UI 3 · Studio Showcase' },
  { id: 'ui4', label: 'UI 4 · Agency Blueprint' },
]

function CtaLink({ label = 'Book Strategy Call', onBackHome }) {
  return (
    <a
      href="#contact"
      onClick={(e) => {
        if (onBackHome) {
          e.preventDefault()
          onBackHome('#contact')
        }
      }}
      className="border border-[#0B1B3D] px-6 sm:px-8 py-3 sm:py-3.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#0B1B3D] hover:bg-[#0B1B3D] hover:text-[#FEDB00] transition-all duration-300 inline-flex items-center gap-2 w-fit group"
    >
      <span>{label}</span>
      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
    </a>
  )
}

/* -------------------------------------------------------------------------- */
/* UI 1: Editorial Split (Directly mirrors HcmAgencyHero + MahantIntro style) */
/* -------------------------------------------------------------------------- */
function WebDevUI1({ onBackHome }) {
  return (
    <div className="bg-white text-[#0B1B3D]">
      {/* Hero */}
      <section
        className="relative w-full min-h-[440px] lg:min-h-[500px] bg-cover bg-center flex items-center py-12 sm:py-16"
        style={{ backgroundImage: `url(${webdevHeroImg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/88 to-white/35 pointer-events-none" />
        <div className="max-w-[1360px] mx-auto w-full px-4 sm:px-8 lg:px-12 relative z-10">
          <div className="max-w-2xl space-y-4">
            <p className="font-['Lora',serif] italic text-lg sm:text-2xl text-[#0B1B3D]/90">
              {HOOK_TEXT}
            </p>
            <h1 className="font-['Cinzel_Decorative','Cinzel',serif] text-3xl sm:text-5xl font-bold tracking-wide text-[#0B1B3D] leading-tight">
              Web <span className="text-[#FEDB00]">Development</span>
            </h1>
            <p className="font-['Lora',serif] text-sm sm:text-base text-[#0B1B3D]/80 leading-relaxed max-w-xl">
              {OVERVIEW_PARAGRAPHS[0]}
            </p>
            <div className="pt-2">
              <CtaLink onBackHome={onBackHome} />
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 sm:py-20 px-4 sm:px-8 lg:px-12 border-b border-slate-100">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.22em] text-[#F59E0B]">
              01 · Overview
            </span>
            <h2 className="font-['Plus_Jakarta_Sans'] font-extrabold text-2xl sm:text-3xl text-[#0B1B3D] tracking-tight">
              Healthcare Websites Engineered to Convert
            </h2>
            <div className="space-y-4 font-['Lora',serif] text-[15.5px] sm:text-base text-slate-700 leading-[1.8]">
              {OVERVIEW_PARAGRAPHS.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm">
              <img
                src={webdevDevicesImg}
                alt="Responsive Healthcare Websites"
                className="w-full h-[300px] sm:h-[360px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* A Website That Works for Your Healthcare Business */}
      <section className="py-16 sm:py-20 px-4 sm:px-8 lg:px-12 bg-slate-50/50">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white">
              <img
                src={webdevDoctorImg}
                alt="Doctor & Hospital Website Experience"
                className="w-full h-[340px] sm:h-[420px] object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.22em] text-[#F59E0B]">
              02 · Strategic Approach
            </span>
            <h2 className="font-['Cinzel',serif] text-2xl sm:text-4xl font-bold text-[#0B1B3D] leading-snug">
              A Website That Works for Your Healthcare Business
            </h2>
            <div className="w-16 h-[2.5px] bg-[#FEDB00]" />
            <div className="space-y-4 font-['Lora',serif] text-[15.5px] text-slate-700 leading-[1.85]">
              {WORKS_FOR_YOU_PARAGRAPHS.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What We Do in Web Development */}
      <section className="py-16 sm:py-20 px-4 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.22em] text-[#F59E0B] mb-2">
                03 · Capabilities
              </span>
              <h2 className="font-['Plus_Jakarta_Sans'] font-extrabold text-2xl sm:text-3xl text-[#0B1B3D]">
                What We Do in Web Development
              </h2>
            </div>
            <CtaLink label="Start Your Website" onBackHome={onBackHome} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {WHAT_WE_DO_ITEMS.map((item, idx) => (
              <div
                key={item}
                className="p-5 rounded-xl border border-slate-200/80 hover:border-[#FEDB00] hover:shadow-sm transition-all bg-white group"
              >
                <span className="font-['Space_Grotesk'] text-xs font-bold text-[#F59E0B]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-[14.5px] text-[#0B1B3D] mt-2 leading-snug group-hover:text-[#0B1B3D]">
                  {item}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* UI 2: Minimal Typography (Clean Text-Effect & Airy Editorial Focus)        */
/* -------------------------------------------------------------------------- */
function WebDevUI2({ onBackHome }) {
  return (
    <div className="bg-white text-[#0B1B3D]">
      {/* Centered Typographic Hero */}
      <section className="pt-14 pb-12 sm:pt-20 sm:pb-16 px-4 sm:px-8 lg:px-12 border-b border-slate-100">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <p className="font-['Cinzel',serif] text-[11px] font-bold uppercase tracking-[0.26em] text-[#F59E0B]">
            Healthcare Web Design &amp; Engineering
          </p>
          <h1 className="font-['Cinzel_Decorative','Cinzel',serif] text-4xl sm:text-6xl font-bold text-[#0B1B3D] tracking-tight leading-tight">
            Web <span className="relative inline-block">
              Development
              <span className="absolute left-0 right-0 bottom-1 h-2 bg-[#FEDB00]/60 -z-10" />
            </span>
          </h1>
          <p className="font-['Lora',serif] italic text-lg sm:text-2xl text-[#0B1B3D]/85 max-w-2xl mx-auto leading-relaxed">
            “{HOOK_TEXT}”
          </p>
        </div>

        <div className="max-w-[1160px] mx-auto mt-10 rounded-2xl overflow-hidden border border-slate-200/70 shadow-sm">
          <img
            src={webdevDevicesImg}
            alt="Web Development Showcase"
            className="w-full h-[280px] sm:h-[420px] object-cover"
          />
        </div>
      </section>

      {/* Clean Editorial Overview */}
      <section className="py-16 px-4 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="flex items-center gap-3">
            <span className="w-8 h-[2px] bg-[#FEDB00]" />
            <h2 className="font-['Space_Grotesk'] text-xs font-bold uppercase tracking-[0.22em] text-slate-500">
              Overview
            </h2>
          </div>

          <div className="space-y-6 font-['Lora',serif] text-base sm:text-[18px] text-[#0B1B3D]/85 leading-[1.9]">
            <p className="text-xl sm:text-2xl font-normal text-[#0B1B3D] leading-relaxed">
              {OVERVIEW_PARAGRAPHS[0]}
            </p>
            <p>{OVERVIEW_PARAGRAPHS[1]}</p>
            <p>{OVERVIEW_PARAGRAPHS[2]}</p>
          </div>
        </div>
      </section>

      {/* Hairline Divided Narrative + Image */}
      <section className="py-14 px-4 sm:px-8 lg:px-12 bg-slate-50/60 border-y border-slate-100">
        <div className="max-w-[1160px] mx-auto space-y-10">
          <div className="max-w-3xl">
            <h2 className="font-['Cinzel',serif] text-2xl sm:text-4xl font-bold text-[#0B1B3D] leading-tight">
              A Website That Works for Your Healthcare Business
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 divide-y divide-slate-200/80">
              {WORKS_FOR_YOU_PARAGRAPHS.map((p, idx) => (
                <div key={idx} className="py-4 first:pt-0 flex gap-4">
                  <span className="font-['Space_Grotesk'] text-xs font-bold text-[#F59E0B] pt-1.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <p className="font-['Lora',serif] text-[15.5px] text-slate-700 leading-[1.8]">
                    {p}
                  </p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
                <img
                  src={webdevDoctorImg}
                  alt="Healthcare Website for Doctors"
                  className="w-full h-[300px] object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
                <img
                  src={webdevHeroImg}
                  alt="Healthcare Digital Precision"
                  className="w-full h-[220px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Minimal Typographic List */}
      <section className="py-16 px-4 sm:px-8 lg:px-12">
        <div className="max-w-[1160px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-slate-200">
            <h2 className="font-['Plus_Jakarta_Sans'] font-extrabold text-2xl sm:text-3xl text-[#0B1B3D]">
              What We Do in Web Development
            </h2>
            <CtaLink onBackHome={onBackHome} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y divide-slate-100 md:gap-x-12">
            {WHAT_WE_DO_ITEMS.map((item, idx) => (
              <div
                key={item}
                className="py-4 flex items-center justify-between group hover:pl-2 transition-all"
              >
                <span className="font-['Plus_Jakarta_Sans'] font-semibold text-[15.5px] text-[#0B1B3D]">
                  {item}
                </span>
                <span className="font-['Space_Grotesk'] text-xs font-bold text-slate-400 group-hover:text-[#F59E0B]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* UI 3: Studio Showcase (Bold Navy Accent Header + Clean Split Columns)      */
/* -------------------------------------------------------------------------- */
function WebDevUI3({ onBackHome }) {
  return (
    <div className="bg-white text-[#0B1B3D]">
      {/* Split Studio Banner */}
      <section className="py-12 sm:py-16 px-4 sm:px-8 lg:px-12 border-b border-slate-100">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#0B1B3D] bg-[#FEDB00]/25 px-3 py-1 rounded-full">
              Health Craft Media · Web Studio
            </span>
            <h1 className="font-['Cinzel_Decorative','Cinzel',serif] text-3xl sm:text-5xl font-bold text-[#0B1B3D] leading-tight">
              Web <span className="text-[#F59E0B]">Development</span>
            </h1>
            <p className="font-['Lora',serif] italic text-lg sm:text-xl text-[#0B1B3D]/90 leading-relaxed">
              {HOOK_TEXT}
            </p>
            <div className="pt-1">
              <CtaLink onBackHome={onBackHome} />
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm col-span-2">
              <img
                src={webdevHeroImg}
                alt="Healthcare Web Studio"
                className="w-full h-[220px] sm:h-[260px] object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
              <img
                src={webdevDoctorImg}
                alt="Doctor Website Design"
                className="w-full h-[150px] object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
              <img
                src={webdevDevicesImg}
                alt="Mobile & Desktop Healthcare UI"
                className="w-full h-[150px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Overview 3-Column Strip */}
      <section className="py-14 px-4 sm:px-8 lg:px-12 bg-[#0B1B3D] text-white">
        <div className="max-w-[1360px] mx-auto space-y-8">
          <div className="flex items-center gap-3">
            <span className="w-6 h-[2px] bg-[#FEDB00]" />
            <h2 className="font-['Space_Grotesk'] text-xs font-bold uppercase tracking-[0.22em] text-[#FEDB00]">
              Overview
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {OVERVIEW_PARAGRAPHS.map((p, i) => (
              <div key={i} className="space-y-3 border-t border-white/15 pt-5">
                <span className="font-['Space_Grotesk'] text-xs font-bold text-[#FEDB00]">
                  0{i + 1}
                </span>
                <p className="font-['Lora',serif] text-[15px] text-white/85 leading-relaxed">
                  {p}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-16 px-4 sm:px-8 lg:px-12">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <h2 className="font-['Cinzel',serif] text-2xl sm:text-3xl font-bold text-[#0B1B3D] leading-snug lg:sticky lg:top-24">
              A Website That Works for Your Healthcare Business
            </h2>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WORKS_FOR_YOU_PARAGRAPHS.map((p, idx) => (
              <div
                key={idx}
                className={`p-5 rounded-xl border border-slate-100 bg-slate-50/60 ${
                  idx === WORKS_FOR_YOU_PARAGRAPHS.length - 1 ? 'sm:col-span-2 bg-[#FEDB00]/10 border-[#FEDB00]/40' : ''
                }`}
              >
                <p className="font-['Lora',serif] text-[15px] text-slate-700 leading-[1.75]">
                  {p}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-14 px-4 sm:px-8 lg:px-12 bg-slate-50 border-t border-slate-100">
        <div className="max-w-[1360px] mx-auto space-y-8">
          <h2 className="font-['Plus_Jakarta_Sans'] font-extrabold text-2xl sm:text-3xl text-[#0B1B3D]">
            What We Do in Web Development
          </h2>
          <div className="flex flex-wrap gap-3">
            {WHAT_WE_DO_ITEMS.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-slate-200 text-[13.5px] font-semibold text-[#0B1B3D] shadow-2xs"
              >
                <Check className="w-4 h-4 text-[#F59E0B]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* UI 4: Agency Blueprint (Clean Framed Card + Structured Reader Flow)        */
/* -------------------------------------------------------------------------- */
function WebDevUI4({ onBackHome }) {
  return (
    <div className="bg-slate-50/40 text-[#0B1B3D]">
      {/* Framed Hero */}
      <section className="pt-10 pb-12 px-4 sm:px-8 lg:px-12">
        <div className="max-w-[1360px] mx-auto bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center space-y-5">
            <span className="font-['Space_Grotesk'] text-xs font-bold uppercase tracking-[0.22em] text-[#F59E0B]">
              Service · Web Development
            </span>
            <h1 className="font-['Plus_Jakarta_Sans'] font-extrabold text-3xl sm:text-5xl text-[#0B1B3D] tracking-tight leading-[1.12]">
              Web Development
            </h1>
            <p className="font-['Lora',serif] italic text-lg sm:text-xl text-slate-700 leading-relaxed">
              {HOOK_TEXT}
            </p>
            <p className="font-['Lora',serif] text-[15px] text-slate-600 leading-relaxed">
              {OVERVIEW_PARAGRAPHS[0]}
            </p>
            <div className="pt-2">
              <CtaLink onBackHome={onBackHome} />
            </div>
          </div>
          <div className="lg:col-span-5 min-h-[280px]">
            <img
              src={webdevDoctorImg}
              alt="Doctor Reviewing Healthcare Website"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Overview Continuation */}
      <section className="pb-12 px-4 sm:px-8 lg:px-12">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {OVERVIEW_PARAGRAPHS.slice(1).map((p, i) => (
            <div
              key={i}
              className="bg-white p-7 rounded-2xl border border-slate-200/70 font-['Lora',serif] text-[15.5px] text-slate-700 leading-[1.8]"
            >
              {p}
            </div>
          ))}
        </div>
      </section>

      {/* Main Content + Devices Visual */}
      <section className="py-12 px-4 sm:px-8 lg:px-12 bg-white border-y border-slate-100">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-['Plus_Jakarta_Sans'] font-extrabold text-2xl sm:text-3xl text-[#0B1B3D]">
              A Website That Works for Your Healthcare Business
            </h2>
            <div className="space-y-4 font-['Lora',serif] text-[15px] text-slate-700 leading-[1.8]">
              {WORKS_FOR_YOU_PARAGRAPHS.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <img
              src={webdevDevicesImg}
              alt="Multi-Device Healthcare Portal"
              className="w-full h-[280px] object-cover rounded-2xl border border-slate-200"
            />
            <img
              src={webdevHeroImg}
              alt="Modern Web Studio"
              className="w-full h-[220px] object-cover rounded-2xl border border-slate-200"
            />
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-14 px-4 sm:px-8 lg:px-12">
        <div className="max-w-[1360px] mx-auto">
          <h2 className="font-['Plus_Jakarta_Sans'] font-extrabold text-2xl sm:text-3xl text-[#0B1B3D] mb-8">
            What We Do in Web Development
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {WHAT_WE_DO_ITEMS.map((item) => (
              <div
                key={item}
                className="bg-white px-4 py-4 rounded-xl border border-slate-200/80 flex items-start gap-2.5"
              >
                <span className="w-2 h-2 rounded-full bg-[#FBBF24] mt-1.5 shrink-0" />
                <span className="font-['Plus_Jakarta_Sans'] font-semibold text-[13.5px] text-[#0B1B3D]">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default function WebDevelopmentPage({ onNavigateHome }) {
  const [selectedUI, setSelectedUI] = useState('ui1')

  return (
    <main className="min-h-screen bg-white">
      {/* Header Configuration / UI Selector Bar */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-8 lg:px-12 py-2.5">
        <div className="max-w-[1360px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigateHome('#home')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1B3D]/80 hover:text-[#0B1B3D] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1.5 hidden sm:inline">
              Select UI Layout:
            </span>
            {UI_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelectedUI(opt.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  selectedUI === opt.id
                    ? 'bg-[#0B1B3D] text-[#FEDB00] shadow-xs'
                    : 'bg-slate-100 text-[#0B1B3D]/75 hover:bg-slate-200/80'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Render Selected UI */}
      {selectedUI === 'ui1' && <WebDevUI1 onBackHome={onNavigateHome} />}
      {selectedUI === 'ui2' && <WebDevUI2 onBackHome={onNavigateHome} />}
      {selectedUI === 'ui3' && <WebDevUI3 onBackHome={onNavigateHome} />}
      {selectedUI === 'ui4' && <WebDevUI4 onBackHome={onNavigateHome} />}
    </main>
  )
}
