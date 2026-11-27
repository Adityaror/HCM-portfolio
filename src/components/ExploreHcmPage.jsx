import { useState } from 'react'
import {
  Stethoscope,
  Building2,
  Pill,
  Cpu,
  Activity,
  ShieldCheck,
  Play,
  X,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
} from 'lucide-react'
import heroImg from '../assets/hcm_hero_hospital.jpg'
import doctorImg from '../assets/healthcare_doctor.jpg'
import hospitalImg from '../assets/healthcare_seo.jpg'
import clinicImg from '../assets/hospital_building.jpg'
import techImg from '../assets/healthcare_tech.jpg'
import collabImg from '../assets/hcm_agency_meeting.jpg'
import bpoImg from '../assets/healthcare_clinic.jpg'
import webdevHeroImg from '../assets/exact_hero_graphic.png'

const ECOSYSTEM_SEGMENTS = [
  {
    icon: Stethoscope,
    title: 'Doctors, Specialists & Practitioners',
    desc: 'Building a strong digital presence around each doctor’s speciality, surgical expertise, treatments and patient-searched information.',
  },
  {
    icon: Building2,
    title: 'Hospitals, Clinics & Diagnostic Centres',
    desc: 'Structuring departments, treatments, doctor profiles, facilities and locations so patients and caregivers find answers quickly.',
  },
  {
    icon: Pill,
    title: 'Pharmaceutical Companies & OTC Brands',
    desc: 'Product awareness, consumer education and clear, responsible communication aligned with advertising regulations.',
  },
  {
    icon: Cpu,
    title: 'Medical Equipment & Device Manufacturers',
    desc: 'Understanding diagnostic machines, imaging systems and surgical equipment before explaining their clinical value to buyers.',
  },
  {
    icon: Activity,
    title: 'Healthcare Technology & HealthTech',
    desc: 'Helping HealthTech platforms connect meaningfully with doctors, hospital management, procurement teams and institutions.',
  },
  {
    icon: ShieldCheck,
    title: 'Specialised Healthcare Businesses',
    desc: 'Tailored digital strategies built around each organisation’s audience, objectives and regulatory responsibilities.',
  },
]

const OUR_WORK_ITEMS = [
  {
    category: 'Digital Presence',
    title: 'Healthcare Website Development',
    summary:
      'Modern, SEO-ready, mobile-friendly websites for doctors, hospitals, clinics and MedTech brands—designed to convert visitors into enquiries.',
    img: webdevHeroImg,
  },
  {
    category: 'Search & Local',
    title: 'SEO & Google Business Profile',
    summary:
      'Helping specialists, clinics and multi-specialty hospitals appear clearly when patients search for treatments, procedures and local care.',
    img: hospitalImg,
  },
  {
    category: 'Content & Ads',
    title: 'Social Media, YouTube & Digital Ads',
    summary:
      'Consistent, informative content and targeted campaigns that educate patients, build trust and support long-term practice growth.',
    img: collabImg,
  },
  {
    category: 'MedTech B2B',
    title: 'Medical Equipment & HealthTech Positioning',
    summary:
      'Translating complex technical specifications and clinical applications into clear communication for surgeons, hospitals and procurement teams.',
    img: techImg,
  },
]

const SAMPLE_VIDEOS = [
  {
    id: 'vid-doctor',
    tag: 'Doctor Authority',
    title: 'Patient Education & Speciality Explainers',
    duration: '02:15',
    desc: 'Clear, guideline-compliant video content helping specialists explain procedures, recovery and treatment options to patients.',
    img: doctorImg,
  },
  {
    id: 'vid-hospital',
    tag: 'Hospital Showcase',
    title: 'Multi-Specialty Facility & Care Journeys',
    duration: '03:05',
    desc: 'Highlighting hospital departments, clinical teams and diagnostic infrastructure with warmth, clarity and trust.',
    img: clinicImg,
  },
  {
    id: 'vid-medtech',
    tag: 'MedTech & Devices',
    title: 'Clinical Technology & Equipment Overviews',
    duration: '02:40',
    desc: 'Demonstrating how specialised surgical and diagnostic machines work and the practical clinical value they deliver.',
    img: bpoImg,
  },
]

