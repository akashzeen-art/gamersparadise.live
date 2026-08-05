import { CATEGORIES, type Category, type Game } from '../data/games'
import GameCard from './GameCard'
import './GameLibrary.css'

type GameLibraryProps = {
  games: Game[]
  category: Category
  onCategory: (c: Category) => void
  onPlay: (game: Game) => void
}

export default function GameLibrary({
  games,
  category,
  onCategory,
  onPlay,
}: GameLibraryProps) {
  return (
    <section className="library" id="library">
      <div className="library__head">
        <div>
          <p className="library__eyebrow">Game Library</p>
          <h2 className="library__title">Explore the cosmos</h2>
        </div>
        <p className="library__count">Shuffled for discovery</p>
      </div>

      <div className="library__cats" role="tablist" aria-label="Categories">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={category === c}
            className={`library__cat ${category === c ? 'is-active' : ''}`}
            onClick={() => onCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {games.length === 0 ? (
        <p className="library__empty">No games match your search. Try another keyword.</p>
      ) : (
        <div className="library__grid">
          {games.map((game) => (
            <GameCard key={game.slug} game={game} onPlay={onPlay} />
          ))}
        </div>
      )}
    </section>
  )
}
