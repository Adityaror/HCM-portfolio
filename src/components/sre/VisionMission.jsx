export default function VisionMission() {
  return (
    <section className="vision-section">
      <div className="about-container">
        <div className="vision-dark">
          <div className="vision-grid">
            
            {/* Our Vision */}
            <div className="vision-card">
              <svg viewBox="0 0 100 100" className="vision-icon">
                <path d="M10 50 C25 25 75 25 90 50 C75 75 25 75 10 50 Z" />
                <circle cx="50" cy="50" r="12" strokeWidth="6" />
              </svg>
              <div>
                <h3 className="flex items-center gap-2">
                  <span className="text-[#fedb00]">Our Vision</span>
                </h3>
                <p>
                  To be universally recognized as the foremost hospital growth & patient acquisition agency, setting the gold standard for high-speed conversion, clinical authority, and predictable OPD revenue for healthcare providers nationwide.
                </p>
              </div>
            </div>

            {/* Our Mission */}
            <div className="vision-card">
              <svg viewBox="0 0 100 100" className="vision-icon">
                <circle cx="50" cy="50" r="32" strokeWidth="6" />
                <circle cx="50" cy="50" r="16" strokeWidth="6" />
                <circle cx="50" cy="50" r="4" strokeWidth="6" />
                <line x1="50" y1="50" x2="80" y2="20" strokeWidth="6" />
                <polyline points="68,20 80,20 80,32" strokeWidth="6" />
              </svg>
              <div>
                <h3 className="flex items-center gap-2">
                  <span className="text-[#fedb00]">Our Mission</span>
                </h3>
                <p>
                  To eliminate patient drop-off through speed, combining high-converting doctor content with an automated 90-second WhatsApp & tele-calling CRM layer to deliver 200+ verified consultations per month to our partner hospitals.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
