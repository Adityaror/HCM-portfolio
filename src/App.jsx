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
import WebDevelopmentPage from './components/WebDevelopmentPage.jsx'
import AboutUsPage from './components/AboutUsPage.jsx'
import ExploreHcmPage from './components/ExploreHcmPage.jsx'
import BlogPage from './components/BlogPage.jsx'
import ContactUsPage from './components/ContactUsPage.jsx'

function getInitialPage() {
  if (typeof window === 'undefined') return 'home'
  if (
    window.location.pathname.includes('web-development') ||
    window.location.hash === '#/web-development'
  ) {
    return 'web-development'
  }
  if (
    window.location.pathname.includes('/about') ||
    window.location.hash === '#/about'
  ) {
    return 'about'
  }
  if (
    window.location.pathname.includes('/explore') ||
    window.location.hash === '#/explore'
  ) {
    return 'explore'
  }
  if (
    window.location.pathname.includes('/blog') ||
    window.location.hash === '#/blog'
  ) {
    return 'blog'
  }
  if (
    window.location.pathname.includes('/contact') ||
    window.location.hash === '#/contact'
  ) {
    return 'contact'
  }
  return 'home'
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(getInitialPage)

  useEffect(() => {
    function handlePopState() {
      setCurrentPage(getInitialPage())
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigateTo = (page, hashTarget) => {
    setCurrentPage(page)
    if (page === 'web-development') {
      window.history.pushState({}, '', '/web-development')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (page === 'about' || page === 'explore') {
      const basePath = page === 'about' ? '/about' : '/explore'
      window.history.pushState({}, '', hashTarget ? `${basePath}${hashTarget}` : basePath)
      if (hashTarget) {
        setTimeout(() => {
          const el = document.querySelector(hashTarget)
          if (el) el.scrollIntoView({ behavior: 'smooth' })
          else window.scrollTo({ top: 0, behavior: 'smooth' })
        }, 60)
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    } else if (page === 'blog') {
      window.history.pushState({}, '', '/blog')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (page === 'contact') {
      window.history.pushState({}, '', '/contact')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      window.history.pushState({}, '', hashTarget ? `/${hashTarget}` : '/')
      if (hashTarget) {
        setTimeout(() => {
          const el = document.querySelector(hashTarget)
          if (el) el.scrollIntoView({ behavior: 'smooth' })
          else window.scrollTo({ top: 0, behavior: 'smooth' })
        }, 50)
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
  }

  return (
    <div className="min-h-screen bg-white text-[#1a1a1a] relative font-sans selection:bg-[#fedb00] selection:text-[#0b1b3d]">
      {/* 1. Header Navigation Bar */}
      <HealthGrowNavbar onNavigate={navigateTo} currentPage={currentPage} />

      {currentPage === 'web-development' ? (
        <WebDevelopmentPage onNavigateHome={(hash) => navigateTo('home', hash)} />
      ) : currentPage === 'about' ? (
        <AboutUsPage onNavigateHome={(hash) => navigateTo('home', hash)} />
      ) : currentPage === 'explore' ? (
        <ExploreHcmPage onNavigateHome={(hash) => navigateTo('home', hash)} />
      ) : currentPage === 'blog' ? (
        <BlogPage onNavigateHome={(hash) => navigateTo('home', hash)} />
      ) : currentPage === 'contact' ? (
        <ContactUsPage />
      ) : (
        <>
          {/* 2. Hero Section - Health Craft Media */}
          <HcmAgencyHero />

          {/* 3. Complete Healthcare Marketing Services */}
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
        </>
      )}

      {/* 10. Institutional Footer */}
      <Footer />

      {/* Floating WhatsApp CTA */}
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
  )
}
