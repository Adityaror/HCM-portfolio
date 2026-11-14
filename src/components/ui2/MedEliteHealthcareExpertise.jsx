export default function MedEliteHealthcareExpertise() {
  const pillars = [
    {
      num: "01",
      title: "Medical council ethics & compliance",
      subtitle: "Zero gimmicks. 100% NABH & clinical integrity.",
      desc: "Healthcare advertising cannot be treated like e-commerce. We adhere strictly to national medical council advertising regulations, patient privacy laws, and evidence-based clinical claims that protect your hospital's reputation."
    },
    {
      num: "02",
      title: "Patient vulnerability & compassion",
      subtitle: "Families are making high-stakes, stressful decisions.",
      desc: "When a family member faces a heart procedure or joint replacement, the digital experience must offer reassurance, clinical dignity, and clarity. We replace cold jargon with respectful, empowering communication."
    },
    {
      num: "03",
      title: "Clinical speed saves inquiries",
      subtitle: "A 90-second response window separates success from loss.",
      desc: "Patients seeking treatment contact multiple centers. Our dedicated 90-second WhatsApp CRM layer ensures that clinical counselors connect immediately, answer hospital questions, and lock confirmed OPD consultations."
    }
  ]

  return (
    <section id="expertise" className="py-24 bg-[#fbfcfd] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#072a46] flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#fbe70a]" />
            BUILT EXCLUSIVELY FOR HEALTHCARE
          </span>
          <h2 className="font-['Newsreader',Georgia,serif] text-4xl sm:text-5xl font-medium text-[#072a46] leading-[1.1]">
            Healthcare isn’t<br />
            <span className="italic font-normal underline decoration-[#fbe70a] decoration-4 underline-offset-8">just another commercial vertical.</span>
          </h2>
          <p className="text-[17px] text-[#475569] leading-relaxed max-w-2xl">
            Patient anxiety and clinical ethics dictate every system we engineer. Generic creative agencies fail because healthcare demands clinical credibility above all else.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((item) => (
            <div 
              key={item.num}
              className="bg-white p-8 sm:p-10 rounded-3xl border-2 border-[#072a46]/8 flex flex-col justify-between hover:shadow-xl hover:border-[#fbe70a] transition-all duration-200"
            >
              <div>
                <span className="font-['Newsreader',Georgia,serif] text-4xl font-bold text-[#072a46] italic block mb-6">
                  {item.num}
                </span>
                <h3 className="font-['Newsreader',Georgia,serif] text-2xl font-bold text-[#072a46] mb-2">
                  {item.title}
                </h3>
                <p className="text-[14px] font-bold text-[#072a46] mb-4">
                  {item.subtitle}
                </p>
                <p className="text-[15px] text-[#475569] leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-100 text-[12px] font-bold text-[#072a46] uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#fbe70a]" />
                Healthcare Principle {item.num}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
