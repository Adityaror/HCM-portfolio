import { ArrowRight, Search, Megaphone, FileText, BarChart2 } from 'lucide-react'

export default function HealthGrowServices() {
  const services = [
    {
      icon: Search,
      title: 'SEO for Hospitals',
      desc: 'Rank higher. Get noticed.',
    },
    {
      icon: Megaphone,
      title: 'Digital Advertising',
      desc: 'Reach the right audience.',
    },
    {
      icon: FileText,
      title: 'Content Marketing',
      desc: 'Educate. Engage. Build Trust.',
    },
    {
      icon: BarChart2,
      title: 'Social Media Growth',
      desc: 'Grow your community.',
    },
  ]

  return (
    <section id="services" className="pt-4 pb-20 sm:pb-28 bg-white">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-2">
          <div>
            {/* Pill Tag */}
            <div className="flex items-center gap-2 mb-2">
              <span className="w-5 h-[2px] bg-[#F59E0B] rounded-full" />
              <span className="text-[12px] font-bold text-[#F59E0B]">
                Our Services
              </span>
            </div>

            {/* Title - Single Line */}
            <h2 className="font-['Plus_Jakarta_Sans'] font-extrabold text-[19px] sm:text-[28px] md:text-[32px] lg:text-[36px] text-[#0B1B3D] leading-[1.2] tracking-tight sm:whitespace-nowrap">
              Complete Healthcare Marketing Solutions
            </h2>
          </div>

          {/* Right Action */}
          <a
            href="#services"
            className="text-[#0B1B3D] font-bold text-[14px] inline-flex items-center gap-1.5 hover:text-[#F59E0B] transition-colors group"
          >
            <span>View All Services</span>
            <ArrowRight className="w-4 h-4 text-[#F59E0B] transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {services.map((item, idx) => {
            const IconComponent = item.icon
            return (
              <div
                key={idx}
                className="bg-white border border-slate-100 rounded-2xl p-7 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_30px_rgba(11,27,61,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between min-h-[200px] group cursor-pointer"
              >
                <div>
                  {/* Icon Circle */}
                  <div className="w-12 h-12 rounded-2xl bg-[#E0F2FE] flex items-center justify-center text-[#0284C7] group-hover:bg-[#FBBF24]/20 group-hover:text-[#0B1B3D] transition-colors">
                    <IconComponent className="w-5 h-5 stroke-[2.2]" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-[16px] text-[#0B1B3D] mt-6 mb-1.5 group-hover:text-[#0284C7] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 text-[13px] font-normal">
                    {item.desc}
                  </p>
                </div>

                {/* Arrow at bottom right */}
                <div className="flex justify-end pt-4">
                  <div className="w-7 h-7 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-[#0B1B3D] group-hover:bg-[#FBBF24] transition-all">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

