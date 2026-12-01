import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import './Preloader.css'

const STORAGE_KEY = 'gameopedia-visited'

const STAGES = [
  'Initializing play engine…',
  'Scanning game library…',
  'Mapping your taste signals…',
  'Ranking personalized picks…',
  'Ready to play',
]

function hasVisited(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

function markVisited() {
  try {
    localStorage.setItem(STORAGE_KEY, '1')
  } catch {
    /* ignore */
  }
}

type PreloaderProps = {
  durationMs?: number
}

export default function Preloader({ durationMs = 5000 }: PreloaderProps) {
  const [active, setActive] = useState(() => !hasVisited())
  const [leaving, setLeaving] = useState(false)
  const [progress, setProgress] = useState(0)
  const [stage, setStage] = useState(0)

  useEffect(() => {
    // Clear any static boot shell from index.html
    document.getElementById('boot-loader')?.remove()
    document.documentElement.classList.remove('is-booting')

    if (!active) return

    document.body.classList.add('preloader-lock')

    const start = performance.now()
    let raf = 0
    let stageIndex = 0

    const stageTimers = STAGES.map((_, i) =>
      window.setTimeout(() => {
        stageIndex = i
        setStage(i)
      }, (durationMs / STAGES.length) * i),
    )

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs)
      // ease-out cubic for a premium fill
      const eased = 1 - (1 - t) ** 3
      setProgress(eased * 100)
      if (t < 1) raf = requestAnimationFrame(tick)
      else setProgress(100)
    }

    raf = requestAnimationFrame(tick)

    const leaveTimer = window.setTimeout(() => {
      setStage(STAGES.length - 1)
      setProgress(100)
      setLeaving(true)
    }, durationMs)

    const doneTimer = window.setTimeout(() => {
      markVisited()
      document.body.classList.remove('preloader-lock')
      document.documentElement.classList.remove('is-booting')
      setActive(false)
    }, durationMs + 750)

    return () => {
      cancelAnimationFrame(raf)
      stageTimers.forEach((id) => window.clearTimeout(id))
      window.clearTimeout(leaveTimer)
      window.clearTimeout(doneTimer)
      document.body.classList.remove('preloader-lock')
      void stageIndex
    }
  }, [active, durationMs])

  if (!active || typeof document === 'undefined') return null

  return createPortal(
    <div
      className={`preloader ${leaving ? 'is-leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-busy={!leaving}
      aria-label="Loading GamesParadise"
    >
      <div className="preloader__stars" aria-hidden="true" />
      <div className="preloader__glow preloader__glow--left" aria-hidden="true" />
      <div className="preloader__glow preloader__glow--right" aria-hidden="true" />
      <div className="preloader__ring" aria-hidden="true" />

      <div className="preloader__card">
        <div className="preloader__mark" aria-hidden="true" />
        <img
          className="preloader__logo"
          src="/logo.png"
          alt="GamesParadise"
          width={300}
          height={78}
        />

        <p className="preloader__kicker">First launch</p>
        <p className="preloader__stage">{STAGES[stage]}</p>

        <div
          className="preloader__track"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        >
          <span className="preloader__fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="preloader__meta">
          <span>{Math.round(progress)}%</span>
          <span>5s calibration</span>
        </div>
      </div>
    </div>,
    document.body,
  )
}
