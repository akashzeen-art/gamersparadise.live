import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import type { Game } from '../data/games'
import { buildAIProfileInsight, saveProfile } from '../lib/profile'
import { MOODS, saveMood, type Mood } from '../lib/recommend'
import './AIProfile.css'

type AIProfileProps = {
  onPlay: (game: Game) => void
  refreshKey?: number
  onMoodChange?: (mood: Mood) => void
}

export default function AIProfile({ onPlay, refreshKey = 0, onMoodChange }: AIProfileProps) {
  const [name, setName] = useState(() => buildAIProfileInsight().profile.name)
  const [savedFlash, setSavedFlash] = useState(false)
  const [localTick, setLocalTick] = useState(0)

  const data = useMemo(
    () => buildAIProfileInsight(),
    [refreshKey, localTick],
  )

  const onSaveName = (e: FormEvent) => {
    e.preventDefault()
    const next = saveProfile(name)
    setName(next.name)
    setSavedFlash(true)
    setLocalTick((t) => t + 1)
    window.setTimeout(() => setSavedFlash(false), 1600)
  }

  const setPreferredMood = (mood: Mood) => {
    saveMood(mood)
    onMoodChange?.(mood)
    setLocalTick((t) => t + 1)
  }

  return (
    <section className="profile" id="profile">
      <div className="profile__head">
        <p className="profile__eyebrow">AI Player Profile</p>
        <h2 className="profile__title">Your taste, decoded</h2>
        <p className="profile__sub">
          A living profile built from moods, prompts, and what you actually play.
        </p>
      </div>

      <div className="profile__layout">
        <article className="profile__card profile__card--identity">
          <div className="profile__avatar" aria-hidden="true">
            <span>{data.profile.name.slice(0, 1).toUpperCase()}</span>
          </div>

          <form className="profile__name-form" onSubmit={onSaveName}>
            <label htmlFor="profile-name">Display name</label>
            <div className="profile__name-row">
              <input
                id="profile-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={24}
                placeholder="Player name"
              />
              <button type="submit">Save</button>
            </div>
            {savedFlash ? <p className="profile__saved">Profile updated</p> : null}
          </form>

          <div className="profile__archetype">
            <p className="profile__arch-label">AI archetype</p>
            <h3>{data.archetype}</h3>
            <p>{data.tagline}</p>
          </div>

          <div className="profile__confidence">
            <div className="profile__confidence-top">
              <span>AI confidence</span>
              <strong>{data.confidence}%</strong>
            </div>
            <div className="profile__confidence-bar">
              <span style={{ width: `${data.confidence}%` }} />
            </div>
          </div>
        </article>

        <article className="profile__card profile__card--insight">
          <p className="profile__arch-label">AI reading</p>
          <p className="profile__insight">{data.insight}</p>

          <div className="profile__stats">
            <div>
              <strong>{data.plays}</strong>
              <span>Plays tracked</span>
            </div>
            <div>
              <strong>{data.moodLabel}</strong>
              <span>Active mood</span>
            </div>
            <div>
              <strong>{data.affinities[0]?.genre || '—'}</strong>
              <span>Top genre</span>
            </div>
          </div>

          <div className="profile__moods">
            <p className="profile__arch-label">Set preferred mood</p>
            <div className="profile__mood-grid">
              {MOODS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={data.mood === m.id ? 'is-active' : ''}
                  onClick={() => setPreferredMood(m.id)}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </article>

        <article className="profile__card profile__card--affinity">
          <p className="profile__arch-label">Genre affinity</p>
          {data.affinities.length === 0 ? (
            <p className="profile__empty">Play games to generate your AI affinity map.</p>
          ) : (
            <ul className="profile__bars">
              {data.affinities.map((a) => (
                <li key={a.genre}>
                  <div className="profile__bar-label">
                    <span>{a.genre}</span>
                    <span>{a.percent}%</span>
                  </div>
                  <div className="profile__bar-track">
                    <span style={{ width: `${Math.max(8, a.percent)}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          )}

          {data.nextPick ? (
            <div className="profile__next">
              <p className="profile__arch-label">Next AI pick</p>
              <Link
                to={`/play/${data.nextPick.slug}`}
                className="profile__next-link"
                onClick={() => onPlay(data.nextPick!)}
              >
                <img src={data.nextPick.thumbnail} alt="" />
                <div>
                  <strong>{data.nextPick.name}</strong>
                  <span>{data.nextReason}</span>
                </div>
              </Link>
            </div>
          ) : null}
        </article>
      </div>

      {data.recent.length > 0 ? (
        <div className="profile__recent">
          <div className="profile__recent-head">
            <h3>Recently played</h3>
            <p>Signals used by the recommender</p>
          </div>
          <div className="profile__recent-grid">
            {data.recent.map((game) => (
              <Link
                key={game.slug}
                to={`/play/${game.slug}`}
                className="profile__recent-item"
                onClick={() => onPlay(game)}
              >
                <img src={game.thumbnail} alt={game.name} loading="lazy" />
                <span>{game.name}</span>
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  )
}
