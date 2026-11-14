import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'

export default function FutureGlobe() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animId
    const w = (canvas.width = canvas.parentElement.offsetWidth || 500)
    const h = (canvas.height = canvas.parentElement.offsetHeight || 500)
    const points = []
    const sphereRadius = Math.min(w, h) * 0.38

    // 420 3D particle nodes (alternating cyan & yellow)
    for (let i = 0; i < 420; i++) {
      const theta = Math.acos(2 * Math.random() - 1)
      const phi = 2 * Math.PI * Math.random()
      points.push({
        x: sphereRadius * Math.sin(theta) * Math.cos(phi),
        y: sphereRadius * Math.sin(theta) * Math.sin(phi),
        z: sphereRadius * Math.cos(theta),
        isYellow: i % 3 === 0, // 1 in 3 points is golden yellow
      })
    }

    const rotSpeedY = 0.002
    const rotSpeedX = 0.004

    const render = () => {
      ctx.clearRect(0, 0, w, h)

      // Radial glowing background orb (Dark navy with golden warmth)
      const grad = ctx.createRadialGradient(
        w / 2,
        h / 2,
        10,
        w / 2,
        h / 2,
        sphereRadius * 1.15
      )
      grad.addColorStop(0, 'rgba(254, 219, 0, 0.16)')
      grad.addColorStop(0.5, 'rgba(11, 31, 58, 0.12)')
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)')

      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.arc(w / 2, h / 2, sphereRadius * 1.15, 0, Math.PI * 2)
      ctx.fill()

      // Rotate and draw 3D particle nodes
      for (let i = 0; i < points.length; i++) {
        const p = points[i]
        const cosX = Math.cos(rotSpeedX)
        const sinX = Math.sin(rotSpeedX)
        const rx = p.x * cosX - p.z * sinX
        const rz = p.z * cosX + p.x * sinX

        const cosY = Math.cos(rotSpeedY)
        const sinY = Math.sin(rotSpeedY)
        const ry = p.y * cosY - rz * sinY
        const rzFinal = rz * cosY + p.y * sinY

        p.x = rx
        p.y = ry
        p.z = rzFinal

        const depth = (rzFinal + sphereRadius * 1.5) / (sphereRadius * 2.5)
        const alpha = Math.max(0.18, (rzFinal + sphereRadius) / (2 * sphereRadius))
        const sx = w / 2 + p.x
        const sy = h / 2 + p.y

        // Render alternating cyan and golden yellow
        ctx.fillStyle = p.isYellow
          ? `rgba(254, 219, 0, ${alpha})`
          : `rgba(0, 185, 228, ${alpha})`

        ctx.beginPath()
        ctx.arc(sx, sy, Math.max(1, 2.3 * depth), 0, Math.PI * 2)
        ctx.fill()
      }

      // Delhi NCR (HQ) and Mumbai Clinical Hub connection
      const delX = w / 2 + sphereRadius * 0.25
      const delY = h / 2 - sphereRadius * 0.1
      const mumX = w / 2 + sphereRadius * 0.22
      const mumY = h / 2 + sphereRadius * 0.05

      ctx.strokeStyle = '#fedb00'
      ctx.lineWidth = 2.5
      ctx.beginPath()
      ctx.moveTo(delX, delY)
      ctx.lineTo(mumX, mumY)
      ctx.stroke()

      ctx.fillStyle = '#ffffff'
      ctx.beginPath()
      ctx.arc(delX, delY, 4.5, 0, Math.PI * 2)
      ctx.arc(mumX, mumY, 4.5, 0, Math.PI * 2)
      ctx.fill()

      animId = requestAnimationFrame(render)
    }

    render()

    return () => cancelAnimationFrame(animId)
  }, [])

  return (
    <section className="future-section" id="network" aria-label="Experience the Future of Healthcare Marketing">
      <div className="about-container">
        <div className="future-box">
          
          {/* Left Description */}
          <div className="future-left">
            <div className="text-[11px] uppercase tracking-[0.2em] font-extrabold text-[#fedb00] mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#fedb00]" />
              05 / WHATSAPP CRM & TELE-CALLING BPO LAYER
            </div>
            <h2>Experience the Future of Hospital Patient Acquisition</h2>
            <p>
              Leads don't convert without speed. Our trained healthcare tele-calling team and automated WhatsApp bots contact leads within 90 seconds to lock OPD consultations directly into your hospital schedule.
            </p>
            <div>
              <a
                href="#contact"
                className="luxury-cta-btn"
              >
                <span>Book Strategy Call</span>
                <ArrowRight className="w-4 h-4 text-[#030508]" />
              </a>
            </div>
          </div>

          {/* Right: 3D Healthcare Network Canvas with Corner Stat Cards */}
          <div className="future-right">
            <div className="globe-canvas-container">
              <canvas ref={canvasRef} id="globeCanvas" />

              {/* Geographic Facility Pins */}
              <div id="label-delhi" className="city-globe-label" style={{ top: '38%', left: '52%' }}>
                Delhi NCR (HQ)
              </div>
              <div id="label-mumbai" className="city-globe-label" style={{ top: '48%', left: '54%' }}>
                Mumbai Center
              </div>

              {/* 4 Corner Stat Cards */}
              <div className="glass-stat-card card-tl">
                <span className="card-label">Speed to Lead</span>
                <span className="card-val text-[#0b1f3a]">&lt; 90 Seconds</span>
              </div>

              <div className="glass-stat-card card-tr">
                <span className="card-label">Specialisation</span>
                <span className="card-val text-[#0b1f3a]">Hospital OPD Growth</span>
              </div>

              <div className="glass-stat-card card-bl">
                <span className="card-label">Verified Growth</span>
                <span className="card-val text-[#0b1f3a]">200+ Consultations/Mo</span>
              </div>

              <div className="glass-stat-card card-br">
                <span className="card-label">Revenue ROI</span>
                <span className="card-val text-[#0b1f3a]">100% Attribution</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
