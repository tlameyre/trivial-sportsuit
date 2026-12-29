<script setup>
import { ref } from 'vue'
import { LEAGUES } from '../data/leagues.js'
import { SPORTS } from '../data/sports.js'
import { getLeagueEntries } from '../utils/leagueEntries.js'
import LeagueGameView from './LeagueGameView.vue'

const views = [
  { label: 'Accueil', to: '/' },
  { label: 'Trouve-les tous', to: '/trouve-les-tous' },
  ...SPORTS.map((sport) => ({ label: sport.name, to: `/trouve-les-tous/${sport.id}` })),
  ...LEAGUES.map((league) => ({ label: `Partie ${league.name}`, to: `/league/${league.id}` })),
]

const preview = ref(null)

function openEnd(leagueId) {
  const found = getLeagueEntries(leagueId).slice(0, 13).map((entry) => entry.id)
  preview.value = { id: leagueId, mock: { found, elapsed: 252_000, over: true } }
}
</script>

<template>
  <main class="dev">
    <h2 class="dev__heading">Vues</h2>
    <RouterLink v-for="view in views" :key="view.to" class="dev__item" :to="view.to">{{ view.label }}</RouterLink>

    <h2 class="dev__heading">Aperçus de fin</h2>
    <button v-for="league in LEAGUES" :key="league.id" type="button" class="dev__item" @click="openEnd(league.id)">
      Fin {{ league.name }}
    </button>

    <div v-if="preview" class="dev__preview">
      <LeagueGameView :key="preview.id" :id="preview.id" :mock="preview.mock" />
      <button type="button" class="dev__close-preview" @click="preview = null">Fermer</button>
    </div>
  </main>
</template>

<style lang="scss" scoped>
.dev {
  display: flex;
  flex-direction: column;
  gap: $space-sm;
  padding: $space-xl;

  &__heading {
    color: $white;
    @include title($title-md);
  }

  &__item {
    padding: $space-md;
    border-radius: $radius-pill;
    background: $white;
    color: $ink;
    text-align: center;
    @include text($text-md, 700);
  }

  &__preview {
    position: fixed;
    inset: 0;
    z-index: 3;
    overflow-y: auto;
    background: $ink;
  }

  &__close-preview {
    position: fixed;
    right: $space-lg;
    bottom: $space-lg;
    z-index: 4;
    padding: $space-md $space-xl;
    border-radius: $radius-pill;
    background: $lime;
    @include text($text-md, 700);
  }
}
</style>
