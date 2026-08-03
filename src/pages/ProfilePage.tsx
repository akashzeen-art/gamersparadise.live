import { useState } from 'react'
import AIProfile from '../components/AIProfile'
import Footer from '../components/Footer'
import Header from '../components/Header'
import type { Game } from '../data/games'
import { markPlayed } from '../lib/recommend'
import './ProfilePage.css'

export default function ProfilePage() {
  const [search, setSearch] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  const onPlay = (game: Game) => {
    markPlayed(game.slug)
    setRefreshKey((k) => k + 1)
  }

  return (
    <div className="profile-page">
      <Header search={search} onSearch={setSearch} homeAnchors />
      <main className="profile-page__main">
        <AIProfile
          onPlay={onPlay}
          refreshKey={refreshKey}
          onMoodChange={() => setRefreshKey((k) => k + 1)}
        />
      </main>
      <Footer />
    </div>
  )
}
