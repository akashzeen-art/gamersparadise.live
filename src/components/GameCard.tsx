import { Link } from 'react-router-dom'
import type { Game } from '../data/games'
import './GameCard.css'

type GameCardProps = {
  game: Game
  rank?: number
  onPlay?: (game: Game) => void
}

export default function GameCard({ game, rank, onPlay }: GameCardProps) {
  return (
    <article className="gcard">
      <Link to={`/play/${game.slug}`} className="gcard__media" onClick={() => onPlay?.(game)}>
        {rank ? <span className="gcard__rank">#{rank}</span> : null}
        <img
          src={game.thumbnail}
          alt={game.name}
          loading="lazy"
          decoding="async"
          width={400}
          height={400}
          onError={(e) => {
            e.currentTarget.src =
              'data:image/svg+xml,' +
              encodeURIComponent(
                `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect fill="#e9dec3" width="100%" height="100%"/><text x="50%" y="50%" fill="#8b847a" font-family="sans-serif" font-size="16" text-anchor="middle" dominant-baseline="middle">No preview</text></svg>`,
              )
          }}
        />
        <span className="gcard__play">Play</span>
      </Link>
      <div className="gcard__body">
        <h3 className="gcard__name" title={game.name}>
          {game.name}
        </h3>
        <div className="gcard__tags">
          {game.categories.slice(0, 2).map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
      </div>
    </article>
  )
}
