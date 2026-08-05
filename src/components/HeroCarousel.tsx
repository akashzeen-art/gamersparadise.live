import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { GAMES } from '../data/games'
import { pickCarouselGames } from '../lib/shuffle'
import './HeroCarousel.css'

export default function HeroCarousel() {
  const [focused, setFocused] = useState<number | null>(null)
  const items = useMemo(() => pickCarouselGames(GAMES, 14), [])
  const count = items.length
  const step = 360 / count
  const radius = Math.min(320, 220 + count * 5)

  return (
    <div
      className={`hero-carousel ${focused !== null ? 'is-active' : ''}`}
      onMouseLeave={() => setFocused(null)}
    >
      <div className="hero-carousel__stage">
        <div
          className={`hero-carousel__ring ${focused !== null ? 'is-paused' : ''}`}
          style={{ '--carousel-radius': `${radius}px` } as React.CSSProperties}
        >
          {items.map((game, i) => (
            <Link
              key={game.slug}
              to={`/play/${game.slug}`}
              className={`hero-carousel__card ${focused === i ? 'is-focused' : ''}`}
              style={
                {
                  '--angle': `${i * step}deg`,
                  '--radius': `${radius}px`,
                } as React.CSSProperties
              }
              onMouseEnter={() => setFocused(i)}
              onFocus={() => setFocused(i)}
              onBlur={() => setFocused(null)}
            >
              <img src={game.thumbnail} alt={game.name} loading="lazy" />
              <span className="hero-carousel__name">{game.name}</span>
            </Link>
          ))}
        </div>
        <div className="hero-carousel__floor" />
      </div>
    </div>
  )
}
