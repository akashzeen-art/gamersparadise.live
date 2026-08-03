import { useMemo, useState } from 'react'
import type { Game } from '../data/games'
import {
  MOODS,
  type Mood,
  getSavedMood,
  recommendByMood,
  saveMood,
} from '../lib/recommend'
import GameCard from './GameCard'
import './AIRecommender.css'

type AIRecommenderProps = {
  onPlay: (game: Game) => void
}

export default function AIRecommender({ onPlay }: AIRecommenderProps) {
  const [mood, setMood] = useState<Mood | null>(() => getSavedMood())
  const [thinking, setThinking] = useState(false)

  const picks = useMemo(() => {
    if (!mood) return []
    return recommendByMood(mood, 8)
  }, [mood])

  const selectMood = (next: Mood) => {
    setThinking(true)
    saveMood(next)
    window.setTimeout(() => {
      setMood(next)
      setThinking(false)
    }, 420)
  }

  return (
    <section className="ai" id="ai-picks">
      <div className="ai__head">
        <p className="ai__eyebrow">AI Recommendations</p>
        <h2 className="ai__title">What vibe are you in?</h2>
        <p className="ai__sub">
          Pick a mood — Gameopedia AI ranks games from your library that match.
        </p>
      </div>

      <div className="ai__moods" role="list">
        {MOODS.map((m) => (
          <button
            key={m.id}
            type="button"
            role="listitem"
            className={`ai__mood ${mood === m.id ? 'is-active' : ''}`}
            onClick={() => selectMood(m.id)}
          >
            <strong>{m.label}</strong>
            <span>{m.blurb}</span>
          </button>
        ))}
      </div>

      {mood && (
        <div className={`ai__results ${thinking ? 'is-thinking' : ''}`}>
          <div className="ai__results-head">
            <h3>
              {thinking ? 'Scanning cosmos…' : `Picks for ${MOODS.find((m) => m.id === mood)?.label}`}
            </h3>
            <p>{thinking ? 'Matching tags & play history' : `${picks.length} games recommended`}</p>
          </div>
          <div className="ai__grid">
            {picks.map((game, i) => (
              <GameCard key={game.slug} game={game} rank={i + 1} onPlay={onPlay} />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
