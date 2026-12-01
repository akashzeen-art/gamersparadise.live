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
        <Link to="/">Back to GamesParadise</Link>
      </div>
    )
  }

  return (
    <div className="play">
      <header className="play__bar">
        <Link to="/" className="play__brand" aria-label="GamesParadise home">
          <span className="play__brand-dot" aria-hidden="true" />
          funz<em>24</em>games
        </Link>
        <div className="play__meta">
          <h1>{game.name}</h1>
          <p>{game.categories.join(' · ')}</p>
        </div>
        <Link to="/" className="play__back">
          ← Library
        </Link>
      </header>

      <div className="play__stage">
        <iframe
          title={game.name}
          src={game.liveUrl}
          loading="eager"
          referrerPolicy="no-referrer-when-downgrade"
          allow="autoplay; gamepad; clipboard-write"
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
