import { computed, onMounted, onUnmounted } from 'vue'
import { useGameStore } from '../store/gameStore.js'
import { PLAYERS } from '../data/players.js'
import { playerAliases } from '../utils/careerPlayer.js'
import { DEFAULT_SETTINGS, hintQuota } from '../utils/careerSettings.js'
import { matchEntries, matchTypos } from '../utils/matchEntry.js'

const TICK_MS = 250
const findPlayer = (id) => PLAYERS.find((player) => player.id === id)

// `mock` replaces the stored series, for the /dev previews.
export function useCareerGame(mock) {
  const store = useGameStore()

  const game = computed(() => mock ?? store.career)
  const round = computed(() => game.value.rounds[game.value.index])
  const player = computed(() => findPlayer(round.value.id))
  // Series stored before the settings existed were played with the default ones
  const settings = computed(() => game.value.settings ?? DEFAULT_SETTINGS)
  const quota = computed(() => hintQuota(settings.value))
  const results = computed(() => game.value.rounds.map((item) => ({ ...item, player: findPlayer(item.id) })))

  // Returns true when the text names the player, so the input can be cleared.
  function submit(text, validated) {
    if (game.value.over || round.value.outcome) return false
    const entry = [{ id: player.value.id, aliases: playerAliases(player.value) }]
    const found = matchEntries(text, entry).length > 0 || (validated && matchTypos(text, entry).length > 0)
    if (found) round.value.outcome = 'found'
    return found
  }

  function reveal(hint) {
    if (round.value.hints.length < quota.value && !round.value.hints.includes(hint)) round.value.hints.push(hint)
  }

  function pass() {
    round.value.outcome = 'passed'
  }

  function next() {
    if (game.value.index === game.value.rounds.length - 1) game.value.over = true
    else game.value.index += 1
  }

  function abandon() {
    for (const item of game.value.rounds) item.outcome ??= 'passed'
    game.value.over = true
  }

  let timer
  let lastTick
  onMounted(() => {
    if (mock) return
    lastTick = Date.now()
    timer = setInterval(() => {
      const now = Date.now()
      // The clock only runs while a player is being searched
      if (!game.value.over && !round.value.outcome) game.value.elapsed += now - lastTick
      lastTick = now
    }, TICK_MS)
  })
  onUnmounted(() => clearInterval(timer))

  const restart = () => store.startCareer(settings.value)

  return { game, round, player, quota, results, submit, reveal, pass, next, abandon, restart }
}
