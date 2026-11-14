export default function Expertise() {
  const industries = [
    {
      id: '01',
      title: 'Clinics',
      desc: 'Multi-specialty & speciality',
    },
    {
      id: '02',
      title: 'Hospitals',
      desc: 'Brand & service discovery',
    },
    {
      id: '03',
      title: 'Doctors',
      desc: 'Personal brand & authority',
    },
    {
      id: '04',
      title: 'Diagnostics',
      desc: 'Local demand & leads',
    },
  ]

  return (
    <section id="expertise" className="py-24 sm:py-36 bg-white relative">
      <div className="max-w-[1180px] w-[calc(100%-52px)] mx-auto grid grid-cols-1 md:grid-cols-[170px_1fr] gap-12 lg:gap-20">
        {/* Left Side Label */}
        <div className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-[#a0acb9] pt-2">
          01 / SPECIALISATION
        </div>

        {/* Right Main Content */}
        <div className="max-w-[900px]">
          <div className="text-[10px] uppercase font-extrabold tracking-[0.18em] text-[#087cf2] mb-3">
            Built for healthcare
          </div>

          <h2 className="font-['Manrope'] font-extrabold text-[38px] sm:text-[52px] lg:text-[64px] leading-[0.98] tracking-[-0.055em] text-[#071421] mb-7">
            Not another generic<br />
            marketing agency.
          </h2>

          <p className="text-[19px] sm:text-[22px] leading-[1.5] text-[#324255] max-w-[820px] mb-6 font-normal">
            Branding Bells is positioning itself around a sharper question:{' '}
            <i className="font-serif italic text-[#087cf2]">
              how can healthcare businesses win the moments when patients are actively searching?
            </i>
          </p>

          <p className="text-[#738195] text-[15px] sm:text-[16px] leading-[1.8] max-w-[850px] mb-12">
            Our strategy connects{' '}
            <strong className="text-[#071421] font-semibold">
              healthcare SEO, Google Business Profile optimisation, local search, service-page content, reputation, paid acquisition, social content and conversion-focused websites
            </strong>{' '}
            into one connected growth system.
          </p>

          {/* 4 Industries Split Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-[#dfe7ef]">
            {industries.map((item, idx) => (
              <div
                key={item.id}
                className={`py-7 pr-4 ${
                  idx !== 0 ? 'lg:pl-6' : ''
                } ${
                  idx % 2 === 1 ? 'border-b lg:border-b-0' : 'border-r border-[#dfe7ef] border-b lg:border-b-0'
                } ${
                  idx < 3 ? 'lg:border-r lg:border-[#dfe7ef]' : ''
                }`}
              >
                <span className="block text-[10px] font-extrabold text-[#087cf2] tracking-wider mb-8">
                  {item.id}
                </span>
                <b className="block font-['Manrope'] font-bold text-[17px] text-[#071421] mb-1.5">
                  {item.title}
                </b>
                <small className="block text-[11px] text-[#8a98a7]">
                  {item.desc}
                </small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

