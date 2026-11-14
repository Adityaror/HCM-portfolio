export default function Process() {
  const steps = [
    {
      num: '01',
      title: 'Audit',
      desc: 'Technical, content, local search and competitor landscape.',
    },
    {
      num: '02',
      title: 'Architect',
      desc: 'Build the keyword, page and content structure around patient intent.',
    },
    {
      num: '03',
      title: 'Execute',
      desc: 'Design, develop, publish, optimise and launch campaigns.',
    },
    {
      num: '04',
      title: 'Compound',
      desc: 'Measure, learn and strengthen the pages and channels that matter.',
    },
  ]

  return (
    <section id="process" className="py-24 sm:py-36 bg-[#f7f9fc]">
      <div className="max-w-[1180px] w-[calc(100%-52px)] mx-auto">
        {/* Section Head */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <div className="text-[10px] uppercase font-extrabold tracking-[0.18em] text-[#087cf2] mb-3">
              05 / METHOD
            </div>
            <h2 className="font-['Manrope'] font-extrabold text-[38px] sm:text-[50px] lg:text-[62px] leading-[0.98] tracking-[-0.055em] text-[#071421]">
              A quieter, sharper<br />
              <em className="font-['Playfair_Display'] font-semibold italic text-[#087cf2]">way to grow.</em>
            </h2>
          </div>
          <p className="max-w-[340px] text-[#778597] text-[14px] leading-[1.7]">
            No vanity dashboards. No random posting. Every action should have a reason.
          </p>
        </div>

        {/* 4 Steps Horizontal Bordered Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-[#dfe7ef]">
          {steps.map((st, idx) => (
            <div
              key={st.num}
              className={`py-8 pr-6 sm:pr-8 border-b sm:border-b-0 border-[#dfe7ef] ${
                idx < 3 ? 'lg:border-r lg:border-[#dfe7ef]' : ''
              } ${
                idx === 1 ? 'sm:border-r-0 lg:border-r' : ''
              }`}
            >
              <span className="text-[10px] font-extrabold text-[#087cf2] tracking-wider">
                {st.num}
              </span>
              <h3 className="font-['Manrope'] font-bold text-[22px] text-[#071421] mt-12 sm:mt-16 mb-2.5">
                {st.title}
              </h3>
              <p className="text-[12.5px] leading-[1.7] text-[#7a8796] max-w-[210px]">
                {st.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

