export default function SeoPanel() {
  const points = [
    {
      num: '01',
      title: 'Keyword architecture',
      desc: 'Primary, secondary and intent-led terms mapped to pages.',
    },
    {
      num: '02',
      title: 'Service + location pages',
      desc: 'Clear topical clusters for Hyderabad healthcare searches.',
    },
    {
      num: '03',
      title: 'Technical foundations',
      desc: 'Speed, crawlability, canonicals, schema and mobile UX.',
    },
    {
      num: '04',
      title: 'Content authority',
      desc: 'Useful, original content around specialties and patient questions.',
    },
  ]

  return (
    <section className="py-24 sm:py-36 bg-white relative">
      <div className="max-w-[1180px] w-[calc(100%-52px)] mx-auto grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-14 lg:gap-24 items-center">
        {/* Left Visual: 3D Tilted Floating Gradient Card */}
        <div className="flex justify-center items-center py-6">
          <div 
            className="w-full max-w-[340px] sm:max-w-[360px] h-[430px] rounded-[28px] p-7 text-white relative overflow-hidden shadow-[0_35px_80px_rgba(5,63,120,0.25)] transition-all duration-500 hover:rotate-0 hover:-translate-y-2 cursor-pointer"
            style={{
              background: 'linear-gradient(145deg, #0b84f6, #043b79)',
              transform: 'rotate(-4deg)'
            }}
          >
            {/* Background geometric ring inside card */}
            <div className="absolute -right-48 -top-40 w-[430px] h-[430px] rounded-full border border-white/20 pointer-events-none" />

            <span className="text-[9px] uppercase tracking-[0.2em] opacity-75 font-bold">
              SEARCH / HYDERABAD
            </span>

            <div className="mt-28">
              <strong className="block font-['Manrope'] font-bold text-[44px] sm:text-[48px] leading-tight tracking-[-0.05em]">
                clinic<br />
                <em className="font-['Playfair_Display'] italic font-normal text-[#c3e6ff]">near me</em>
              </strong>
            </div>

            {/* Simulated Searchline */}
            <div className="absolute left-7 right-7 bottom-20 h-[1px] bg-white/25 flex justify-between items-center">
              <i className="w-2 h-2 rounded-full bg-white not-italic shadow-[0_0_8px_#fff]" />
              <div className="absolute left-[20%] right-[20%] h-[1.5px] bg-[#7bd0ff]" />
              <i className="w-2 h-2 rounded-full bg-white not-italic shadow-[0_0_8px_#fff]" />
            </div>

            <small className="absolute bottom-9 left-7 right-7 text-[#c3e6ff] text-[10px] tracking-wide">
              Patient intent → relevant page → action
            </small>
          </div>
        </div>

        {/* Right Content */}
        <div>
          <div className="text-[10px] uppercase font-extrabold tracking-[0.18em] text-[#087cf2] mb-3">
            03 / ON-PAGE SEO
          </div>

          <h2 className="font-['Manrope'] font-extrabold text-[36px] sm:text-[48px] lg:text-[60px] leading-[0.98] tracking-[-0.055em] text-[#071421] mb-6">
            We build pages<br />
            Google can <em className="font-['Playfair_Display'] font-semibold italic text-[#087cf2]">understand.</em>
          </h2>

          <p className="text-[#718093] text-[15px] sm:text-[16px] leading-[1.8] max-w-[650px] mb-8">
            Ranking is not one meta title. Our website architecture is built so each important service, specialty and location has a clear search purpose.
          </p>

          {/* 4 SEO Architectural Pillars */}
          <div className="border-t border-[#dfe7ef]">
            {points.map((pt) => (
              <div
                key={pt.num}
                className="grid grid-cols-[45px_1fr] gap-3 py-4 border-b border-[#dfe7ef]"
              >
                <b className="text-[10px] text-[#087cf2] font-extrabold pt-0.5">
                  {pt.num}
                </b>
                <div>
                  <strong className="block font-['Manrope'] font-bold text-[14px] text-[#071421]">
                    {pt.title}
                  </strong>
                  <small className="block text-[#8794a3] text-[12px] mt-0.5">
                    {pt.desc}
                  </small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

