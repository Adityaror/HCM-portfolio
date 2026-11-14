import clinicImg from '../../assets/hcm_modern_clinic.jpg'
import hospitalImg from '../../assets/hcm_hospital_exterior.jpg'
import doctorImg from '../../assets/hcm_doctor_leader.jpg'
import diagImg from '../../assets/hcm_healthcare_tech.jpg'

export default function WhatWeDo() {
  const categories = [
    {
      label: 'Multi-Specialty Hospitals',
      sublabel: 'Tertiary Care & Inpatient Bed Occupancy',
      img: hospitalImg,
    },
    {
      label: 'Surgical Specialty Clinics',
      sublabel: 'High-Ticket Surgeries & Consultations',
      img: clinicImg,
    },
    {
      label: 'Individual Super-Doctors',
      sublabel: 'Authority Video Branding & Reputation',
      img: doctorImg,
    },
    {
      label: 'Diagnostics & IVF Centres',
      sublabel: 'Local High-Intent Test Bookings',
      img: diagImg,
    },
  ]

  return (
    <section className="whatwedo-section" id="what-we-do">
      <div className="about-container">
        <div className="whatwedo-panel">
          
          <div className="section-header">
            <div className="text-[11px] uppercase tracking-[0.2em] font-extrabold text-[#fedb00] mb-2 flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#fedb00]" />
              03 / PRACTICE VERTICALS
            </div>
            <h2>What We Do</h2>
            <div className="underline" />
          </div>

          <p className="whatwedo-intro-text">
            At Health Craft Media, we engineer, deploy, and scale connected patient acquisition and search growth systems across:
          </p>

          {/* 4 Cards Grid */}
          <div className="whatwedo-icons">
            {categories.map((cat) => (
              <div key={cat.label} className="icon-item group">
                <div
                  className="icon-bg"
                  style={{ backgroundImage: `url(${cat.img})` }}
                />
                <div className="icon-card-overlay">
                  <div className="icon-label">{cat.label}</div>
                  <div className="icon-sublabel">{cat.sublabel}</div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-[#64748b] text-[15.5px] leading-[1.8] max-w-[800px] mx-auto">
            Every healthcare asset connects targeted Meta/Google Ads, medical SEO, 90-second WhatsApp CRM response, and high-conversion landing pages to lock verified patient consultations.
          </p>

        </div>
      </div>
    </section>
  )
}
