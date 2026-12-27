import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

const STORAGE_KEY = 'trivial-sportsuit:games'

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {}
  } catch {
    return {}
  }
}

export const useGameStore = defineStore('game', () => {
  // One game per league id: { found: number[], elapsed: ms, over: boolean }
  const games = ref(load())

  function startGame(leagueId) {
    games.value[leagueId] = { found: [], elapsed: 0, over: false }
  }

  watch(games, (value) => localStorage.setItem(STORAGE_KEY, JSON.stringify(value)), { deep: true })

  return { games, startGame }
})