export default function ExploreHcmPage({ onNavigateHome }) {
  const [activeWorkFilter, setActiveWorkFilter] = useState('All')
  const [previewVideo, setPreviewVideo] = useState(null)

  const filters = ['All', 'Digital Presence', 'Search & Local', 'Content & Ads', 'MedTech B2B']
  const filteredWork =
    activeWorkFilter === 'All'
      ? OUR_WORK_ITEMS
      : OUR_WORK_ITEMS.filter((w) => w.category === activeWorkFilter)

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main className="bg-white text-[#1a1a1a]">
      {/* 1. Hero Banner (Cohesive 2-Line Luxury Editorial) */}
      <section className="relative w-full min-h-[520px] lg:min-h-[580px] bg-[#071426] flex flex-col justify-between overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImg})` }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(7, 20, 38, 0.96) 0%, rgba(11, 31, 58, 0.88) 48%, rgba(11, 31, 58, 0.48) 78%, rgba(7, 20, 38, 0.35) 100%)',
          }}
        />

        <div className="relative z-10 max-w-[1360px] mx-auto w-full px-4 sm:px-8 lg:px-12 pt-16 pb-12 sm:pt-20 sm:pb-14 flex-1 flex flex-col justify-center">
          <div className="max-w-[860px]">
            <p className="font-['Plus_Jakarta_Sans'] text-[13px] sm:text-[15px] font-medium uppercase tracking-[0.14em] text-[#38bdf8] mb-3.5">
              EXPLORE HEALTH CRAFT MEDIA · PUNE, INDIA
            </p>
            <h1 className="font-['Cinzel',serif] text-[30px] sm:text-[42px] lg:text-[48px] xl:text-[52px] font-normal leading-[1.14] tracking-[-0.015em] text-white">
              <span className="block lg:whitespace-nowrap">ACROSS THE HEALTHCARE ECOSYSTEM.</span>
              <span className="block lg:whitespace-nowrap">BUILT ON CLINICAL CLARITY.</span>
            </h1>
            <div className="w-16 h-[1px] bg-white/30 my-5" />
            <p className="font-['Plus_Jakarta_Sans'] font-light text-[16px] sm:text-[18px] leading-[1.65] tracking-[0.015em] text-white/80 max-w-[580px]">
              Explore who we work with, how we bridge healthcare expertise with digital execution, our creative video work and our compliance-first approach to medical guidelines.
            </p>
            <button
              type="button"
              onClick={() => scrollToSection('who-we-work-with')}
              className="mt-7 h-[48px] px-8 rounded-full border border-white/30 bg-transparent hover:bg-white/10 text-white font-['Plus_Jakarta_Sans'] text-[13px] font-medium uppercase tracking-[0.12em] inline-flex items-center gap-2 transition-all cursor-pointer"
            >
              <span>EXPLORE OUR WORK</span>
              <ChevronDown className="w-4 h-4 text-[#FEDB00]" />
            </button>
          </div>
        </div>

        <div className="relative z-10 w-full bg-[#061224]/95 border-t border-white/10">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            <div className="py-4 px-4 flex items-center justify-center gap-2.5 text-[#f0f9ff] font-['Plus_Jakarta_Sans'] text-[12px] font-light uppercase tracking-[0.14em]">
              <span className="text-[#38bdf8]">◇</span>
              <span>6 HEALTHCARE VERTICALS</span>
            </div>
            <div className="py-4 px-4 flex items-center justify-center gap-2.5 text-[#f0f9ff] font-['Plus_Jakarta_Sans'] text-[12px] font-light uppercase tracking-[0.14em]">
              <span className="text-[#38bdf8]">◇</span>
              <span>INTEGRATED DIGITAL PRECISION</span>
            </div>
            <div className="py-4 px-4 flex items-center justify-center gap-2.5 text-[#f0f9ff] font-['Plus_Jakarta_Sans'] text-[12px] font-light uppercase tracking-[0.14em]">
              <span className="text-[#38bdf8]">◇</span>
              <span>NMC &amp; REGULATORY COMPLIANCE</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who We Work With */}
      <section id="who-we-work-with" className="py-20 sm:py-24 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-12 space-y-3">
            <span className="font-['Plus_Jakarta_Sans'] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0284c7]">
              01 · WHO WE WORK WITH
            </span>
            <h2 className="font-['Cinzel',serif] text-3xl sm:text-[40px] font-normal text-[#0b1f3a] leading-tight">
              ACROSS THE HEALTHCARE ECOSYSTEM
            </h2>
            <p className="font-['Plus_Jakarta_Sans'] font-light text-[16px] leading-[1.8] text-[#555555]">
              Specialising in one industry allows us to understand different medical specialities, treatments, hospital operations, pharmaceutical products and medical technologies—and the distinct audiences they serve.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ECOSYSTEM_SEGMENTS.map((seg) => {
              const Icon = seg.icon
              return (
                <div
                  key={seg.title}
                  className="p-7 rounded-2xl border border-slate-200/80 bg-[#f8fafc]/60 hover:bg-white hover:border-[#0b1f3a]/30 hover:shadow-md transition-all space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#0b1f3a] text-[#FEDB00] flex items-center justify-center">
                    <Icon className="w-5 h-5" strokeWidth={1.7} />
                  </div>
                  <h3 className="font-['Cinzel',serif] text-[19px] font-medium text-[#0b1f3a]">
                    {seg.title}
                  </h3>
                  <p className="font-['Plus_Jakarta_Sans'] font-light text-[14.5px] leading-[1.75] text-[#666666]">
                    {seg.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. Our Work */}
      <section id="our-work" className="py-20 sm:py-24 bg-[#f8fafc] border-y border-slate-200/70">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <span className="font-['Plus_Jakarta_Sans'] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0284c7]">
                02 · OUR WORK
              </span>
              <h2 className="font-['Cinzel',serif] text-3xl sm:text-[40px] font-normal text-[#0b1f3a] leading-tight">
                REAL PROJECTS. REAL IMPACT.
              </h2>
              <p className="font-['Plus_Jakarta_Sans'] font-light text-[15.5px] leading-[1.8] text-[#555555]">
                From healthcare websites and local search visibility to complex MedTech communication—every engagement begins with understanding what you offer and who makes the decision.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setActiveWorkFilter(f)}
                  className={`px-4 py-2 rounded-full font-['Plus_Jakarta_Sans'] text-xs font-semibold transition-all cursor-pointer ${
                    activeWorkFilter === f
                      ? 'bg-[#0b1f3a] text-[#FEDB00]'
                      : 'bg-white text-[#0b1f3a]/75 border border-slate-200 hover:border-[#0b1f3a]/40'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredWork.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-lg transition-all group"
              >
                <div className="h-[240px] overflow-hidden relative">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 bg-[#0b1f3a]/90 text-[#FEDB00] font-['Plus_Jakarta_Sans'] text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>
                <div className="p-7 space-y-2.5">
                  <h3 className="font-['Cinzel',serif] text-[22px] font-medium text-[#0b1f3a]">
                    {item.title}
                  </h3>
                  <p className="font-['Plus_Jakarta_Sans'] font-light text-[15px] leading-[1.75] text-[#666666]">
                    {item.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Sample Videos */}
      <section id="sample-videos" className="py-20 sm:py-24 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-12 space-y-3">
            <span className="font-['Plus_Jakarta_Sans'] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0284c7]">
              03 · SAMPLE VIDEOS
            </span>
            <h2 className="font-['Cinzel',serif] text-3xl sm:text-[40px] font-normal text-[#0b1f3a] leading-tight">
              SEE OUR CREATIVE WORK
            </h2>
            <p className="font-['Plus_Jakarta_Sans'] font-light text-[15.5px] leading-[1.8] text-[#555555]">
              Making complex medical information easier to understand through structured YouTube and video communication for doctors, hospitals and medical technology brands.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {SAMPLE_VIDEOS.map((vid) => (
              <div
                key={vid.id}
                onClick={() => setPreviewVideo(vid)}
                className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-xs hover:shadow-xl transition-all cursor-pointer group"
              >
                <div className="relative h-[220px] overflow-hidden">
                  <img
                    src={vid.img}
                    alt={vid.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#071426]/45 flex items-center justify-center group-hover:bg-[#071426]/30 transition-colors">
                    <span className="w-14 h-14 rounded-full bg-white/95 text-[#0b1f3a] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                  </div>
                  <span className="absolute bottom-3 right-3 bg-[#0b1f3a]/85 text-white font-['Plus_Jakarta_Sans'] text-[11px] font-semibold px-2.5 py-0.5 rounded">
                    {vid.duration}
                  </span>
                </div>
                <div className="p-6 space-y-2">
                  <span className="font-['Plus_Jakarta_Sans'] text-[11px] font-semibold uppercase tracking-wider text-[#0284c7]">
                    {vid.tag}
                  </span>
                  <h3 className="font-['Cinzel',serif] text-[19px] font-medium text-[#0b1f3a]">
                    {vid.title}
                  </h3>
                  <p className="font-['Plus_Jakarta_Sans'] font-light text-[14px] leading-[1.7] text-[#666666]">
                    {vid.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. NMC Guidelines */}
      <section id="nmc-guidelines" className="py-20 sm:py-24 bg-[#071426] text-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="font-['Plus_Jakarta_Sans'] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FEDB00]">
              04 · NMC GUIDELINES &amp; COMPLIANCE
            </span>
            <h2 className="font-['Cinzel',serif] text-3xl sm:text-[40px] font-normal text-white leading-tight">
              RESPONSIBLE COMMUNICATION FOR DOCTORS &amp; HOSPITALS
            </h2>
            <p className="font-['Plus_Jakarta_Sans'] font-light text-[16px] leading-[1.85] text-white/80">
              Marketing healthcare is not the same as marketing other businesses. Doctors and hospitals have professional guidelines and restrictions on advertising and promotion. At Health Craft Media, we consider responsible communication a core foundation of healthcare digital marketing.
            </p>
            <button
              type="button"
              onClick={() => onNavigateHome && onNavigateHome('#contact')}
              className="mt-2 inline-flex items-center gap-3 px-8 py-4 border border-white/35 bg-transparent hover:bg-[#FEDB00] hover:border-[#FEDB00] hover:text-[#0b1f3a] text-white font-['Plus_Jakarta_Sans'] text-[13px] font-semibold uppercase tracking-[0.18em] transition-all cursor-pointer"
            >
              <span>DISCUSS COMPLIANT STRATEGY</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-white/[0.05] border border-white/15 rounded-2xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#38bdf8] font-['Plus_Jakarta_Sans'] text-xs font-semibold uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" />
                <span>What Can Be Shared</span>
              </div>
              <ul className="space-y-2.5 font-['Plus_Jakarta_Sans'] font-light text-[14px] text-white/80 leading-relaxed">
                <li>◇ Educational medical awareness &amp; patient guidance</li>
                <li>◇ Verified doctor qualifications, specialities &amp; timings</li>
                <li>◇ Factual hospital facilities, departments &amp; locations</li>
                <li>◇ Clear, accurate product &amp; clinical technology details</li>
              </ul>
            </div>

            <div className="bg-white/[0.05] border border-white/15 rounded-2xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#FEDB00] font-['Plus_Jakarta_Sans'] text-xs font-semibold uppercase tracking-wider">
                <AlertCircle className="w-4 h-4" />
                <span>What We Avoid</span>
              </div>
              <ul className="space-y-2.5 font-['Plus_Jakarta_Sans'] font-light text-[14px] text-white/80 leading-relaxed">
                <li>◇ Sensational or unverified clinical claims</li>
                <li>◇ Misleading guarantees on surgical or medical outcomes</li>
                <li>◇ Generic consumer-style promotional gimmicks</li>
                <li>◇ Practices conflicting with NMC &amp; industry norms</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Video Preview Modal */}
      {previewVideo && (
        <div
          className="fixed inset-0 z-50 bg-[#071426]/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreviewVideo(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[260px]">
              <img
                src={previewVideo.img}
                alt={previewVideo.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setPreviewVideo(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#0b1f3a]/85 text-white flex items-center justify-center cursor-pointer"
                aria-label="Close preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-3">
              <span className="font-['Plus_Jakarta_Sans'] text-xs font-semibold uppercase tracking-wider text-[#0284c7]">
                {previewVideo.tag} · {previewVideo.duration}
              </span>
              <h3 className="font-['Cinzel',serif] text-2xl text-[#0b1f3a]">
                {previewVideo.title}
              </h3>
              <p className="font-['Plus_Jakarta_Sans'] font-light text-[15px] text-[#555555] leading-relaxed">
                {previewVideo.desc}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setPreviewVideo(null)
                    if (onNavigateHome) onNavigateHome('#contact')
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#0b1f3a] text-[#FEDB00] font-['Plus_Jakarta_Sans'] text-xs font-semibold uppercase tracking-wider rounded-full cursor-pointer"
                >
                  <span>Request Video Portfolio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
