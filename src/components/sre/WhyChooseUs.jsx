export default function WhyChooseUs() {
  const points = [
    {
      title: '90-Second WhatsApp Tele-Calling BPO',
      desc: 'Incoming leads are contacted within 90 seconds by trained healthcare tele-callers to lock OPD consultations before patients contact competitors.',
      svg: (
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor">
          <path d="M50 15 C30 15 15 30 15 50 C15 58 18 65 23 71 L18 85 L32 80 C37 83 43 85 50 85 C70 85 85 70 85 50 C85 30 70 15 50 15 Z" strokeWidth="3" />
          <path d="M38 42 C36 44 38 48 42 54 C46 60 50 62 52 60 L56 56 C57 55 59 55 61 56 L69 60 C71 61 71 63 70 65 C68 70 62 72 58 71 C48 68 32 52 29 42 C28 38 30 32 35 30 C37 29 39 29 40 31 L44 39 C45 41 45 43 44 44 Z" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      title: 'Doctor Authority Video Production',
      desc: 'High-production-value patient education videos that turn physicians into recognized medical authorities, generating organic trust and referrals.',
      svg: (
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor">
          <rect x="18" y="22" width="64" height="48" rx="8" strokeWidth="3" />
          <polygon points="42,36 62,46 42,56" fill="currentColor" stroke="none" />
          <line x1="30" y1="80" x2="70" y2="80" strokeWidth="3" strokeLinecap="round" />
          <line x1="50" y1="70" x2="50" y2="80" strokeWidth="3" />
        </svg>
      ),
    },
    {
      title: 'Google Maps 3-Pack SEO Dominance',
      desc: 'Dominating local hospital and specialist searches with optimized service categories, review velocity funnels, and geotagged schema architecture.',
      svg: (
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor">
          <path d="M50 15 C35 15 22 27 22 42 C22 62 50 85 50 85 C50 85 78 62 78 42 C78 27 65 15 50 15 Z" strokeWidth="3" />
          <circle cx="50" cy="40" r="10" strokeWidth="3" />
        </svg>
      ),
    },
    {
      title: 'Verified 200+ Monthly Consultations',
      desc: 'Predictable patient acquisition backed by transparent CRM reporting, cost-per-consultation tracking, and direct hospital revenue attribution.',
      svg: (
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor">
          <rect x="20" y="20" width="60" height="60" rx="8" strokeWidth="3" />
          <path d="M30 65 L44 50 L56 60 L70 38" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="70" cy="38" r="4" fill="currentColor" />
        </svg>
      ),
    },
    {
      title: '100% Medical Ethics & Compliance',
      desc: 'Strict adherence to national healthcare advertising norms, doctor credibility protocols, and patient confidentiality guidelines.',
      svg: (
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor">
          <path d="M50 15 L80 28 V50 C80 70 50 88 50 88 C50 88 20 70 20 50 V28 Z" strokeWidth="3" />
          <path d="M38 50 L46 58 L64 40" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
  ]

  return (
    <section className="whychoose-section" id="why-us">
      <div className="about-container">
        <div className="section-header">
          <div className="text-[11px] uppercase tracking-[0.2em] font-extrabold text-[#fedb00] mb-2 flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#fedb00]" />
            04 / WHY HEALTHCARE BRANDS CHOOSE US
          </div>
          <h2>Why Choose Us</h2>
          <div className="underline" />
        </div>

        <div className="whychoose-grid">
          {points.map((pt, idx) => (
            <div key={idx} className="why-card group">
              <div className="why-card-icon">{pt.svg}</div>
              <h3>{pt.title}</h3>
              <p>{pt.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
