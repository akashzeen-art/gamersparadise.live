import { useState } from 'react'
import type { FormEvent } from 'react'
import './Footer.css'

type FooterProps = {
  onAskAI?: (prompt: string) => void
}

const SUGGESTIONS = [
  'fast racing games',
  'cartoon adventures',
  'space battles',
  'puzzle challenge',
  'ninja action',
]

export default function Footer({ onAskAI = () => {} }: FooterProps) {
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
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__kicker">
          <span className="footer__pulse" />
          Intelligent game curation
        </p>

        <p className="footer__brand">AI Gameopedia</p>

        <img
          className="footer__feature"
          src="/speed-ludo.png"
          alt="Speed Ludo"
          width={280}
          height={280}
        />

        <form className="footer__ask" onSubmit={submit}>
          <label className="footer__ask-label-text" htmlFor="footer-ai-prompt">
            Ask AI for game recommendations
          </label>
          <div className="footer__ask-shell">
            <span className="footer__ask-badge">AI</span>
            <input
              id="footer-ai-prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your mood… e.g. calm puzzles or fast racing"
              maxLength={120}
              autoComplete="off"
            />
            <button type="submit" className="footer__ask-btn">
              Recommend
            </button>
          </div>
        </form>

        <div className="footer__chips" aria-label="Suggestion prompts">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              className="footer__chip"
              onClick={() => {
                setPrompt(s)
                onAskAI(s)
              }}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="footer__cta">
          <a className="footer__btn footer__btn--primary" href="#ai-picks">
            Open AI picks
          </a>
          <a className="footer__btn footer__btn--ghost" href="#library">
            Browse library
          </a>
        </div>

        <p className="footer__copy">© AI Gameopedia · Dark-cosmos arcade · Instant HTML play</p>
      </div>
    </footer>
  )
}
