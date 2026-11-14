import { useState } from 'react'
import { ArrowUpRight, Eye, Sparkles, X } from 'lucide-react'

export default function FluxWork() {
  const [selectedProject, setSelectedProject] = useState(null)

  const projects = [
    {
      id: 'doc-booking',
      title: 'Online Doctor Appointment Booking Website',
      category: 'UI/UX & Web Development',
      badge: 'Healthcare App',
      metric: '3.4x OPD Booking Rate',
      summary:
        'A comprehensive tele-health and outpatient appointment platform engineered for multi-specialty clinics. Clean calendar pickers, instant WhatsApp confirmation, and zero drop-off checkout.',
      tags: ['Telehealth UX', 'WhatsApp Sync', 'Doctor Schedules', 'HIPAA Ready'],
      color: 'from-blue-600/30 to-emerald-600/10',
      image:
        'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'skinaura',
      title: 'SkinAura Aesthetics Clinical Brand',
      category: 'Branding & Landing Page',
      badge: 'Dermatology & Aesthetics',
      metric: '180+ Consults in 30 Days',
      summary:
        'A bespoke luxury medical aesthetics brand identity and high-converting landing page. Focuses on clinical efficacy, before/after transparency, and consultation bookings.',
      tags: ['Luxury Aesthetics', 'Product Catalog', 'Consultation Funnel'],
      color: 'from-emerald-500/20 to-teal-900/30',
      image:
        'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'quinn_clinic',
      title: 'CarePlus Robotic Surgery Pipeline',
      category: 'Complete Web Experience',
      badge: 'Specialty Clinic',
      metric: 'Top 3 Google Local Rank',
      summary:
        'Full digital architecture for an elite dermatology practice. Integrated automated patient intake, physician credential profiles, and localized treatment landing pages.',
      tags: ['Clinic Branding', 'Local SEO', 'Doctor Profiles'],
      color: 'from-amber-500/20 to-lime-900/30',
      image:
        'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'bloom',
      title: 'Bloom IVF & Fertility Centre',
      category: 'Brand Identity & Web System',
      badge: 'Hospital Group',
      metric: '42% Lower Patient Acquisition Cost',
      summary:
        'An enterprise-grade health ecosystem unifying diagnostic lab reports, specialist booking, and patient records into a cohesive and trustworthy digital brand.',
      tags: ['Hospital Group', 'Design System', 'Patient Portal'],
      color: 'from-cyan-500/20 to-blue-900/30',
      image:
        'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'careplus',
      title: 'CarePlus Ortho & Robotic Joint Replacement',
      category: 'Fintech & Healthcare Web',
      badge: 'Medical SaaS',
      metric: '99.9% Uptime & Conversion',
      summary:
        'A high-trust web platform for patient medical billing and surgical financing solutions. Communicates rock-solid security, clear pricing tiers, and rapid approvals.',
      tags: ['Financing Flow', 'Security UX', 'Corporate Web'],
      color: 'from-purple-500/20 to-indigo-900/30',
      image:
        'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'lifespring',
      title: 'LifeSpring Dental & Maxillofacial',
      category: 'Identity & E-Commerce',
      badge: 'Direct to Consumer',
      metric: '2.8x Mobile Retention',
      summary:
        'High-end visual branding, custom typography packaging, and e-commerce storefront for doctor-formulated nutritional supplements and therapeutic wellness gear.',
      tags: ['Package Design', 'E-Commerce', 'Brand System'],
      color: 'from-lime-500/20 to-emerald-900/30',
      image:
        'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1200&q=80',
    },
  ]

  return (
    <section id="work" className="py-24 sm:py-32 bg-[#141414] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Head */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#87E64B] tracking-wider uppercase mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#87E64B]" />
            Selected Work
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#FFF5ED] tracking-tight leading-[1.15] mb-5">
            Explore Our Branding<br />&amp; Website Projects
          </h2>

          <p className="text-base sm:text-lg text-[#FFF5ED]/60 leading-relaxed">
            See how we help health and wellness professionals present their services through a clear brand identity and an easy-to-use website.
          </p>
        </div>

        {/* Staggered 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
          {projects.map((project, idx) => (
            <article
              key={project.id}
              className={`group flex flex-col justify-between rounded-3xl bg-[#1a1a1a] border border-white/10 hover:border-[#87E64B]/50 transition-all duration-500 overflow-hidden shadow-2xl ${
                idx % 2 === 1 ? 'md:translate-y-8' : ''
              }`}
            >
              {/* Visual Thumbnail */}
              <div
                onClick={() => setSelectedProject(project)}
                className="relative h-64 sm:h-80 w-full overflow-hidden cursor-pointer bg-[#0f0f0f]"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                  loading="lazy"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${project.color}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent opacity-90" />

                {/* Floating Category Badge */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#121212]/80 backdrop-blur-md border border-white/10 text-[11px] font-mono text-[#FFF5ED]">
                    {project.badge}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#87E64B]/20 backdrop-blur-md border border-[#87E64B]/40 text-[11px] font-bold text-[#87E64B]">
                    {project.metric}
                  </span>
                </div>

                {/* Hover Pill "View" */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#87E64B] text-[#121212] font-bold text-xs tracking-wider uppercase shadow-2xl scale-95 group-hover:scale-100 transition-transform">
                    <Eye className="w-4 h-4" />
                    <span>View Case Study</span>
                  </span>
                </div>
              </div>

              {/* Card Meta Content */}
              <div className="p-7 sm:p-8 flex flex-col justify-between flex-1">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#87E64B] block mb-2 font-bold">
                    {project.category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#FFF5ED] mb-3 group-hover:text-[#87E64B] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#FFF5ED]/65 leading-relaxed mb-6 font-normal">
                    {project.summary}
                  </p>
                </div>

                {/* Tags & Action Button */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between gap-3">
                  <div className="hidden sm:flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 2).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 text-[#FFF5ED]/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#87E64B] group-hover:text-white transition-colors ml-auto cursor-pointer"
                  >
                    <span>View Full Project</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="bg-[#1c1c1c] border border-white/10 rounded-3xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl overflow-y-auto max-h-[90vh]">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/15 text-white/70 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#87E64B]/20 text-[#87E64B] text-xs font-bold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{selectedProject.badge}</span>
            </div>

            <h3 className="text-2xl font-extrabold text-[#FFF5ED] mb-2">{selectedProject.title}</h3>
            <p className="text-xs font-mono text-[#87E64B] uppercase mb-4">{selectedProject.category}</p>

            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              className="w-full h-64 object-cover rounded-2xl mb-6 border border-white/10"
            />

            <p className="text-sm text-[#FFF5ED]/80 leading-relaxed mb-6">{selectedProject.summary}</p>

            <div className="flex flex-wrap gap-2 mb-6">
              {selectedProject.tags.map((t, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-[#FFF5ED]/80"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <span className="text-xs text-[#FFF5ED]/50 font-mono">Performance Impact:</span>
              <span className="text-sm font-extrabold text-[#87E64B]">{selectedProject.metric}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

