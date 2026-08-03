import { useMemo, useState } from 'react'
import AIRecommender from '../components/AIRecommender'
import Footer from '../components/Footer'
import GameLibrary from '../components/GameLibrary'
import Header from '../components/Header'
import Hero from '../components/Hero'
import { CATEGORIES, GAMES, type Category, type Game } from '../data/games'
import { markPlayed } from '../lib/recommend'
import './HomePage.css'

export default function HomePage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<Category>('All')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return GAMES.filter((g) => {
      const catOk = category === 'All' || g.categories.includes(category)
      if (!catOk) return false
      if (!q) return true
      return (
        g.name.toLowerCase().includes(q) ||
        g.slug.includes(q) ||
        g.categories.some((c) => c.toLowerCase().includes(q))
      )
    })
  }, [search, category])

  const onPlay = (game: Game) => {
    markPlayed(game.slug)
  }

  return (
    <div className="home">
      <Header search={search} onSearch={setSearch} />
      <main>
        <Hero total={GAMES.length} />
        <AIRecommender onPlay={onPlay} />
        <GameLibrary
          games={filtered}
          category={category}
          onCategory={(c) => {
            if (CATEGORIES.includes(c)) setCategory(c)
          }}
          onPlay={onPlay}
        />
      </main>
      <Footer />
    </div>
  )
}
