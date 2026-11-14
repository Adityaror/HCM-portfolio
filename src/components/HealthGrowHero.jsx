import { ArrowRight, Play, Building2, TrendingUp, Star, Activity } from 'lucide-react'
import hospitalImg from '../assets/healthgrow_hospital_hero.jpg'

export default function HealthGrowHero() {
  return (
    <section id="home" className="relative pt-6 sm:pt-10 pb-16 lg:pb-24 overflow-hidden bg-white">
      {/* Container */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Copy & Proof (6 cols) */}
          <div className="lg:col-span-6 z-10 pt-2 lg:pt-4">
            
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 border border-amber-100 bg-amber-50/70 px-4 py-1.5 rounded-full mb-6 shadow-xs">
              <Activity className="w-4 h-4 text-[#F59E0B]" />
              <span className="text-[12.5px] font-semibold text-[#0B1B3D]">
                Grow Your Healthcare Brand
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-['Plus_Jakarta_Sans'] font-extrabold text-[42px] sm:text-[56px] lg:text-[62px] leading-[1.08] tracking-[-0.035em] text-[#0B1B3D] mb-6">
              Smart Marketing<br />
              for a <span className="text-[#FBBF24]">Healthier</span> Tomorrow
            </h1>

            {/* Paragraph */}
            <p className="text-[#475569] text-[16px] sm:text-[17px] leading-[1.65] max-w-[500px] mb-8 font-normal">
              We help hospitals, clinics and healthcare brands build trust, attract more patients and grow their presence.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-12">
              <a
                href="#services"
                className="bg-[#FBBF24] hover:bg-[#F59E0B] text-[#0B1B3D] font-bold text-[14.5px] px-7 py-3.5 rounded-full inline-flex items-center gap-2 shadow-sm hover:shadow-md transition-all group cursor-pointer"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <button
                type="button"
                className="inline-flex items-center gap-3 text-[#0B1B3D] font-bold text-[14.5px] py-2 px-3 rounded-full hover:opacity-80 transition group cursor-pointer"
              >
                <span className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center text-[#0B1B3D] group-hover:border-[#0B1B3D] bg-white shadow-xs">
                  <Play className="w-4 h-4 fill-[#0B1B3D] text-[#0B1B3D] ml-0.5" />
                </span>
                <span>Watch Intro</span>
              </button>
            </div>

            {/* Metrics Bar with subtle vertical dividers */}
            <div className="flex items-center divide-x divide-slate-200 mb-8 pt-1">
              {/* Stat 1 */}
              <div className="flex items-center gap-3 pr-5 sm:pr-7">
                <Building2 className="w-6 h-6 text-[#0B1B3D] shrink-0" />
                <div>
                  <div className="font-['Plus_Jakarta_Sans'] font-extrabold text-[20px] text-[#0B1B3D] leading-tight">
                    50+
                  </div>
                  <div className="text-[11.5px] text-slate-500 font-medium leading-tight mt-0.5">
                    Healthcare Clients
                  </div>
                </div>
              </div>

              {/* Stat 2 */}
              <div className="flex items-center gap-3 px-5 sm:pr-7 sm:pl-7">
                <TrendingUp className="w-6 h-6 text-[#0B1B3D] shrink-0" />
                <div>
                  <div className="font-['Plus_Jakarta_Sans'] font-extrabold text-[20px] text-[#0B1B3D] leading-tight">
                    200%
                  </div>
                  <div className="text-[11.5px] text-slate-500 font-medium leading-tight mt-0.5">
                    Avg. Growth
                  </div>
                </div>
              </div>

              {/* Stat 3 */}
              <div className="flex items-center gap-3 pl-5 sm:pl-7">
                <Star className="w-6 h-6 fill-[#0B1B3D] text-[#0B1B3D] shrink-0" />
                <div>
                  <div className="font-['Plus_Jakarta_Sans'] font-extrabold text-[20px] text-[#0B1B3D] leading-tight">
                    4.9/5
                  </div>
                  <div className="text-[11.5px] text-slate-500 font-medium leading-tight mt-0.5">
                    Client Satisfaction
                  </div>
                </div>
              </div>
            </div>

            {/* Pagination / Carousel Dots */}
            <div className="flex items-center gap-2">
              <span className="w-6 h-2 bg-[#FBBF24] rounded-full inline-block" />
              <span className="w-2 h-2 bg-slate-300 rounded-full inline-block" />
              <span className="w-2 h-2 bg-slate-300 rounded-full inline-block" />
            </div>
          </div>

          {/* Right Column: Hospital Visual with Curved Arc (6 cols) */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[580px] h-[390px] sm:h-[480px] lg:h-[510px]">
              
              {/* Deep Navy Top-Right Backdrop Accent */}
              <div 
                className="absolute -top-10 -right-6 w-[420px] h-[420px] rounded-[50px] bg-[#0A1D37] pointer-events-none hidden sm:block -z-10"
              />

              {/* Smooth Golden Yellow Curved Swoosh Arc */}
              <svg
                className="absolute -top-6 -left-6 sm:-top-8 sm:-left-8 w-[140px] h-[220px] sm:w-[170px] sm:h-[260px] pointer-events-none z-20 text-[#FBBF24]"
                viewBox="0 0 100 160"
                fill="none"
              >
                <path
                  d="M90 10 C 20 40, 10 100, 35 155"
                  stroke="#FBBF24"
                  strokeWidth="14"
                  strokeLinecap="round"
                />
              </svg>

              {/* Hospital Photo Container with Organic Curve & Shadow */}
              <div 
                className="w-full h-full rounded-[38px] sm:rounded-[50px] overflow-hidden relative shadow-2xl bg-slate-100 border-4 border-white"
              >
                <img
                  src={hospitalImg}
                  alt="Modern Multi-Specialty Hospital Building"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />

                {/* Visible Crisp + HOSPITAL Signage on building facade */}
                <div className="absolute top-[26%] left-[24%] sm:left-[28%] flex items-center gap-1.5 font-['Plus_Jakarta_Sans'] font-extrabold text-[#0B1B3D] text-lg sm:text-2xl tracking-tight bg-white/90 backdrop-blur-xs px-3.5 py-1.5 rounded-lg shadow-md border border-white/60">
                  <span className="text-2xl sm:text-3xl leading-none text-[#0284C7] font-black">+</span>
                  <span>HOSPITAL</span>
                </div>

                {/* Soft natural gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0B1B3D]/15 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating "More Patients" Frosted Glass Card */}
              <div className="absolute top-6 right-6 sm:top-8 sm:right-8 bg-[#0B1B3D]/80 backdrop-blur-md border border-white/20 px-4 py-3 sm:px-5 sm:py-4 rounded-2xl text-center shadow-2xl z-20 transition-transform hover:-translate-y-1">
                <div className="w-8 h-8 rounded-lg bg-[#FBBF24]/20 flex items-center justify-center mx-auto mb-1.5">
                  <TrendingUp className="w-5 h-5 text-[#FBBF24] stroke-[2.5]" />
                </div>
                <div className="text-white font-['Plus_Jakarta_Sans'] font-extrabold text-[13px] leading-tight">
                  More
                </div>
                <div className="text-slate-300 font-semibold text-[11px] leading-tight">
                  Patients
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
