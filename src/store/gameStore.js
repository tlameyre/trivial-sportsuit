import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { PLAYERS } from '../data/players.js'
import { drawPlayers } from '../utils/drawPlayers.js'

const STORAGE_KEY = 'trivial-sportsuit:games'
const CAREER_KEY = 'trivial-sportsuit:career'
const CAREER_ROUNDS = 10

function load(key) {
  try {
    return JSON.parse(localStorage.getItem(key))
  } catch {
    return null
  }
}

export const useGameStore = defineStore('game', () => {
  // One game per league id: { found: number[], elapsed: ms, over: boolean }
  const games = ref(load(STORAGE_KEY) ?? {})
  // The current series of the career mode:
  // { rounds: [{ id, hints: string[], outcome: null | 'found' | 'passed' }], index, elapsed: ms, over: boolean }
  const career = ref(load(CAREER_KEY))

  function startGame(leagueId) {
    games.value[leagueId] = { found: [], elapsed: 0, over: false }
  }

  function startCareer() {
    const rounds = drawPlayers(PLAYERS, CAREER_ROUNDS).map(({ id }) => ({ id, hints: [], outcome: null }))
    career.value = { rounds, index: 0, elapsed: 0, over: false }
  }

  const persist = (key) => (value) => localStorage.setItem(key, JSON.stringify(value))
  watch(games, persist(STORAGE_KEY), { deep: true })
  watch(career, persist(CAREER_KEY), { deep: true })

  return { games, career, startGame, startCareer }
})
