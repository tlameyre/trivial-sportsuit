<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { PLAYERS } from '../data/players.js'
import { isResumable, useGameStore } from '../store/gameStore.js'
import { ERA_OPTIONS, HINT_OPTIONS, ROUND_OPTIONS, filterPlayers } from '../utils/careerSettings.js'
import HeroCard from '../components/HeroCard.vue'
import NavPage from '../components/NavPage.vue'
import OptionGroup from '../components/OptionGroup.vue'

const router = useRouter()
const store = useGameStore()

const chosen = ref({ ...store.settings })
const available = computed(() => filterPlayers(PLAYERS, chosen.value.era).length)
const resumable = computed(() => isResumable(store.career))

const play = () => router.push({ name: 'career-game' })

function start() {
  store.startCareer(chosen.value)
  play()
}
</script>

<template>
  <NavPage title="Parcours mystère" :back="{ name: 'home' }">
    <li class="career-setup">
      <button v-if="resumable" type="button" class="career-setup__resume" @click="play">
        Reprendre la série · joueur {{ store.career.index + 1 }} / {{ store.career.rounds.length }}
      </button>
      <HeroCard class="career-setup__card league--career">
        <form class="career-setup__form" @submit.prevent="start">
          <OptionGroup v-model="chosen.era" legend="Époque" :options="ERA_OPTIONS" />
          <OptionGroup v-model="chosen.rounds" legend="Joueurs par série" :options="ROUND_OPTIONS" />
          <OptionGroup v-model="chosen.hints" legend="Indices" :options="HINT_OPTIONS" />
          <p class="career-setup__available">{{ available }} joueurs dans le tirage</p>
          <button type="submit" class="career-setup__start">Lancer la partie</button>
        </form>
      </HeroCard>
    </li>
  </NavPage>
</template>

<style lang="scss" scoped>
.career-setup {
  grid-column: 1 / -1;
  width: 100%;
  max-width: 440px;
  justify-self: center;
  display: flex;
  flex-direction: column;
  gap: 14px;

  &__resume {
    min-height: $control;
    border-radius: $radius-pill;
    background: $white;
    color: $ink;
    @include text($text-sm, 700);
  }

  &__card {
    padding: $space-xl;
  }

  &__form {
    display: flex;
    flex-direction: column;
    gap: $space-xl;
  }

  &__available {
    text-align: center;
    @include text($text-sm, 700);
  }

  &__start {
    min-height: $control;
    border-radius: $radius-pill;
    background: $white;
    color: $navy;
    @include title($title-sm);
  }
}
</style>
