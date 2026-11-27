import { useState } from 'react'
import { ArrowRight, X } from 'lucide-react'
import heroImg from '../assets/hospital_hero.jpg'
import introImg from '../assets/healthcare_team.jpg'
import doctorImg from '../assets/hospital-facade.jpg'
import hospitalImg from '../assets/healthgrow_hospital_hero.jpg'
import clinicImg from '../assets/hospital.jpg'
import techImg from '../assets/hero_hospital_exact.png'
import collabImg from '../assets/original_design.jpg'

const BLOG_POSTS = [
  {
    id: 'different-understanding',
    category: 'Doctors & Hospitals',
    readTime: '4 min read',
    title: 'Why Healthcare Marketing Needs a Different Understanding',
    excerpt:
      'Marketing a doctor or hospital is fundamentally different from marketing a retail business. Effective healthcare communication begins with understanding medical specialities, treatments and patient needs.',
    img: introImg,
    featured: true,
    paragraphs: [
      'Healthcare marketing requires more than a general understanding of digital platforms. It requires an understanding of medical specialities, healthcare services, pharmaceutical products, medical technologies and the audiences they serve.',
      'Every medical speciality has its own requirements. Understanding a surgeon’s work is different from understanding a gynaecologist’s practice. Hospital marketing requires an understanding of departments, treatments, doctors and patient requirements.',
      'At Health Craft Media, we do not believe in applying the same marketing formula to every business. We believe healthcare deserves a more informed, specialised and considered approach.',
    ],
  },
  {
    id: 'nmc-guidelines',
    category: 'NMC Guidelines',
    readTime: '5 min read',
    title: 'NMC Guidelines: Building a Doctor’s Digital Presence Responsibly',
    excerpt:
      'Doctors and hospitals operate under professional advertising guidelines. Learn how to create awareness, share medical knowledge and strengthen brand trust within applicable rules.',
    img: doctorImg,
    featured: false,
    paragraphs: [
      'Doctors and hospitals have professional guidelines and restrictions on advertising and promotion. They cannot market their services in the same way as businesses in other industries.',
      'A healthcare marketing agency must understand these guidelines before planning any marketing activity. The challenge is to build a doctor’s professional identity and strengthen a hospital’s brand while staying within applicable rules.',
      'There are still meaningful ways to create awareness, share medical knowledge, communicate expertise and build a strong digital presence—when planned and executed responsibly.',
    ],
  },
  {
    id: 'medtech-equipment',
    category: 'MedTech & HealthTech',
    readTime: '4 min read',
    title: 'Marketing Medical Equipment & Diagnostic Machines Beyond Generic Ads',
    excerpt:
      'Advanced diagnostic machines, imaging systems and surgical equipment cannot be marketed like consumer products—their technology and clinical value must be understood first.',
    img: techImg,
    featured: false,
    paragraphs: [
      'Before marketing a specialised medical machine or device, it is important to understand how the machine works, where it is used, its clinical applications and who makes the purchase decision.',
      'That audience may include doctors, surgeons, diagnostic centres, hospital management, procurement teams or healthcare institutions.',
      'Effective marketing begins with understanding what is being offered, who it is meant for and what information matters to the people making decisions.',
    ],
  },
  {
    id: 'pharma-otc',
    category: 'Pharma & OTC',
    readTime: '3 min read',
    title: 'Pharmaceutical & OTC Marketing: Consumer Education Within Regulations',
    excerpt:
      'Making product information accessible while respecting applicable advertising regulations and industry requirements across digital platforms.',
    img: clinicImg,
    featured: false,
    paragraphs: [
      'For pharmaceutical and OTC brands, product awareness, consumer education and clear communication are essential.',
      'Medical information, product claims and promotional content require careful handling, with due attention to applicable regulations and professional standards.',
      'The objective is to make product information clear and accessible to the intended audience while maintaining responsible communication.',
    ],
  },
  {
    id: 'meaningful-communication',
    category: 'Doctors & Hospitals',
    readTime: '4 min read',
    title: 'From Healthcare Expertise to Meaningful Digital Communication',
    excerpt:
      'Bridging the gap between clinical expertise and digital execution across websites, SEO, Google Business Profile, social media and YouTube.',
    img: hospitalImg,
    featured: false,
    paragraphs: [
      'Our role at Health Craft Media is to bridge the gap between healthcare expertise and effective market communication.',
      'We combine healthcare-focused thinking with digital marketing capabilities across website development, search engine optimisation (SEO), Google Business Profile optimisation, social media, YouTube and digital advertising.',
      'We focus on making complex information easier to understand, presenting services appropriately and creating a consistent digital presence across relevant platforms.',
    ],
  },
  {
    id: 'healthcare-only-focus',
    category: 'Doctors & Hospitals',
    readTime: '3 min read',
    title: 'Why Specialising Exclusively in Healthcare Matters for Growth',
    excerpt:
      'Working solely in healthcare deepens our understanding of treatments, surgeries, hospital operations and patient search behaviour.',
    img: collabImg,
    featured: false,
    paragraphs: [
      'We don’t want to be a digital marketing agency working across every industry. We want to build deeper expertise in healthcare and bring that understanding into our marketing work.',
      'Whether it is digital marketing for doctors, hospital SEO, building awareness for an OTC product or communicating features of a specialised medical machine, the first step is understanding what we are marketing.',
      'We specialise in healthcare because we believe healthcare marketing should be handled by people who understand healthcare.',
    ],
  },
]

