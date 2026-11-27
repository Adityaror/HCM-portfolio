import { useState } from 'react'
import {
  ChevronDown,
  Plus,
  Minus,
  ArrowRight,
  Stethoscope,
  Pill,
  Cpu,
} from 'lucide-react'
import aboutHeroImg from '../assets/about_hero_hcm.jpg'
import aboutIntroImg from '../assets/about_hcm_intro.jpg'
import founderImg from '../assets/about_founder_ritesh.jpg'
import doctorImg from '../assets/hcm_doctor_leader.jpg'
import hospitalImg from '../assets/hcm_hospital_exterior.jpg'
import clinicImg from '../assets/hcm_modern_clinic.jpg'
import techImg from '../assets/hcm_healthcare_tech.jpg'

const SECTOR_CARDS = [
  {
    icon: Stethoscope,
    title: 'Doctors, Specialists & Hospitals',
    desc: 'Building a strong digital presence and communicating clinical expertise, treatments and specialities to the right patients.',
  },
  {
    icon: Pill,
    title: 'Pharmaceutical & OTC Brands',
    desc: 'Product awareness, consumer education and responsible marketing while respecting applicable advertising regulations.',
  },
  {
    icon: Cpu,
    title: 'Medical Equipment & HealthTech',
    desc: 'Understanding diagnostic machines, imaging systems and surgical devices first—so their clinical value is explained clearly.',
  },
]

const FOUNDER_CHAPTERS = [
  {
    num: '01',
    title: 'Media Foundation — Smile Group & The Times of India',
    body: 'My professional journey started in the media industry with organisations like Smile Group and The Times of India, followed by other media houses—helping me understand media, communication, advertising and brand building.',
  },
  {
    num: '02',
    title: 'Hospital Marketing & Clinical Operations',
    body: 'I moved into the healthcare sector and worked in hospital marketing, gaining first-hand understanding of how hospitals function, how different medical specialities work and how healthcare services need to be communicated to patients.',
  },
  {
    num: '03',
    title: 'Pharmaceutical & OTC Product Lifecycle',
    body: 'My next experience was in the pharmaceutical and OTC product segment, leading projects across the complete product lifecycle—from research and planning to marketing and sales.',
  },
  {
    num: '04',
    title: 'HealthTech Networks & Starting Health Craft Media',
    body: 'Later in HealthTech, I led projects across multiple cities building a network of doctors and hospitals. Seeing how difficult it was for them to find an agency that truly understood healthcare led me to start Health Craft Media.',
  },
]

const WHY_HEALTHCARE_ACCORDION = [
  {
    id: 'different',
    title: 'Because Healthcare Marketing Needs a Different Understanding',
    content:
      'Marketing a hospital is different from marketing a retail business. Promoting a doctor requires a different approach from promoting an OTC product. Each healthcare category has its own requirements, audience and challenges—which is why we chose to specialise exclusively in healthcare.',
  },
  {
    id: 'specialised',
    title: 'Healthcare Is a Specialised Industry',
    content:
      'Understanding a surgeon’s work is different from understanding a gynaecologist’s practice. Hospital marketing requires understanding departments, treatments and patient requirements, while medical equipment marketing requires knowing how the machine works, where it is used and who makes the purchase decision.',
  },
  {
    id: 'guidelines',
    title: 'Healthcare Marketing Has Its Own Guidelines',
    content:
      'Doctors and hospitals have professional guidelines and restrictions on advertising and promotion. A healthcare marketing agency must understand what can be communicated, what should be avoided and how to build a strong digital presence responsibly within applicable rules.',
  },
  {
    id: 'focus',
    title: 'Why We Choose to Work Only in Healthcare',
    content:
      'We focus on doctors, medical specialists, hospitals, clinics, diagnostic centres, pharmaceutical & OTC brands, medical device manufacturers and HealthTech companies—bringing together website development, SEO, Google Business Profile optimisation, social media, YouTube and digital advertising.',
  },
]

