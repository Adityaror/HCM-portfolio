export default function Clients() {
  const clients = [
    'WashCaro',
    'Keha Skin & Hair Clinic',
    'Falguni Clinics — Khajaguda',
    'Apollo Hospitals — Vizag',
    'Trishul Silvers — Bhimavaram',
    'The Friger Co.',
    'The Bhadrachalam Cafe',
    'Chai Duniya',
    'Zamindars Cafe',
  ]

  return (
    <section id="clients" className="py-24 sm:py-32 bg-white">
      <div className="max-w-[1180px] w-[calc(100%-52px)] mx-auto">
        <div className="text-[10px] uppercase font-extrabold tracking-[0.18em] text-[#087cf2] mb-3">
          CLIENTS WE'VE BUILT WITH
        </div>

        <h2 className="font-['Manrope'] font-extrabold text-[38px] sm:text-[50px] lg:text-[64px] leading-[0.98] tracking-[-0.055em] text-[#071421] mb-12">
          Brands we've helped<br />
          <em className="font-['Playfair_Display'] font-semibold italic text-[#087cf2]">move forward.</em>
        </h2>

        {/* 3-Column Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {clients.map((client, idx) => (
            <div
              key={idx}
              className="p-7 border border-slate-200/90 rounded-[20px] min-h-[105px] flex items-end bg-white hover:border-[#087cf2]/40 hover:shadow-sm transition-all"
            >
              <strong className="font-['Manrope'] font-extrabold text-[17px] text-[#071421] tracking-tight">
                {client}
              </strong>
            </div>
          ))}
        </div>

        <p className="max-w-[650px] text-[#718093] text-[13px] sm:text-[14px] leading-[1.7] mt-8">
          From automotive and healthcare to hospitality, retail and lifestyle — we build digital systems around the business, not one-size-fits-all campaigns.
        </p>
      </div>
    </section>
  )
}

