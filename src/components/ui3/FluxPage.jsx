import { useEffect, useRef } from 'react'
import './fluxcore_exact.css'
import { FLUXCORE_EXACT_HTML } from './fluxcore_html.js'
import { initFluxcore } from './fluxcore_runtime.js'

export default function FluxPage() {
  const containerRef = useRef(null)

  useEffect(() => {
    // 1. Ensure Mona Sans font link exists
    if (!document.getElementById('fca-mona-font')) {
      const link = document.createElement('link')
      link.id = 'fca-mona-font'
      link.rel = 'stylesheet'
      link.href = 'https://fonts.googleapis.com/css2?family=Mona+Sans:wght@300;400;500;600;700;800;900&display=swap'
      document.head.appendChild(link)
    }

    // 2. Load Lenis smooth scroll
    let lenisInstance = null
    const initLenis = () => {
      if (typeof window.Lenis !== 'undefined' && !window.__fcaLenisInitialized) {
        window.__fcaLenisInitialized = true
        lenisInstance = new window.Lenis({
          duration: 1.4,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          wheelMultiplier: 1,
          smoothTouch: false,
          touchMultiplier: 1.5,
        })
        window.fcaLenis = lenisInstance

        const raf = (time) => {
          if (lenisInstance) {
            lenisInstance.raf(time)
            requestAnimationFrame(raf)
          }
        }
        requestAnimationFrame(raf)
      }
    }

    if (!window.Lenis) {
      const script = document.createElement('script')
      script.src = 'https://cdn.jsdelivr.net/npm/lenis@1.1.20/dist/lenis.min.js'
      script.async = true
      script.onload = () => {
        initLenis()
      }
      document.body.appendChild(script)
    } else {
      initLenis()
    }

    // 3. Initialize all exact Fluxcore runtime animations and event handlers
    const timer = setTimeout(() => {
      initFluxcore()
    }, 100)

    return () => {
      clearTimeout(timer)
      if (lenisInstance) {
        lenisInstance.destroy()
        window.__fcaLenisInitialized = false
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="fluxcore-exact-page bg-[#061828] text-white min-h-screen selection:bg-[#fbe70a] selection:text-[#072a46] overflow-x-hidden font-['Mona_Sans_Variable','Mona_Sans',system-ui,sans-serif]"
      dangerouslySetInnerHTML={{ __html: FLUXCORE_EXACT_HTML }}
    />
  )
}
