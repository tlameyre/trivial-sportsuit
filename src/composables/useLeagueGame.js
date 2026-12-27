import { computed, onMounted, onUnmounted } from 'vue'
import { useGameStore } from '../store/gameStore.js'
import { LEAGUES } from '../data/leagues.js'
import { getLeagueClubs } from '../utils/leagueClubs.js'
import { matchClubs } from '../utils/matchClub.js'

const TICK_MS = 250

// `mock` replaces the stored game, for the /dev previews.
export function useLeagueGame(leagueId, mock) {
  const store = useGameStore()
  const league = LEAGUES.find((item) => item.id === leagueId)
  const clubs = getLeagueClubs(leagueId)

  if (!mock && !store.games[leagueId]) store.startGame(leagueId)
  const game = computed(() => mock ?? store.games[leagueId])
  const found = computed(() => new Set(game.value.found))

  // Returns true when the text names a club, found before or not, so the input can be cleared.
  function submit(text) {
    if (game.value.over) return false
    const matches = matchClubs(text, clubs)
    for (const id of matches) {
      if (!found.value.has(id)) game.value.found.push(id)
    }
    if (game.value.found.length === clubs.length) game.value.over = true
    return matches.length > 0
  }

  function abandon() {
    game.value.over = true
  }

  function restart() {
    store.startGame(leagueId)
  }

  let timer
  let lastTick
  onMounted(() => {
    if (mock) return
    lastTick = Date.now()
    timer = setInterval(() => {
      const now = Date.now()
      if (!game.value.over) game.value.elapsed += now - lastTick
      lastTick = now
    }, TICK_MS)
  })
  onUnmounted(() => clearInterval(timer))

  return { league, clubs, game, found, submit, abandon, restart }
}
