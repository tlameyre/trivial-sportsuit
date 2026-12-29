import { computed, onMounted, onUnmounted } from 'vue'
import { useGameStore } from '../store/gameStore.js'
import { LEAGUES } from '../data/leagues.js'
import { getLeagueEntries } from '../utils/leagueEntries.js'
import { matchEntries, matchTypos } from '../utils/matchEntry.js'

const TICK_MS = 250

// `mock` replaces the stored game, for the /dev previews.
export function useLeagueGame(leagueId, mock) {
  const store = useGameStore()
  const league = LEAGUES.find((item) => item.id === leagueId)
  const entries = getLeagueEntries(leagueId)

  if (!mock && !store.games[leagueId]) store.startGame(leagueId)
  const game = computed(() => mock ?? store.games[leagueId])
  const found = computed(() => new Set(game.value.found))

  // Returns true when the text names an entry, found before or not, so the input can be cleared.
  // Typos are only forgiven on a validated text: while typing, "marin" is on its way to "marini".
  function submit(text, validated) {
    if (game.value.over) return false
    let matches = matchEntries(text, entries)
    if (!matches.length && validated && league.acceptsTypos) matches = matchTypos(text, entries)
    for (const id of matches) {
      if (!found.value.has(id)) game.value.found.push(id)
    }
    if (game.value.found.length === entries.length) game.value.over = true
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

  return { league, entries, game, found, submit, abandon, restart }
}
