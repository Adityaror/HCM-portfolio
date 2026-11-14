import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'

export default function FluxTestimonials() {
  const [currentIdx, setCurrentIdx] = useState(0)

  const testimonials = [
    {
      id: 'bobby',
      quote:
        'Health Craft Media gets it right the first time. They listened, moved fast, and delivered work that made us look sharper than we expected. Easily one of the best teams we have worked with.',
      name: 'Dr. Rajiv Sharma',
      role: 'Founder, Apex Healthcare Network',
      rating: 5,
      image:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    },
    {
      id: 'Dr. Deshmukh',
      quote:
        'Health Craft Media made a complicated project feel simple. They kept us updated at every step, hit every deadline, and delivered a website that our doctors and patients constantly compliment.',
      name: 'Dr. Sunita Deshmukh',
      role: 'Director, Clinical Operations',
      rating: 5,
      image:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    },
    {
      id: 'priya',
      quote:
        'Before working with them, our dermatology landing page was leaking prospective patients. Within two weeks of launching their redesign, our consult bookings tripled without increasing ad spend.',
      name: 'Dr. Priya Mehta, MD',
      role: 'Chief Dermatologist, SkinAura Clinic',
      rating: 5,
      image:
        'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=300&q=80',
    },
  ]

  const prev = () => {
    setCurrentIdx((prevIdx) => (prevIdx === 0 ? testimonials.length - 1 : prevIdx - 1))
  }

  const next = () => {
    setCurrentIdx((prevIdx) => (prevIdx === testimonials.length - 1 ? 0 : prevIdx + 1))
  }

  const t = testimonials[currentIdx]

  return (
    <section className="py-24 sm:py-32 bg-[#171717] relative border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Head with Nav Arrows */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-[#87E64B] tracking-wider uppercase mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#87E64B]" />
              Testimonials
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#FFF5ED] tracking-tight">
              Their words, not ours
            </h2>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border border-white/10 bg-white/5 hover:bg-[#87E64B] hover:text-[#121212] text-white flex items-center justify-center transition-all cursor-pointer"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full border border-white/10 bg-white/5 hover:bg-[#87E64B] hover:text-[#121212] text-white flex items-center justify-center transition-all cursor-pointer"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Featured Testimonial Card */}
        <div className="bg-[#1e1e1e] border border-white/10 rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl">
          <Quote className="absolute top-8 right-8 w-24 h-24 text-white/5 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Client Avatar Photo */}
            <div className="lg:col-span-4 flex flex-col items-center sm:items-start">
              <div className="relative">
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-[#87E64B]/40 shadow-xl">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 p-1.5 rounded-lg bg-[#87E64B] text-[#121212]">
                  <Star className="w-4 h-4 fill-current" />
                </div>
              </div>

              <div className="mt-5 text-center sm:text-left">
                <h3 className="text-lg font-extrabold text-[#FFF5ED]">{t.name}</h3>
                <p className="text-xs font-mono text-[#87E64B]">{t.role}</p>
              </div>
            </div>

            {/* Quote Body */}
            <div className="lg:col-span-8 flex flex-col justify-center">
              <div className="flex items-center gap-1 mb-5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#87E64B] text-[#87E64B]" />
                ))}
              </div>

              <blockquote className="text-xl sm:text-2xl md:text-3xl font-normal text-[#FFF5ED] leading-snug tracking-tight mb-8">
                &ldquo; {t.quote} &rdquo;
              </blockquote>

              {/* Progress Indicator */}
              <div className="flex items-center gap-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      currentIdx === idx ? 'w-8 bg-[#87E64B]' : 'w-2 bg-white/20'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

