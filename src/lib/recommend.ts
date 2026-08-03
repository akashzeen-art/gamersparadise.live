import { GAMES, type Game } from '../data/games'

const STORAGE_KEY = 'gameopedia-played'
const PREF_KEY = 'gameopedia-prefs'
const PROMPT_KEY = 'gameopedia-prompt'

export type Mood =
  | 'adrenaline'
  | 'chill'
  | 'brainy'
  | 'cartoon'
  | 'speed'
  | 'space'

export type Recommendation = {
  game: Game
  score: number
  match: number
  reason: string
}

const MOOD_TAGS: Record<Mood, string[]> = {
  adrenaline: ['action', 'runner', 'racing'],
  chill: ['puzzle', 'arcade', 'sports'],
  brainy: ['puzzle', 'arcade'],
  cartoon: ['cartoon', 'adventure'],
  speed: ['racing', 'runner'],
  space: ['space', 'action'],
}

const MOOD_KEYWORDS: Record<Mood, string[]> = {
  adrenaline: ['action', 'fight', 'battle', 'war', 'shoot', 'intense', 'combat', 'attack', 'ninja', 'hero'],
  chill: ['chill', 'casual', 'relax', 'easy', 'calm', 'fun', 'light', 'simple'],
  brainy: ['puzzle', 'brain', 'logic', 'math', 'think', 'smart', 'match', 'reason', 'mind'],
  cartoon: ['cartoon', 'kids', 'funny', 'character', 'tom', 'jerry', 'spongebob', 'barbie', 'disney', 'looney'],
  speed: ['fast', 'race', 'racing', 'speed', 'car', 'rush', 'run', 'dash', 'bike', 'traffic'],
  space: ['space', 'star', 'wars', 'cosmic', 'galaxy', 'rocket', 'plane', 'aircraft', 'x-wing', 'orbit'],
}

export const MOODS: { id: Mood; label: string; blurb: string; icon: string }[] = [
  { id: 'adrenaline', label: 'Adrenaline', blurb: 'Action & combat thrills', icon: '01' },
  { id: 'chill', label: 'Chill', blurb: 'Easy, casual sessions', icon: '02' },
  { id: 'brainy', label: 'Brainy', blurb: 'Puzzles & logic plays', icon: '03' },
  { id: 'cartoon', label: 'Cartoon', blurb: 'Characters you know', icon: '04' },
  { id: 'speed', label: 'Speed', blurb: 'Racing & rush titles', icon: '05' },
  { id: 'space', label: 'Cosmic', blurb: 'Space battles & stars', icon: '06' },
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
  const value = localStorage.getItem(PREF_KEY)
  return value && value in MOOD_TAGS ? (value as Mood) : null
}

export function saveMood(mood: Mood) {
  localStorage.setItem(PREF_KEY, mood)
}

export function getSavedPrompt(): string {
  return localStorage.getItem(PROMPT_KEY) || ''
}

export function savePrompt(prompt: string) {
  localStorage.setItem(PROMPT_KEY, prompt.trim().slice(0, 120))
}

function affinityTags(): string[] {
  const played = getPlayedSlugs()
  const counts = new Map<string, number>()
  for (const slug of played.slice(0, 12)) {
    const game = GAMES.find((g) => g.slug === slug)
    if (!game) continue
    for (const tag of game.tags) {
      counts.set(tag, (counts.get(tag) || 0) + 2)
    }
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([tag]) => tag)
}

function detectMoodFromText(text: string): Mood | null {
  const q = text.toLowerCase()
  let best: Mood | null = null
  let bestScore = 0
  for (const mood of Object.keys(MOOD_KEYWORDS) as Mood[]) {
    let score = 0
    for (const word of MOOD_KEYWORDS[mood]) {
      if (q.includes(word)) score += 1
    }
    if (score > bestScore) {
      bestScore = score
      best = mood
    }
  }
  return bestScore > 0 ? best : null
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 2)
}

function buildReason(parts: string[]): string {
  if (!parts.length) return 'Curated for discovery in your library'
  return parts.slice(0, 2).join(' · ')
}