const CATEGORIES = ['All', 'Doctors & Hospitals', 'NMC Guidelines', 'Pharma & OTC', 'MedTech & HealthTech']

export default function BlogPage({ onNavigateHome }) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeArticle, setActiveArticle] = useState(null)

  const listPosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory)

  return (
    <main className="bg-white text-[#1a1a1a]">
      {/* 1. Hero Banner (Cohesive 2-Line Luxury Editorial) */}
      <section className="relative w-full min-h-[420px] lg:min-h-[460px] bg-[#071426] flex flex-col justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImg})` }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(7, 20, 38, 0.96) 0%, rgba(11, 31, 58, 0.9) 50%, rgba(11, 31, 58, 0.5) 85%, rgba(7, 20, 38, 0.4) 100%)',
          }}
        />
        <div className="relative z-10 max-w-[1360px] mx-auto w-full px-4 sm:px-8 lg:px-12 py-16">
          <div className="max-w-[820px]">
            <p className="font-['Plus_Jakarta_Sans'] text-[13px] sm:text-[15px] font-medium uppercase tracking-[0.14em] text-[#38bdf8] mb-3.5">
              HEALTH CRAFT MEDIA JOURNAL · INSIGHTS
            </p>
            <h1 className="font-['Cinzel',serif] text-[30px] sm:text-[42px] lg:text-[48px] font-normal leading-[1.14] tracking-[-0.015em] text-white">
              <span className="block lg:whitespace-nowrap">HEALTHCARE MARKETING.</span>
              <span className="block lg:whitespace-nowrap">PERSPECTIVES &amp; PRECISION.</span>
            </h1>
            <div className="w-16 h-[1px] bg-white/30 my-5" />
            <p className="font-['Plus_Jakarta_Sans'] font-light text-[16px] sm:text-[18px] leading-[1.65] text-white/80 max-w-[560px]">
              Insights on medical speciality positioning, NMC advertising guidelines, hospital digital growth, pharmaceutical education and MedTech communication.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Featured Article + Category Filter */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 space-y-14">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full font-['Plus_Jakarta_Sans'] text-xs font-semibold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#0b1f3a] text-[#FEDB00]'
                      : 'bg-[#f8fafc] text-[#0b1f3a]/75 border border-slate-200 hover:border-[#0b1f3a]/40'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <span className="font-['Plus_Jakarta_Sans'] text-xs text-slate-500">
              Showing {listPosts.length} articles
            </span>
          </div>

          {/* Articles Grid (Uniform 3-Column Sequence) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {listPosts.map((post) => (
              <article
                key={post.id}
                onClick={() => setActiveArticle(post)}
                className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-2xs hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="h-[200px] overflow-hidden">
                    <img
                      src={post.img}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-['Plus_Jakarta_Sans']">
                      <span className="font-semibold uppercase tracking-wider text-[#0284c7]">
                        {post.category}
                      </span>
                      <span className="text-slate-400">{post.readTime}</span>
                    </div>
                    <h3 className="font-['Cinzel',serif] text-[19px] font-medium text-[#0b1f3a] leading-snug group-hover:text-[#0284c7] transition-colors">
                      {post.title}
                    </h3>
                    <p className="font-['Plus_Jakarta_Sans'] font-light text-[14px] leading-[1.7] text-[#666666]">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-2">
                  <span className="inline-flex items-center gap-1.5 font-['Plus_Jakarta_Sans'] text-xs font-semibold text-[#0b1f3a]">
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#F59E0B] transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-[#071426]/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[220px] sm:h-[260px]">
              <img
                src={activeArticle.img}
                alt={activeArticle.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0b1f3a]/85 text-white flex items-center justify-center cursor-pointer"
                aria-label="Close article"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-7 sm:p-9 space-y-5">
              <div className="flex items-center gap-3 text-xs font-['Plus_Jakarta_Sans']">
                <span className="font-semibold uppercase tracking-wider text-[#0284c7]">
                  {activeArticle.category}
                </span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-500">{activeArticle.readTime}</span>
              </div>
              <h2 className="font-['Cinzel',serif] text-2xl sm:text-3xl font-normal text-[#0b1f3a] leading-snug">
                {activeArticle.title}
              </h2>
              <div className="w-12 h-[2px] bg-[#FEDB00]" />
              <div className="space-y-4 font-['Plus_Jakarta_Sans'] font-light text-[15.5px] leading-[1.85] text-[#444444]">
                {activeArticle.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setActiveArticle(null)
                    if (onNavigateHome) onNavigateHome('#contact')
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#0b1f3a] text-[#FEDB00] font-['Plus_Jakarta_Sans'] text-xs font-semibold uppercase tracking-wider rounded-full cursor-pointer"
                >
                  <span>Request a Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="font-['Plus_Jakarta_Sans'] text-xs font-semibold text-slate-500 hover:text-[#0b1f3a] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
