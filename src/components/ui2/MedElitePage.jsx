import { useState, useEffect } from 'react'
import MedEliteNavbar from './MedEliteNavbar.jsx'
import MedEliteHero from './MedEliteHero.jsx'
import MedEliteProblemHook from './MedEliteProblemHook.jsx'
import MedEliteWork from './MedEliteWork.jsx'
import MedEliteThreeJobs from './MedEliteThreeJobs.jsx'
import MedElitePatientJourney from './MedElitePatientJourney.jsx'
import MedEliteSearchGrowth from './MedEliteSearchGrowth.jsx'
import MedEliteHealthcareExpertise from './MedEliteHealthcareExpertise.jsx'
import MedEliteFounder from './MedEliteFounder.jsx'
import MedEliteProcess from './MedEliteProcess.jsx'
import MedEliteInsights from './MedEliteInsights.jsx'
import MedEliteFaq from './MedEliteFaq.jsx'
import MedEliteIntakeForm from './MedEliteIntakeForm.jsx'
import MedEliteFooter from './MedEliteFooter.jsx'
import { Accessibility, ArrowUp } from 'lucide-react'

export default function MedElitePage() {
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [accessibleFont, setAccessibleFont] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 600)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToInquire = () => {
    const el = document.getElementById('inquire')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className={`min-h-screen bg-white text-[#072a46] relative selection:bg-[#fbe70a] selection:text-[#072a46] ${
      accessibleFont ? 'font-sans text-[105%]' : ''
    }`}>
      {/* 1. Header Navigation */}
      <MedEliteNavbar onStartProject={scrollToInquire} />

      {/* 2. Hero Section with Social Proof & Work Preview */}
      <MedEliteHero onStartProject={scrollToInquire} />

      {/* 3. Problem / Empathy Hook */}
      <MedEliteProblemHook />

      {/* 4. Selected Work (Apex Delhi, Maxima Mumbai, NovaBloom Hyderabad) */}
      <MedEliteWork />

      {/* 5. The Three Jobs of a Healthcare Website */}
      <MedEliteThreeJobs />

      {/* 6. How Patients Choose a Provider (Interactive 4-Stage Journey) */}
      <MedElitePatientJourney />

      {/* 7. Search + Growth (Google 3-Pack & AI Search Engine Discovery) */}
      <MedEliteSearchGrowth />

      {/* 8. Built Around Healthcare (Why Generalist Agencies Fail) */}
      <MedEliteHealthcareExpertise />

      {/* 9. Senior Attention & Leadership */}
      <MedEliteFounder />

      {/* 10. How We Work / Process Milestones */}
      <MedEliteProcess />

      {/* 11. Thinking / Editorial Insights */}
      <MedEliteInsights />

      {/* 12. Transparent FAQs */}
      <MedEliteFaq onStartProject={scrollToInquire} />

      {/* 13. 3-Step Interactive Hospital Growth Intake */}
      <MedEliteIntakeForm />

      {/* 14. Comprehensive Footer */}
      <MedEliteFooter />

      {/* Floating Accessibility Pill */}
      <div className="fixed bottom-6 left-6 z-40 hidden sm:flex items-center gap-2">
        <button
          onClick={() => setAccessibleFont(!accessibleFont)}
          className="px-3.5 py-2 rounded-full bg-white hover:bg-[#fbe70a]/15 text-[#072a46] border-2 border-[#072a46]/20 shadow-md flex items-center gap-2 text-xs font-bold transition-all cursor-pointer"
          title="Toggle high-legibility sans font"
        >
          <Accessibility className="w-4 h-4 text-[#072a46]" />
          <span>{accessibleFont ? 'Serif Mode' : 'Accessible Type'}</span>
        </button>
      </div>

      {/* Back to top button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-[#072a46] text-[#fbe70a] hover:bg-[#051d31] shadow-xl flex items-center justify-center transition-all animate-in fade-in cursor-pointer border-2 border-[#fbe70a]"
          aria-label="Scroll back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  )
}
