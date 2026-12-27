<script setup>
import { LEAGUES } from '../data/leagues.js'
import { CLUBS } from '../data/clubs.js'
import { useGameStore } from '../store/gameStore.js'
import LeagueCard from '../components/LeagueCard.vue'

const gameStore = useGameStore()
</script>

<template>
  <main class="home">
    <header class="home__header">
      <span class="home__mark" aria-hidden="true">TS</span>
      <h1 class="home__title">Trivial Sportsuit</h1>
    </header>
    <ul class="home__leagues">
      <li v-for="league in LEAGUES" :key="league.id">
        <!-- Picking a league always starts a new game -->
        <LeagueCard :league="league" :total="CLUBS[league.id].length" @click="gameStore.startGame(league.id)" />
      </li>
    </ul>
  </main>
</template>

<style lang="scss" scoped>
.home {
  max-width: 480px;
  margin: 0 auto;
  padding: calc(#{$space-xl} + env(safe-area-inset-top)) $space-xl $space-xxl;

  &__header {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: $space-xl;
  }

  &__mark {
    width: $control;
    height: $control;
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: $lime;
    color: $ink;
    @include title($text-lg);
  }

  &__title {
    color: $white;
    @include title($title-md);
  }

  &__leagues {
    display: grid;
    gap: 14px;
  }
}

@media (min-width: $bp-laptop) {
  .home {
    max-width: 1080px;

    // 2, 2, then 1 across the full width
    &__leagues {
      grid-template-columns: repeat(2, 1fr);

      li:last-child {
        grid-column: 1 / -1;
      }
    }
  }
}
</style>
