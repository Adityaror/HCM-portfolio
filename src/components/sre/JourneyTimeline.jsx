import img2018 from '../../assets/hcm_modern_clinic.jpg'
import img2021 from '../../assets/hcm_hospital_exterior.jpg'
import img2024 from '../../assets/hcm_telehealth_bpo.jpg'
import img2026 from '../../assets/hcm_healthcare_tech.jpg'

export default function JourneyTimeline() {
  const milestones = [
    {
      year: '2018',
      title: 'Inception of Doctor Video Branding',
      desc: 'Health Craft Media was founded with a singular focus: transforming doctors from local clinic practitioners into trusted digital authorities through patient education videos and high-intent local search optimization.',
      img: img2018,
      reverse: false,
    },
    {
      year: '2021',
      title: 'Hospital Google 3-Pack Supremacy',
      desc: 'Scaled to multi-specialty hospitals, building localized keyword clusters and Google Business Profile systems that secured permanent #1 ranking for critical procedures across major metropolitan zones.',
      img: img2021,
      reverse: true,
    },
    {
      year: '2024',
      title: '90-Second WhatsApp BPO Calling Layer',
      desc: 'Pioneered our proprietary automated CRM and healthcare tele-calling desk, ensuring incoming patient inquiries are engaged within 90 seconds, boosting OPD consultation conversion rates by over 320%.',
      img: img2024,
      reverse: false,
    },
    {
      year: '2026',
      title: 'AI Search & Predictive OPD Booking Systems',
      desc: 'Integrating AI-driven patient intent matching, multi-location hospital CRM funnels, and verified revenue attribution to power 200+ confirmed surgical consultations per month per medical partner.',
      img: img2026,
      reverse: true,
    },
  ]

  return (
    <section className="journey-section">
      <div className="about-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="text-[11px] uppercase tracking-[0.2em] font-extrabold text-[#fedb00] mb-2 flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#fedb00]" />
            02 / EVOLUTION & TRACK RECORD
          </div>
          <h2>Our Growth Journey</h2>
          <div className="underline" />
        </div>

        {/* Timeline Spine & Cards */}
        <div className="journey-wrapper">
          {milestones.map((item) => (
            <div
              key={item.year}
              className={`journey-card ${item.reverse ? 'reverse' : ''}`}
            >
              <div className="journey-image">
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  width="600"
                  height="450"
                />
              </div>

              <div className="journey-content">
                <div className="journey-year">{item.year}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
