import { useState } from 'react'
import type { FormEvent } from 'react'
import './Hero.css'

type HeroProps = {
  total: number
  onAskAI: (prompt: string) => void
}

const SUGGESTIONS = [
  'fast racing games',
  'cartoon adventures',
  'space battles',
  'puzzle challenge',
  'ninja action',
]

export default function Hero({ total, onAskAI }: HeroProps) {
  const [prompt, setPrompt] = useState('')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const value = prompt.trim()
    if (!value) {
      document.getElementById('ai-picks')?.scrollIntoView({ behavior: 'smooth' })
      return
    }
    onAskAI(value)
  }

  return (
    <section className="hero">
      <div className="hero__glow" />
      <div className="hero__glow hero__glow--secondary" />

      <p className="hero__kicker">
        <span className="hero__pulse" />
        Intelligent game curation
      </p>

      <p className="hero__brand">AI Gameopedia</p>

      <h1 className="hero__title">Your next play, chosen with intention</h1>

      <p className="hero__sub">
        Tell the AI what you feel like — it reads your taste across {total} titles and serves a precise shortlist.
      </p>

      <form className="hero__ask" onSubmit={submit}>
        <label className="sr-only" htmlFor="hero-ai-prompt">
          Ask AI for game recommendations
        </label>
        <div className="hero__ask-shell">
          <span className="hero__ask-label">AI</span>
          <input
            id="hero-ai-prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe your mood… e.g. calm puzzles or fast racing"
            maxLength={120}
            autoComplete="off"
          />
          <button type="submit" className="hero__ask-btn">
            Recommend
          </button>
        </div>
      </form>

      <div className="hero__chips" aria-label="Suggestion prompts">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            className="hero__chip"
            onClick={() => {
              setPrompt(s)
              onAskAI(s)
            }}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="hero__cta">
        <a className="hero__btn hero__btn--primary" href="#ai-picks">
          Open AI picks
        </a>
        <a className="hero__btn hero__btn--ghost" href="#library">
          Browse library
        </a>
      </div>
    </section>
  )
}
