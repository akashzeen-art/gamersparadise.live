import { useEffect, useRef } from 'react'
import './CosmicBackground.css'

type Star = {
  x: number
  y: number
  z: number
  size: number
  twinkle: number
}

export default function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let stars: Star[] = []
    let w = 0
    let h = 0
    let t = 0

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * devicePixelRatio
      canvas.height = h * devicePixelRatio
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0)
      stars = Array.from({ length: 140 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random(),
        size: Math.random() * 1.8 + 0.3,
        twinkle: Math.random() * Math.PI * 2,
      }))
    }

    const draw = () => {
      t += 0.008
      ctx.clearRect(0, 0, w, h)

      const g1 = ctx.createRadialGradient(
        w * 0.2,
        h * 0.15,
        0,
        w * 0.2,
        h * 0.15,
        w * 0.55,
      )
      g1.addColorStop(0, 'rgba(20, 90, 140, 0.28)')
      g1.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = g1
      ctx.fillRect(0, 0, w, h)

      const g2 = ctx.createRadialGradient(
        w * 0.85,
        h * 0.7,
        0,
        w * 0.85,
        h * 0.7,
        w * 0.5,
      )
      g2.addColorStop(0, 'rgba(120, 60, 20, 0.2)')
      g2.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = g2
      ctx.fillRect(0, 0, w, h)

      const g3 = ctx.createRadialGradient(
        w * 0.55,
        h * 0.35,
        0,
        w * 0.55,
        h * 0.35,
        w * 0.35,
      )
      g3.addColorStop(0, 'rgba(40, 30, 90, 0.16)')
      g3.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = g3
      ctx.fillRect(0, 0, w, h)

      for (const s of stars) {
        const alpha = 0.35 + Math.sin(t + s.twinkle) * 0.35 * s.z
        ctx.fillStyle = `rgba(230, 240, 255, ${alpha})`
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.size * s.z, 0, Math.PI * 2)
        ctx.fill()
        s.y += 0.05 + s.z * 0.12
        if (s.y > h) {
          s.y = 0
          s.x = Math.random() * w
        }
      }

      raf = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className="cosmic" aria-hidden="true">
      <canvas ref={canvasRef} className="cosmic__canvas" />
      <div className="cosmic__veil" />
    </div>
  )
}
