import { useState, useEffect } from 'react'
import HealthGrowNavbar from './components/HealthGrowNavbar.jsx'
import HcmAgencyHero from './components/HcmAgencyHero.jsx'
import HealthGrowServices from './components/HealthGrowServices.jsx'
import MahantIntro from './components/sre/MahantIntro.jsx'
import JourneyTimeline from './components/sre/JourneyTimeline.jsx'
import WhatWeDo from './components/sre/WhatWeDo.jsx'
import WhyChooseUs from './components/sre/WhyChooseUs.jsx'
import VisionMission from './components/sre/VisionMission.jsx'
import FutureGlobe from './components/sre/FutureGlobe.jsx'
import Footer from './components/sre/Footer.jsx'
import MedElitePage from './components/ui2/MedElitePage.jsx'
import FluxPage from './components/ui3/FluxPage.jsx'
import { Sparkles, Layers, Zap } from 'lucide-react'

export default function App() {
  // Parse UI from URL (query ?ui=1/2/3, hash #ui1/2/3) or localStorage
  const getInitialUi = () => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      const uiParam = params.get('ui')
      if (uiParam === '1' || uiParam === 'classic') return 'ui1'
      if (uiParam === '2' || uiParam === 'editorial') return 'ui2'
      if (uiParam === '3' || uiParam === 'cyber') return 'ui3'

      const hash = window.location.hash.toLowerCase()
      if (hash.includes('ui1') || hash.includes('classic')) return 'ui1'
      if (hash.includes('ui2') || hash.includes('editorial')) return 'ui2'
      if (hash.includes('ui3') || hash.includes('cyber')) return 'ui3'

      const saved = localStorage.getItem('hcm_active_ui')
      if (saved && ['ui1', 'ui2', 'ui3'].includes(saved)) return saved
    }
    return 'ui3'
  }

  const [activeUi, setActiveUi] = useState(getInitialUi)

  const handleSwitchUi = (uiKey) => {
    setActiveUi(uiKey)
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('hcm_active_ui', uiKey)
        const num = uiKey === 'ui1' ? '1' : uiKey === 'ui2' ? '2' : '3'
        const url = new URL(window.location.href)
        url.searchParams.set('ui', num)
        window.history.replaceState({}, '', url.toString())
      } catch {}
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  // Sync state if user navigates with browser Back/Forward or changes URL
  useEffect(() => {
    const handleUrlChange = () => {
      const params = new URLSearchParams(window.location.search)
      const uiParam = params.get('ui')
      if (uiParam === '1' || uiParam === 'classic') setActiveUi('ui1')
      else if (uiParam === '2' || uiParam === 'editorial') setActiveUi('ui2')
      else if (uiParam === '3' || uiParam === 'cyber') setActiveUi('ui3')
      else {
        const hash = window.location.hash.toLowerCase()
        if (hash.includes('ui1')) setActiveUi('ui1')
        else if (hash.includes('ui2')) setActiveUi('ui2')
        else if (hash.includes('ui3')) setActiveUi('ui3')
      }
    }

    window.addEventListener('popstate', handleUrlChange)
    window.addEventListener('hashchange', handleUrlChange)
    return () => {
      window.removeEventListener('popstate', handleUrlChange)
      window.removeEventListener('hashchange', handleUrlChange)
    }
  }, [])

  return (
    <div className="relative">
      {/* Floating UI Switcher Banner - Visible in build and all environments */}
      <aside
        aria-label="Version Switcher"
        className="fixed bottom-5 right-4 sm:right-8 z-[9999] flex items-center gap-1.5 p-1.5 sm:p-2 rounded-full bg-[#061828]/95 backdrop-blur-xl border-2 border-[#fbe70a]/60 shadow-[0_12px_40px_rgba(0,0,0,0.6)] text-white select-none"
      >
        <span className="text-[10px] uppercase tracking-wider font-extrabold text-[#fbe70a] px-2 hidden md:inline-block">
          Switch UI:
        </span>

        <button
          onClick={() => handleSwitchUi('ui3')}
          className={`flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
            activeUi === 'ui3'
              ? 'bg-[#fbe70a] text-[#072a46] shadow-[0_0_12px_rgba(251,231,10,0.5)]'
              : 'text-white/80 hover:text-white hover:bg-white/10'
          }`}
          title="UI 3: Health Craft Media Cyber-Navy Luxury Agency"
        >
          <Zap className="w-3.5 h-3.5 text-[#072a46]" />
          <span>UI 3 <span className="hidden sm:inline">(Cyber)</span></span>
        </button>

        <button
          onClick={() => handleSwitchUi('ui2')}
          className={`flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
            activeUi === 'ui2'
              ? 'bg-[#fbe70a] text-[#072a46] shadow-[0_0_12px_rgba(251,231,10,0.5)]'
              : 'text-white/80 hover:text-white hover:bg-white/10'
          }`}
          title="UI 2: Health Craft Media Editorial Magazine Theme"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#072a46]" />
          <span>UI 2 <span className="hidden sm:inline">(Editorial)</span></span>
        </button>

        <button
          onClick={() => handleSwitchUi('ui1')}
          className={`flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
            activeUi === 'ui1'
              ? 'bg-[#fbe70a] text-[#072a46] shadow-[0_0_12px_rgba(251,231,10,0.5)]'
              : 'text-white/80 hover:text-white hover:bg-white/10'
          }`}
          title="UI 1: Health Craft Media Original Classic Agency"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>UI 1 <span className="hidden sm:inline">(Classic)</span></span>
        </button>
      </aside>

      {/* Render Selected UI */}
      {activeUi === 'ui3' ? (
        <FluxPage />
      ) : activeUi === 'ui2' ? (
        <MedElitePage />
      ) : (
        <div className="min-h-screen bg-white text-[#1a1a1a] relative font-sans selection:bg-[#fedb00] selection:text-[#0b1b3d]">
          {/* 1. Header Navigation Bar */}
          <HealthGrowNavbar />

          {/* 2. Hero Section - Health Craft Media */}
          <HcmAgencyHero />

          {/* 3. Complete Healthcare Marketing Services (4 cards grid as in reference image) */}
          <HealthGrowServices />

          {/* 4. Specialized Acquisition & Tele-calling System */}
          <MahantIntro />

          {/* 5. 2018 - 2026 Journey Milestones */}
          <JourneyTimeline />

          {/* 6. Practice Verticals: Multi-Specialty, Surgical, Doctors, IVF */}
          <WhatWeDo />

          {/* 7. Why Choose Us (5 Hospital Acquisition Pillars) */}
          <WhyChooseUs />

          {/* 8. Vision & Mission */}
          <VisionMission />

          {/* 9. Interactive 3D Canvas & Pan-India Network */}
          <FutureGlobe />

          {/* 10. Institutional Footer */}
          <Footer />

          {/* Floating WhatsApp CTA - Positioned bottom-left to prevent overlap with UI Switcher */}
          <a
            href="https://wa.me/919999999999?text=Hi,%20I%20want%20to%20grow%20our%20hospital%20OPD%20patient%20consultations"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50 flex items-center gap-2 sm:gap-2.5 px-4 py-2.5 sm:px-5 sm:py-3 rounded-full bg-[#FBBF24] hover:bg-[#00b9e4] text-[#030508] font-bold text-xs sm:text-sm shadow-[0_8px_20px_rgba(251,191,36,0.4)] hover:shadow-[0_10px_25px_rgba(0,185,228,0.4)] transition-all duration-300 hover:scale-105 group"
            aria-label="Chat with Healthcare Growth Team on WhatsApp"
          >
            <svg
              className="w-5 h-5 fill-current text-[#030508] transition-transform group-hover:rotate-12"
              viewBox="0 0 24 24"
            >
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.299.144.35.49 1.199.533 1.286.044.087.073.188.014.303-.058.116-.087.188-.173.289l-.26.302c-.087.087-.177.181-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.173.086.275.072.376-.044.101-.116.433-.506.549-.68.116-.173.231-.144.39-.086s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824z" />
              <path d="M12 2C6.477 2 2 6.477 2 12c0 1.891.528 3.659 1.442 5.168l-1.442 5.263 5.434-1.424A9.957 9.957 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.2c-1.636 0-3.167-.478-4.46-1.303l-.32-.204-3.238.85.865-3.153-.223-.356A8.167 8.167 0 013.8 12c0-4.521 3.679-8.2 8.2-8.2s8.2 3.679 8.2 8.2-3.679 8.2-8.2 8.2z" />
            </svg>
            <span>WhatsApp Us</span>
          </a>
        </div>
      )}
    </div>
  )
}
