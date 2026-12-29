<script setup>
import { computed } from 'vue'
import { LEAGUES } from '../data/leagues.js'
import { SPORTS } from '../data/sports.js'
import { getLeagueEntries } from '../utils/leagueEntries.js'
import { useGameStore } from '../store/gameStore.js'
import LeagueCard from '../components/LeagueCard.vue'
import NavPage from '../components/NavPage.vue'

const props = defineProps({
  id: { type: String, required: true },
})

const gameStore = useGameStore()
const sport = computed(() => SPORTS.find((item) => item.id === props.id))
const leagues = computed(() => LEAGUES.filter((league) => league.sport === props.id))
</script>

<template>
  <NavPage :title="sport.name" :back="{ name: 'sports' }">
    <li v-for="league in leagues" :key="league.id">
      <!-- Picking a league always starts a new game -->
      <LeagueCard :league="league" :total="getLeagueEntries(league.id).length" @click="gameStore.startGame(league.id)" />
    </li>
  </NavPage>
</template>
