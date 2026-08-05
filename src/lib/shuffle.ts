import type { Game } from '../data/games'

/** Fisher-Yates shuffle — stable per session seed optional */
export function shuffleGames<T>(items: T[]): T[] {
  const list = [...items]
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[list[i], list[j]] = [list[j], list[i]]
  }
  return list
}

export function pickCarouselGames(games: Game[], count = 14): Game[] {
  return shuffleGames(games).slice(0, count)
}
