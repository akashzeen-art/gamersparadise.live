import { GAMES, type Game } from '../data/games'

const STORAGE_KEY = 'gameopedia-played'
const PREF_KEY = 'gameopedia-prefs'

export type Mood =
  | 'adrenaline'
  | 'chill'
  | 'brainy'
  | 'cartoon'
  | 'speed'
  | 'space'

const MOOD_TAGS: Record<Mood, string[]> = {
  adrenaline: ['action', 'runner', 'racing'],
  chill: ['puzzle', 'arcade', 'sports'],
  brainy: ['puzzle', 'arcade'],
  cartoon: ['cartoon', 'adventure'],
  speed: ['racing', 'runner'],
  space: ['space', 'action'],
}

export const MOODS: { id: Mood; label: string; blurb: string }[] = [
  { id: 'adrenaline', label: 'Adrenaline', blurb: 'Action & combat thrills' },
  { id: 'chill', label: 'Chill', blurb: 'Easy, casual play' },
  { id: 'brainy', label: 'Brainy', blurb: 'Puzzles & logic' },
  { id: 'cartoon', label: 'Cartoon', blurb: 'Characters you love' },
  { id: 'speed', label: 'Speed', blurb: 'Racing & rushing' },
  { id: 'space', label: 'Cosmic', blurb: 'Space battles & stars' },
]

export function getPlayedSlugs(): string[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  } catch {
    return []
  }
}

export function markPlayed(slug: string) {
  const list = getPlayedSlugs().filter((s) => s !== slug)
  list.unshift(slug)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 40)))
}

export function getSavedMood(): Mood | null {
  return (localStorage.getItem(PREF_KEY) as Mood | null) || null
}

export function saveMood(mood: Mood) {
  localStorage.setItem(PREF_KEY, mood)
}

function scoreGame(game: Game, tags: string[], played: string[]): number {
  let score = 0
  for (const tag of game.tags) {
    if (tags.includes(tag)) score += 3
  }
  if (played.includes(game.slug)) score -= 4
  // light popularity wobble from id for variety
  score += (game.id % 7) * 0.1
  return score
}

export function recommendByMood(mood: Mood, limit = 8): Game[] {
  const tags = MOOD_TAGS[mood]
  const played = getPlayedSlugs()
  return [...GAMES]
    .map((g) => ({ g, s: scoreGame(g, tags, played) }))
    .sort((a, b) => b.s - a.s)
    .slice(0, limit)
    .map((x) => x.g)
}

export function recommendSimilar(game: Game, limit = 6): Game[] {
  const played = getPlayedSlugs()
  return [...GAMES]
    .filter((g) => g.slug !== game.slug)
    .map((g) => ({ g, s: scoreGame(g, game.tags, played) }))
    .sort((a, b) => b.s - a.s)
    .slice(0, limit)
    .map((x) => x.g)
}

export function recommendForYou(limit = 8): Game[] {
  const mood = getSavedMood()
  if (mood) return recommendByMood(mood, limit)
  const played = getPlayedSlugs()
  if (played.length) {
    const last = GAMES.find((g) => g.slug === played[0])
    if (last) return recommendSimilar(last, limit)
  }
  return [...GAMES].sort(() => Math.random() - 0.5).slice(0, limit)
}
