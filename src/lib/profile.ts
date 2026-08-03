import { GAMES, type Game } from '../data/games'
import {
  MOODS,
  getPlayedSlugs,
  getSavedMood,
  getSavedPrompt,
  recommendForYou,
  type Mood,
} from './recommend'

const PROFILE_KEY = 'gameopedia-profile'

export type PlayerProfile = {
  name: string
  updatedAt: number
}

export type GenreAffinity = {
  genre: string
  score: number
  percent: number
}

export type AIProfileInsight = {
  profile: PlayerProfile
  archetype: string
  tagline: string
  insight: string
  confidence: number
  mood: Mood | null
  moodLabel: string
  plays: number
  recent: Game[]
  affinities: GenreAffinity[]
  nextPick: Game | null
  nextReason: string
}

const ARCHETYPES: Record<string, { title: string; tagline: string }> = {
  racing: { title: 'Velocity Pilot', tagline: 'Speed is your native language' },
  action: { title: 'Pulse Striker', tagline: 'You chase intensity and impact' },
  runner: { title: 'Trail Blazer', tagline: 'Momentum keeps you locked in' },
  puzzle: { title: 'Pattern Architect', tagline: 'Clarity and logic drive your play' },
  sports: { title: 'Arena Ace', tagline: 'Competition keeps you sharp' },
  space: { title: 'Orbit Commander', tagline: 'Cosmic arenas call your name' },
  adventure: { title: 'Quest Wanderer', tagline: 'Story and exploration pull you in' },
  cartoon: { title: 'Character Collector', tagline: 'Familiar worlds keep you smiling' },
  arcade: { title: 'Arcade Nomad', tagline: 'Quick sessions, high replay energy' },
  default: { title: 'Cosmic Explorer', tagline: 'Still mapping your perfect play style' },
}

export function getProfile(): PlayerProfile {
  try {
    const raw = localStorage.getItem(PROFILE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as PlayerProfile
      if (parsed?.name) return parsed
    }
  } catch {
    /* ignore */
  }
  return { name: 'Player One', updatedAt: Date.now() }
}

export function saveProfile(name: string): PlayerProfile {
  const next: PlayerProfile = {
    name: name.trim().slice(0, 24) || 'Player One',
    updatedAt: Date.now(),
  }
  localStorage.setItem(PROFILE_KEY, JSON.stringify(next))
  return next
}

function genreCounts(played: string[]): Map<string, number> {
  const counts = new Map<string, number>()
  played.slice(0, 20).forEach((slug, index) => {
    const game = GAMES.find((g) => g.slug === slug)
    if (!game) return
    const weight = Math.max(1, 12 - index)
    for (const cat of game.categories) {
      counts.set(cat, (counts.get(cat) || 0) + weight)
    }
  })
  return counts
}

export function buildAIProfileInsight(): AIProfileInsight {
  const profile = getProfile()
  const played = getPlayedSlugs()
  const mood = getSavedMood()
  const prompt = getSavedPrompt()
  const counts = genreCounts(played)
  const total = [...counts.values()].reduce((a, b) => a + b, 0) || 1

  const affinities: GenreAffinity[] = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([genre, score]) => ({
      genre,
      score,
      percent: Math.round((score / total) * 100),
    }))

  const topGenre = affinities[0]?.genre.toLowerCase() || 'default'
  const arch = ARCHETYPES[topGenre] || ARCHETYPES.default

  const moodMeta = mood ? MOODS.find((m) => m.id === mood) : null
  const recent = played
    .slice(0, 6)
    .map((slug) => GAMES.find((g) => g.slug === slug))
    .filter(Boolean) as Game[]

  const picks = recommendForYou(1)
  const nextPick = picks[0]?.game || null
  const nextReason = picks[0]?.reason || 'Fresh discovery from the library'

  let confidence = 28
  confidence += Math.min(40, played.length * 4)
  if (mood) confidence += 12
  if (prompt) confidence += 8
  if (affinities.length >= 3) confidence += 8
  confidence = Math.min(96, confidence)

  let insight = 'Play a few games and set a mood — the AI will shape your profile from real taste signals.'
  if (played.length && moodMeta) {
    insight = `You lean toward ${affinities[0]?.genre || 'mixed'} sessions with a ${moodMeta.label.toLowerCase()} mood. Recent plays show a clear pattern the recommender can trust.`
  } else if (played.length) {
    insight = `Based on ${played.length} tracked plays, your strongest signal is ${affinities[0]?.genre || 'Arcade'}. Lock a mood to sharpen future picks.`
  } else if (moodMeta) {
    insight = `Mood is set to ${moodMeta.label}, but play history is still thin. Launch a few titles so the profile can calibrate properly.`
  } else if (prompt) {
    insight = `Your last AI request was “${prompt}”. Keep chatting with the recommender to refine this profile.`
  }

  return {
    profile,
    archetype: arch.title,
    tagline: arch.tagline,
    insight,
    confidence,
    mood,
    moodLabel: moodMeta?.label || 'Unset',
    plays: played.length,
    recent,
    affinities,
    nextPick,
    nextReason,
  }
}
