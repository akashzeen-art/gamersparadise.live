import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { GAMES } from '../data/games'
import './StatsStrip.css'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { count: GAMES.length, label: 'Games ready', suffix: '' },
  { count: 10, label: 'Genre lanes', suffix: '' },
  { count: 9, label: 'AI match score', suffix: '.4' },
]

export default function StatsStrip() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      gsap.from('.stats-inner', {
        opacity: 0,
        y: 60,
        scale: 0.97,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: root, start: 'top 80%' },
      })

      ScrollTrigger.create({
        trigger: root,
        start: 'top 75%',
        once: true,
        onEnter: () => {
          root.querySelectorAll<HTMLElement>('.stat-block .num').forEach((el) => {
            const target = parseFloat(el.dataset.count || '0')
            const span = el.querySelector('span')
            if (!span) return
            gsap.to(
              { v: 0 },
              {
                v: target,
                duration: 2,
                ease: 'power2.out',
                onUpdate() {
                  span.textContent = Math.floor(this.targets()[0].v).toLocaleString()
                },
              },
            )
          })
        },
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section className="stats" ref={rootRef}>
      <div className="stats-inner">
        <h3>
          Arcade-grade
          <br />
          <em>Intelligence</em>.
        </h3>
        {STATS.map((s) => (
          <div key={s.label} className="stat-block">
            <div className="num" data-count={s.count}>
              <span>0</span>
              {s.suffix ? <small>{s.suffix}</small> : null}
            </div>
            <div className="lbl">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
