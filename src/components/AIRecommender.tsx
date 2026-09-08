import { useEffect, useMemo, useState } from 'react'
import type { Game } from '../data/games'
import {
  MOODS,
  type Mood,
  explainSession,
  getSavedMood,
  getSavedPrompt,
  recommendByMood,
  recommendForYou,
  recommendFromPrompt,
  saveMood,
  savePrompt,
} from '../lib/recommend'
import GameCard from './GameCard'
import './AIRecommender.css'

type AIRecommenderProps = {
  onPlay: (game: Game) => void
  externalPrompt?: string
  promptNonce?: number
}

export default function AIRecommender({
  onPlay,
  externalPrompt = '',
  promptNonce = 0,
}: AIRecommenderProps) {
  const [mood, setMood] = useState<Mood | null>(() => getSavedMood())
  const [prompt, setPrompt] = useState(() => getSavedPrompt())
  const [mode, setMode] = useState<'for-you' | 'mood' | 'prompt'>(() =>
    getSavedPrompt() ? 'prompt' : getSavedMood() ? 'mood' : 'for-you',
  )
  const [thinking, setThinking] = useState(false)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    if (!externalPrompt.trim()) return
    setThinking(true)
    savePrompt(externalPrompt)
    window.setTimeout(() => {
      setPrompt(externalPrompt.trim())
      setMode('prompt')
      setMood(getSavedMood())
      setThinking(false)
      setTick((t) => t + 1)
      document.getElementById('ai-picks')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 480)
  }, [externalPrompt, promptNonce])

  const picks = useMemo(() => {
    if (mode === 'prompt' && prompt.trim()) return recommendFromPrompt(prompt, 8)
    if (mode === 'mood' && mood) return recommendByMood(mood, 8)
    return recommendForYou(8)
  }, [mode, mood, prompt, tick])

  const headline = useMemo(() => {
    if (thinking) return 'Reading your request…'
    if (mode === 'prompt' && prompt.trim()) return `AI shortlist for “${prompt.trim()}”`
    if (mode === 'mood' && mood) {
      return `Curated for ${MOODS.find((m) => m.id === mood)?.label}`
    }
    return 'Recommended for you'
  }, [thinking, mode, prompt, mood])

  const selectMood = (next: Mood) => {
    setThinking(true)
    saveMood(next)
    window.setTimeout(() => {
      setMood(next)
      setMode('mood')
      setThinking(false)
      setTick((t) => t + 1)
    }, 420)
  }

  const runPrompt = () => {
    const value = prompt.trim()
    if (!value) {
      setMode('for-you')
      setTick((t) => t + 1)
      return
    }
    setThinking(true)
    savePrompt(value)
    window.setTimeout(() => {
      setMode('prompt')
      setMood(getSavedMood())
      setThinking(false)
      setTick((t) => t + 1)
    }, 420)
  }

  return (
    <section className="ai" id="ai-picks">
      <div className="ai__head">
        <div className="eyebrow">AI RECOMMENDATIONS</div>
        <h2 className="ai__title">
          Personal picks, not
          <br />
          <em>random lists</em>.
        </h2>
        <p className="ai__sub">
          Choose a mood or describe what you want. The engine ranks titles by genre fit, keywords,
          and your recent plays.
        </p>
        <p className="ai__session">{explainSession()}</p>
      </div>

      <div className="ai__console">
        <label className="sr-only" htmlFor="ai-refine-prompt">
          Refine AI recommendation prompt
        </label>
        <input
          id="ai-refine-prompt"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') runPrompt()
          }}
          placeholder="Or type a preference… calm puzzles, cartoon fun, cosmic battles"
          maxLength={120}
        />
        <button type="button" onClick={runPrompt}>
          Run AI
        </button>
      </div>

      <div className="ai__moods" role="list">
        {MOODS.map((m) => (
          <button
            key={m.id}
            type="button"
            role="listitem"
            className={`ai__mood ${mode === 'mood' && mood === m.id ? 'is-active' : ''}`}
            onClick={() => selectMood(m.id)}
          >
            <span className="ai__mood-icon" aria-hidden="true">
              {m.icon}
            </span>
            <strong>{m.label}</strong>
            <span>{m.blurb}</span>
          </button>
        ))}
      </div>

      <div className={`ai__results ${thinking ? 'is-thinking' : ''}`}>
        <div className="ai__results-head">
          <div>
            <h3>{headline}</h3>
            <p>
              {thinking
                ? 'Matching taste signals across the library'
                : `${picks.length} ranked recommendations`}
            </p>
          </div>
          <button
            type="button"
            className="ai__refresh"
            onClick={() => {
              setThinking(true)
              window.setTimeout(() => {
                setMode((m) => m)
                setTick((t) => t + 1)
                setThinking(false)
              }, 350)
            }}
          >
            Refresh
          </button>
        </div>

        <div className="ai__grid">
          {picks.map((rec, i) => (
            <div key={rec.game.slug} className="ai__pick">
              <GameCard game={rec.game} rank={i + 1} onPlay={onPlay} />
              <div className="ai__insight">
                <span className="ai__match">{rec.match}% match</span>
                <p>{rec.reason}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