function scoreAgainst(
  game: Game,
  opts: {
    tags?: string[]
    tokens?: string[]
    mood?: Mood | null
    played: string[]
  },
): Recommendation {
  const { tags = [], tokens = [], mood = null, played } = opts
  let score = 0
  const reasons: string[] = []

  for (const tag of game.tags) {
    if (tags.includes(tag)) {
      score += 4
      reasons.push(`Matches ${tag}`)
    }
  }

  const hay = `${game.name} ${game.slug} ${game.categories.join(' ')}`.toLowerCase()
  for (const token of tokens) {
    if (hay.includes(token)) {
      score += token.length > 4 ? 3.5 : 2.2
      reasons.push(`Related to “${token}”`)
    }
  }

  if (mood && MOOD_TAGS[mood].some((t) => game.tags.includes(t))) {
    score += 2
    if (!reasons.length) reasons.push(`Fits ${mood} mood`)
  }

  const playIndex = played.indexOf(game.slug)
  if (playIndex === 0) score -= 6
  else if (playIndex > 0 && playIndex < 5) score -= 3
  else if (playIndex >= 5) score -= 1
  else score += 0.8

  // slight variety without randomness on every render
  score += ((game.id * 17) % 10) * 0.05

  const match = Math.max(8, Math.min(99, Math.round(42 + score * 7)))
  return {
    game,
    score,
    match,
    reason: buildReason(reasons),
  }
}

function rank(list: Recommendation[], limit: number): Recommendation[] {
  return [...list].sort((a, b) => b.score - a.score || a.game.name.localeCompare(b.game.name)).slice(0, limit)
}

export function recommendByMood(mood: Mood, limit = 8): Recommendation[] {
  const played = getPlayedSlugs()
  const affinity = affinityTags()
  const tags = [...new Set([...MOOD_TAGS[mood], ...affinity])]
  return rank(
    GAMES.map((g) => scoreAgainst(g, { tags, mood, played })),
    limit,
  )
}

export function recommendFromPrompt(prompt: string, limit = 8): Recommendation[] {
  const cleaned = prompt.trim()
  if (!cleaned) return recommendForYou(limit)

  const played = getPlayedSlugs()
  const mood = detectMoodFromText(cleaned)
  const tokens = tokenize(cleaned)
  const tags = mood ? [...MOOD_TAGS[mood], ...affinityTags()] : affinityTags()

  if (mood) saveMood(mood)

  return rank(
    GAMES.map((g) =>
      scoreAgainst(g, {
        tags,
        tokens,
        mood,
        played,
      }),
    ),
    limit,
  )
}

export function recommendSimilar(game: Game, limit = 6): Recommendation[] {
  const played = getPlayedSlugs()
  return rank(
    GAMES.filter((g) => g.slug !== game.slug).map((g) =>
      scoreAgainst(g, {
        tags: game.tags,
        tokens: tokenize(game.name),
        played,
      }),
    ),
    limit,
  )
}

export function recommendForYou(limit = 8): Recommendation[] {
  const played = getPlayedSlugs()
  const mood = getSavedMood()
  const affinity = affinityTags()

  if (mood) return recommendByMood(mood, limit)

  if (affinity.length) {
    return rank(
      GAMES.map((g) =>
        scoreAgainst(g, {
          tags: affinity,
          played,
        }),
      ),
      limit,
    )
  }

  if (played.length) {
    const last = GAMES.find((g) => g.slug === played[0])
    if (last) return recommendSimilar(last, limit)
  }

  // featured starter set — balanced across categories
  const featured = ['star-wars-arcade', 'car-race', 'candyrush', 'spider-man-mysterio-rush-game', 'tom-and-jerry-chasing-jerry', 'aircraft', 'blockit', 'ninjarun']
  const picks = featured
    .map((slug) => GAMES.find((g) => g.slug === slug))
    .filter(Boolean) as Game[]
  const extras = GAMES.filter((g) => !featured.includes(g.slug)).slice(0, Math.max(0, limit - picks.length))
  return [...picks, ...extras].slice(0, limit).map((game, i) => ({
    game,
    score: 10 - i,
    match: 86 - i * 3,
    reason: 'Editor AI starter pick',
  }))
}

export function explainSession(): string {
  const mood = getSavedMood()
  const played = getPlayedSlugs().length
  if (mood && played) return `Learning from your ${mood} taste · ${played} plays tracked`
  if (mood) return `Mood locked to ${mood} · picks refine as you play`
  if (played) return `Personalizing from ${played} recent plays`
  return 'Ready to learn your taste'
}
