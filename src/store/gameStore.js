import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { PLAYERS } from '../data/players.js'
import { DEFAULT_SETTINGS, filterPlayers } from '../utils/careerSettings.js'
import { drawPlayers } from '../utils/drawPlayers.js'

const STORAGE_KEY = 'trivial-sportsuit:games'
const CAREER_KEY = 'trivial-sportsuit:career'
const SETTINGS_KEY = 'trivial-sportsuit:career-settings'

function load(key) {
  try {
    return JSON.parse(localStorage.getItem(key))
  } catch {
    return null
  }
}

// Only a series still being played is resumed, as long as its players are all in the data
export const isResumable = (career) =>
  Boolean(career) && !career.over && career.rounds.every((round) => PLAYERS.some((player) => player.id === round.id))

export const useGameStore = defineStore('game', () => {
  // One game per league id: { found: number[], elapsed: ms, over: boolean }
  const games = ref(load(STORAGE_KEY) ?? {})
  // The current series of the career mode:
  // { settings, rounds: [{ id, hints: string[], outcome: null | 'found' | 'passed' }], index, elapsed: ms, over: boolean }
  const career = ref(load(CAREER_KEY))
  // The settings last played, offered again on the setup screen: { era, rounds, hints }
  const settings = ref({ ...DEFAULT_SETTINGS, ...load(SETTINGS_KEY) })

  function startGame(leagueId) {
    games.value[leagueId] = { found: [], elapsed: 0, over: false }
  }

  function startCareer(chosen = settings.value) {
    settings.value = { ...chosen }
    // Two series in a row never share a player
    const previous = career.value?.rounds.map((round) => round.id)
    const pool = filterPlayers(PLAYERS, chosen.era)
    const rounds = drawPlayers(pool, chosen.rounds, previous).map(({ id }) => ({ id, hints: [], outcome: null }))
    career.value = { settings: { ...chosen }, rounds, index: 0, elapsed: 0, over: false }
  }

  const persist = (key) => (value) => localStorage.setItem(key, JSON.stringify(value))
  watch(games, persist(STORAGE_KEY), { deep: true })
  watch(career, persist(CAREER_KEY), { deep: true })
  watch(settings, persist(SETTINGS_KEY))

  return { games, career, settings, startGame, startCareer }
})
