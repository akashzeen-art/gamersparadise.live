import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import AIRecommender from '../components/AIRecommender'
import Footer from '../components/Footer'
import GameLibrary from '../components/GameLibrary'
import Header from '../components/Header'
import Hero from '../components/Hero'
import StatsStrip from '../components/StatsStrip'
import { CATEGORIES, GAMES, type Category, type Game } from '../data/games'
import { shuffleGames } from '../lib/shuffle'
import { markPlayed } from '../lib/recommend'
import './HomePage.css'

export default function HomePage() {
  const [params] = useSearchParams()
  const [search, setSearch] = useState(() => params.get('q') || '')
  const [category, setCategory] = useState<Category>('All')
  const [aiPrompt, setAiPrompt] = useState('')
  const [promptNonce, setPromptNonce] = useState(0)
  const [shuffled] = useState(() => shuffleGames(GAMES))

  useEffect(() => {
    const q = params.get('q')
    if (q) {
      setSearch(q)
      requestAnimationFrame(() => {
        document.getElementById('library')?.scrollIntoView({ behavior: 'smooth' })
      })
    }
  }, [params])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return shuffled.filter((g) => {
      const catOk = category === 'All' || g.categories.includes(category)
      if (!catOk) return false
      if (!q) return true
      return (
        g.name.toLowerCase().includes(q) ||
        g.slug.includes(q) ||
        g.categories.some((c) => c.toLowerCase().includes(q))
      )
    })
  }, [search, category, shuffled])

  const onPlay = (game: Game) => {
    markPlayed(game.slug)
  }

  const onAskAI = (prompt: string) => {
    setAiPrompt(prompt)
    setPromptNonce((n) => n + 1)
  }

  return (
    <div className="home">
      <Header search={search} onSearch={setSearch} />
      <main>
        <Hero />
        <AIRecommender
          onPlay={onPlay}
          externalPrompt={aiPrompt}
          promptNonce={promptNonce}
        />
        <GameLibrary
          games={filtered}
          category={category}
          onCategory={(c) => {
            if (CATEGORIES.includes(c)) setCategory(c)
          }}
          onPlay={onPlay}
        />
        <StatsStrip />
      </main>
      <Footer onAskAI={onAskAI} />
    </div>
  )
}