export default function AboutUsPage({ onNavigateHome }) {
  const [openAccordion, setOpenAccordion] = useState('different')

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main className="bg-white text-[#1a1a1a]">
      {/* 1. Hero Banner (2-Line Luxury Editorial + Trust Strip) */}
      <section className="relative w-full min-h-[560px] lg:min-h-[630px] bg-[#071426] flex flex-col justify-between overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${aboutHeroImg})` }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(7, 20, 38, 0.96) 0%, rgba(11, 31, 58, 0.88) 46%, rgba(11, 31, 58, 0.45) 75%, rgba(7, 20, 38, 0.35) 100%)',
          }}
        />

        <div className="relative z-10 max-w-[1360px] mx-auto w-full px-4 sm:px-8 lg:px-12 pt-16 pb-12 sm:pt-24 sm:pb-16 flex-1 flex flex-col justify-center">
          <div className="max-w-[860px]">
            <p className="font-['Plus_Jakarta_Sans'] text-[13px] sm:text-[15px] font-medium uppercase tracking-[0.14em] text-[#38bdf8] mb-3.5">
              ABOUT HEALTH CRAFT MEDIA · PUNE, INDIA
            </p>
            <h1 className="font-['Cinzel',serif] text-[30px] sm:text-[42px] lg:text-[48px] xl:text-[52px] font-normal leading-[1.14] tracking-[-0.015em] text-white">
              <span className="block lg:whitespace-nowrap">HEALTHCARE MARKETING.</span>
              <span className="block lg:whitespace-nowrap">WITH PURPOSE. WITH PRECISION.</span>
            </h1>
            <div className="w-16 h-[1px] bg-white/30 my-5" />
            <p className="font-['Plus_Jakarta_Sans'] font-light text-[16px] sm:text-[18px] leading-[1.65] tracking-[0.015em] text-white/80 max-w-[560px]">
              A specialised healthcare marketing agency partnering with doctors, specialists, hospitals, pharmaceutical companies, OTC brands, medical equipment manufacturers and healthcare technology businesses.
            </p>
            <button
              type="button"
              onClick={() => scrollToSection('founder')}
              className="mt-7 h-[48px] px-8 rounded-full border border-white/30 bg-transparent hover:bg-white/10 text-white font-['Plus_Jakarta_Sans'] text-[13px] sm:text-[14px] font-medium uppercase tracking-[0.12em] inline-flex items-center gap-2 transition-all cursor-pointer"
            >
              <span>DISCOVER OUR STORY</span>
              <ChevronDown className="w-4 h-4 text-[#FEDB00]" />
            </button>
          </div>
        </div>

        <div className="relative z-10 w-full bg-[#061224]/95 border-t border-white/10">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            <div className="py-4 px-4 flex items-center justify-center gap-2.5 text-[#f0f9ff] font-['Plus_Jakarta_Sans'] text-[12px] font-light uppercase tracking-[0.14em]">
              <span className="text-[#38bdf8]">◇</span>
              <span>HEALTHCARE-ONLY SPECIALISATION</span>
            </div>
            <div className="py-4 px-4 flex items-center justify-center gap-2.5 text-[#f0f9ff] font-['Plus_Jakarta_Sans'] text-[12px] font-light uppercase tracking-[0.14em]">
              <span className="text-[#38bdf8]">◇</span>
              <span>PUNE · PAN-INDIA NETWORK</span>
            </div>
            <div className="py-4 px-4 flex items-center justify-center gap-2.5 text-[#f0f9ff] font-['Plus_Jakarta_Sans'] text-[12px] font-light uppercase tracking-[0.14em]">
              <span className="text-[#38bdf8]">◇</span>
              <span>COMPLIANCE-FIRST PRECISION</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Meet the Founder — Bright Architectural Split + Numbered Chapters */}
      <section id="founder" className="py-20 sm:py-24 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-slate-200">
            <div>
              <span className="font-['Plus_Jakarta_Sans'] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0284c7]">
                01 · MEET THE FOUNDER
              </span>
              <h2 className="font-['Cinzel',serif] text-3xl sm:text-[40px] font-normal text-[#0b1f3a] mt-2">
                RITESH SHARMA
              </h2>
            </div>
            <p className="font-['Plus_Jakarta_Sans'] text-sm font-medium text-slate-500 uppercase tracking-wider">
              Founder &amp; Director · Health Craft Media
            </p>
          </div>

          <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Portrait + Why I Started */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm">
                <img
                  src={founderImg}
                  alt="Ritesh Sharma - Founder & Director, Health Craft Media"
                  className="w-full h-[360px] sm:h-[420px] object-cover object-top"
                />
              </div>
              <div className="bg-[#f8fafc] p-6 rounded-xl border border-slate-200/80 space-y-2.5">
                <h3 className="font-['Cinzel',serif] text-lg font-medium text-[#0b1f3a]">
                  Why I Started Health Craft Media
                </h3>
                <p className="font-['Plus_Jakarta_Sans'] font-light text-[14.5px] leading-[1.75] text-[#555555]">
                  I noticed many doctors and hospitals wanted to improve their digital presence, yet finding an agency that truly understood medical specialities, treatments, procedures and guidelines was rare. I started HCM to build an agency exclusively for healthcare.
                </p>
              </div>
            </div>

            {/* Right Clean Chapter List */}
            <div className="lg:col-span-7 divide-y divide-slate-200/90">
              {FOUNDER_CHAPTERS.map((ch) => (
                <div key={ch.num} className="py-6 first:pt-0 flex items-start gap-5 sm:gap-7">
                  <span className="font-['Cinzel',serif] text-3xl sm:text-4xl font-normal text-[#0b1f3a]/25 shrink-0 leading-none pt-1">
                    {ch.num}
                  </span>
                  <div className="space-y-2">
                    <h3 className="font-['Cinzel',serif] text-[19px] sm:text-[21px] font-medium text-[#0b1f3a]">
                      {ch.title}
                    </h3>
                    <p className="font-['Plus_Jakarta_Sans'] font-light text-[15px] leading-[1.8] text-[#555555]">
                      {ch.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. About Health Craft Media — Bright Magazine Editorial Spread */}
      <section id="about-hcm" className="py-20 sm:py-24 bg-[#f8fafc] border-y border-slate-200/70">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Pull-Statement + Framed Photo */}
            <div className="lg:col-span-5 space-y-6">
              <span className="font-['Plus_Jakarta_Sans'] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0284c7]">
                02 · ABOUT HEALTH CRAFT MEDIA
              </span>
              <h2 className="font-['Cinzel',serif] text-2xl sm:text-[34px] font-normal text-[#0b1f3a] leading-[1.25]">
                Healthcare is our specialisation. Understanding it is what sets us apart.
              </h2>
              <div className="w-14 h-[2px] bg-[#FEDB00]" />
              <div className="rounded-xl overflow-hidden border border-slate-200/80 shadow-sm bg-white">
                <img
                  src={aboutIntroImg}
                  alt="Health Craft Media Healthcare Strategy"
                  className="w-full h-[260px] sm:h-[300px] object-cover"
                />
              </div>
            </div>

            {/* Right Clean Editorial Narrative + 3 Minimal Hairline Sector Rows */}
            <div className="lg:col-span-7 space-y-6 lg:pt-6">
              <p className="font-['Plus_Jakarta_Sans'] font-light text-[17px] sm:text-[18px] leading-[1.85] text-[#333333]">
                Health Craft Media is a specialised healthcare marketing agency based out of Pune, India. Healthcare marketing requires more than a general understanding of digital platforms—it requires understanding medical specialities, healthcare services, pharmaceutical products, medical technologies and the audiences they serve.
              </p>
              <p className="font-['Plus_Jakarta_Sans'] font-light text-[15.5px] leading-[1.85] text-[#666666]">
                Our role is to bridge the gap between healthcare expertise and effective market communication. We combine healthcare-focused thinking with website development, SEO, Google Business Profile optimisation, social media, YouTube, digital advertising and creative communication—with due attention to medical regulations and standards.
              </p>

              <div className="pt-4 divide-y divide-slate-200 border-t border-slate-200">
                {SECTOR_CARDS.map((card) => {
                  const Icon = card.icon
                  return (
                    <div key={card.title} className="py-4 flex items-start gap-4">
                      <Icon className="w-5 h-5 text-[#0284c7] shrink-0 mt-1" strokeWidth={1.7} />
                      <div>
                        <h3 className="font-['Cinzel',serif] text-[16px] font-medium text-[#0b1f3a]">
                          {card.title}
                        </h3>
                        <p className="font-['Plus_Jakarta_Sans'] font-light text-[14px] leading-[1.7] text-[#666666] mt-0.5">
                          {card.desc}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Why Healthcare? — Interactive Editorial Accordion + 2x2 Photo Mosaic */}
      <section id="why-healthcare" className="py-20 sm:py-24 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Accordion */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="font-['Plus_Jakarta_Sans'] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0284c7]">
                03 · WHY HEALTHCARE?
              </span>
              <h2 className="font-['Cinzel',serif] text-3xl sm:text-[38px] font-normal text-[#0b1f3a] mt-2 leading-tight">
                HEALTHCARE MARKETING NEEDS A DIFFERENT UNDERSTANDING.
              </h2>
            </div>

            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {WHY_HEALTHCARE_ACCORDION.map((item) => {
                const isOpen = openAccordion === item.id
                return (
                  <div key={item.id} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? null : item.id)}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="font-['Cinzel',serif] text-[17px] sm:text-[19px] font-medium text-[#0b1f3a] group-hover:text-[#0284c7] transition-colors">
                        {item.title}
                      </span>
                      <span className="w-7 h-7 rounded-full border border-slate-300 flex items-center justify-center shrink-0 text-[#0b1f3a]">
                        {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="font-['Plus_Jakarta_Sans'] font-light text-[15px] leading-[1.8] text-[#555555] pt-3 pr-8">
                        {item.content}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right 2x2 Minimal Photo Mosaic */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
            {[
              { img: doctorImg, label: 'Doctors & Specialists' },
              { img: hospitalImg, label: 'Hospitals & Clinics' },
              { img: clinicImg, label: 'Pharma & OTC' },
              { img: techImg, label: 'MedTech & HealthTech' },
            ].map((tile) => (
              <div
                key={tile.label}
                className="relative h-[180px] sm:h-[210px] rounded-xl overflow-hidden border border-slate-200 group"
              >
                <img
                  src={tile.img}
                  alt={tile.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f3a]/85 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 right-3 font-['Plus_Jakarta_Sans'] text-xs font-semibold text-white">
                  {tile.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. My Vision & Closing Statement */}
      <section className="py-16 sm:py-20 bg-[#f8fafc] border-t border-slate-200/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center space-y-6">
          <div className="w-12 h-[2px] bg-[#FEDB00] mx-auto" />
          <p className="font-['Plus_Jakarta_Sans'] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0284c7]">
            MY VISION · RITESH SHARMA
          </p>
          <blockquote className="font-['Cinzel',serif] text-2xl sm:text-[32px] font-normal text-[#0b1f3a] leading-[1.4]">
            “Building a trusted healthcare marketing partner for doctors, hospitals and healthcare businesses—one that understands the work it markets, the people it communicates with, and the guidelines it follows.”
          </blockquote>
          <p className="font-['Plus_Jakarta_Sans'] font-light text-[15px] text-[#666666]">
            Health Craft Media — Healthcare Marketing, Delivered with Digital Precision.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigateHome && onNavigateHome('#contact')}
              className="inline-flex items-center gap-3 px-9 py-4 border-[1.5px] border-[#0b1f3a] bg-transparent hover:bg-[#0b1f3a] hover:text-white text-[#0b1f3a] font-['Plus_Jakarta_Sans'] text-[13px] font-medium uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer"
            >
              <span>REQUEST A CONSULTATION</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}
