import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { GAMES } from '../data/games'
import { pickCarouselGames } from '../lib/shuffle'
import './HeroCarousel.css'

export default function HeroCarousel() {
  const items = useMemo(() => pickCarouselGames(GAMES, 14), [])
  const count = items.length
  const step = 360 / count
  const radius = Math.min(320, 220 + count * 5)

  return (
    <div className="hero-carousel" aria-hidden="true">
      <div className="hero-carousel__stage">
        <div
          className="hero-carousel__ring"
          style={{ '--carousel-radius': `${radius}px` } as React.CSSProperties}
        >
          {items.map((game, i) => (
            <Link
              key={game.slug}
              to={`/play/${game.slug}`}
              className="hero-carousel__card"
              style={{ transform: `rotateY(${i * step}deg) translateZ(${radius}px)` }}
              tabIndex={-1}
            >
              <img src={game.thumbnail} alt="" loading="lazy" />
            </Link>
          ))}
        </div>
        <div className="hero-carousel__floor" />
      </div>
    </div>
  )
}
