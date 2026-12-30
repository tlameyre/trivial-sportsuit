<script setup>
import { ref } from 'vue'
import { LEAGUES } from '../data/leagues.js'
import { SPORTS } from '../data/sports.js'
import { getLeagueEntries } from '../utils/leagueEntries.js'
import { PLAYERS } from '../data/players.js'
import { DEFAULT_SETTINGS } from '../utils/careerSettings.js'
import CareerGameView from './CareerGameView.vue'
import LeagueGameView from './LeagueGameView.vue'

const views = [
  { label: 'Accueil', to: '/' },
  { label: 'Parcours mystère · réglages', to: '/parcours' },
  { label: 'Parcours mystère · partie', to: '/parcours/partie' },
  { label: 'Trouve-les tous', to: '/trouve-les-tous' },
  ...SPORTS.map((sport) => ({ label: sport.name, to: `/trouve-les-tous/${sport.id}` })),
  ...LEAGUES.map((league) => ({ label: `Partie ${league.name}`, to: `/league/${league.id}` })),
]

const preview = ref(null)

const careerPreview = ref(null)

function openCareer(state) {
  const outcomes = ['found', 'passed', 'found']
  const rounds = PLAYERS.slice(0, 10).map(({ id }, position) => ({
    id,
    hints: position === 1 ? ['nationality', 'position'] : [],
    outcome: state === 'end' ? (outcomes[position] ?? 'found') : (outcomes.slice(0, 2)[position] ?? null),
  }))
  if (state === 'found' || state === 'passed') rounds[2].outcome = state
  careerPreview.value = { key: state, mock: { settings: DEFAULT_SETTINGS, rounds, index: state === 'end' ? 9 : 2, elapsed: 84_000, over: state === 'end' } }
}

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

    <h2 class="dev__heading">Aperçus Parcours mystère</h2>
    <button type="button" class="dev__item" @click="openCareer('found')">Joueur trouvé</button>
    <button type="button" class="dev__item" @click="openCareer('passed')">Joueur passé</button>
    <button type="button" class="dev__item" @click="openCareer('end')">Fin de série</button>

    <div v-if="careerPreview" class="dev__preview">
      <CareerGameView :key="careerPreview.key" :mock="careerPreview.mock" />
      <button type="button" class="dev__close-preview" @click="careerPreview = null">Fermer</button>
    </div>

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
    background: $red;
    color: $white;
    @include text($text-md, 700);
  }
}
</style>
