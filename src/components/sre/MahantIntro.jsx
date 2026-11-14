import doctorImg from '../../assets/hcm_agency_doctor_collab.jpg'

export default function MahantIntro() {
  return (
    <section className="mahant-intro-section" aria-label="Healthcare Agency Specialisation">
      <div className="mahant-intro-wrapper">

        {/* Left: Doctor Visual with Clinical Overlay Card */}
        <div className="mahant-intro-image">
          <img
            src={doctorImg}
            alt="Physician reviewing clinical diagnostic treatment results"
            loading="lazy"
            width="500"
            height="600"
          />

          <div className="mahant-card-overlay">
            <div className="w-14 h-14 mb-4" aria-hidden="true">
              {/* Clinical Cross with Yellow & Blue ECG Pulse */}
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <rect x="38" y="10" width="24" height="80" rx="4" fill="none" stroke="#00b9e4" strokeWidth="2.5" />
                <rect x="10" y="38" width="80" height="24" rx="4" fill="none" stroke="#00b9e4" strokeWidth="2.5" />
                <path d="M15 50 L35 50 L42 26 L50 74 L58 38 L65 50 L85 50" fill="none" stroke="#fedb00" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            <div>
              <h3>Health Craft Media</h3>
              <p>Delhi NCR · Mumbai · Global</p>
            </div>
          </div>
        </div>

        {/* Right: Specialisation Narrative */}
        <div className="mahant-intro-text">
          <div className="text-[11px] uppercase tracking-[0.2em] font-extrabold text-[#fedb00] mb-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#fedb00]" />
            01 / SPECIALISATION · HOSPITAL PATIENT ACQUISITION
          </div>
          <h2>Leads Don't Convert Without Speed.</h2>

          <p>
            Health Craft Media is India's leading <strong>Hospital & Doctor Patient Acquisition Marketing Agency</strong>. While regular agencies deliver unverified clicks and raw inquiries, we deploy an integrated end-to-end growth funnel: <strong>Doctor Video Content + Google Maps 3-Pack SEO + Targeted Paid Ads + Automated WhatsApp CRM & Tele-calling BPO Layer</strong>.
          </p>

          <p>
            Our dedicated healthcare tele-calling team and automated WhatsApp bots contact incoming patient leads within <strong>90 seconds</strong> to qualify treatment urgency, explain doctor credentials, and lock confirmed OPD consultations directly on your hospital calendar.
          </p>

          <p>
            We operate with strict compliance to medical advertising ethics and patient confidentiality, scaling patient inflow across super-specialties including <strong>Cardiology, Orthopaedics & Joint Replacements, Oncology, IVF & Fertility, Neuro Surgery, and Cosmetic Care</strong>.
          </p>

          <p>
            Partnering with multi-specialty hospital chains, high-volume surgical centres, and leading doctors nationwide to deliver predictable, verified patient volume month after month.
          </p>
        </div>

      </div>
    </section>
  )
}
