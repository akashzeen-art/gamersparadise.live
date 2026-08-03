import { useEffect, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import GameCard from '../components/GameCard'
import { GAMES } from '../data/games'
import { markPlayed, recommendSimilar } from '../lib/recommend'
import './PlayPage.css'

export default function PlayPage() {
  const { slug } = useParams()
  const game = GAMES.find((g) => g.slug === slug)

  useEffect(() => {
    if (game) markPlayed(game.slug)
  }, [game])

  const similar = useMemo(() => (game ? recommendSimilar(game, 6) : []), [game])

  if (!game) {
    return (
      <div className="play play--missing">
        <h1>Game not found</h1>
        <Link to="/">Back to Gameopedia AI</Link>
      </div>
    )
  }

  return (
    <div className="play">
      <header className="play__bar">
        <Link to="/" className="play__brand" aria-label="AI Gameopedia home">
          <img src="/logo.png" alt="AI Gameopedia" width={180} height={46} />
        </Link>
        <div className="play__meta">
          <h1>{game.name}</h1>
          <p>{game.categories.join(' · ')}</p>
        </div>
        <div className="play__actions">
          <Link to="/" className="play__back">
            ← Library
          </Link>
          <a className="play__open" href={game.liveUrl} target="_blank" rel="noreferrer">
            Open fullscreen
          </a>
        </div>
      </header>

      <div className="play__stage">
        <iframe
          title={game.name}
          src={game.liveUrl}
          allow="fullscreen; autoplay; gamepad"
          allowFullScreen
        />
      </div>

      <section className="play__similar">
        <h2>AI also recommends</h2>
        <div className="play__grid">
          {similar.map((rec) => (
            <GameCard key={rec.game.slug} game={rec.game} />
          ))}
        </div>
      </section>
    </div>
  )
}
