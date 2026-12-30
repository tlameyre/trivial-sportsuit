<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCareerGame } from '../composables/useCareerGame.js'
import AppIcon from '../components/AppIcon.vue'
import CareerProgress from '../components/CareerProgress.vue'
import CareerResult from '../components/CareerResult.vue'
import CareerTimeline from '../components/CareerTimeline.vue'
import GuessInput from '../components/GuessInput.vue'
import HeroCard from '../components/HeroCard.vue'
import MysteryCard from '../components/MysteryCard.vue'
import NotchDivider from '../components/NotchDivider.vue'
import PlayerProfile from '../components/PlayerProfile.vue'
import PlayerReveal from '../components/PlayerReveal.vue'
import RoundButton from '../components/RoundButton.vue'
import ScoreBoard from '../components/ScoreBoard.vue'

const props = defineProps({
  mock: { type: Object, default: null },
})

const router = useRouter()
const { game, round, player, quota, results, submit, reveal, pass, next, abandon, restart } = useCareerGame(props.mock)

const foundCount = computed(() => results.value.filter((result) => result.outcome === 'found').length)
const hintCount = computed(() => results.value.reduce((total, result) => total + result.hints.length, 0))
const isLast = computed(() => game.value.index === game.value.rounds.length - 1)

const goHome = () => router.push({ name: 'home' })
const goSettings = () => router.push({ name: 'career' })

function replay() {
  restart()
  // A /dev preview shows its mock, so the new series is played on the real page
  if (props.mock) router.push({ name: 'career-game' })
}
</script>

<template>
  <main class="career-game league--career">
    <div class="career-game__panel">
      <header class="career-game__header">
        <div class="career-game__bar" :class="{ 'career-game__bar--centered': game.over }">
          <RoundButton v-if="!game.over" icon="home" label="Accueil" @click="goHome" />
          <h1 class="career-game__title">Parcours mystère</h1>
          <RoundButton v-if="!game.over" icon="flag" label="Abandonner" variant="accent" @click="abandon" />
        </div>

        <HeroCard v-if="game.over" class="career-game__result">
          <h2 class="career-game__whistle">Coup de sifflet final</h2>
          <ScoreBoard noun="joueur" :found="foundCount" :total="results.length" :elapsed="game.elapsed" />
          <p class="career-game__hint-count">{{ hintCount }} indice{{ hintCount > 1 ? 's' : '' }} utilisé{{ hintCount > 1 ? 's' : '' }}</p>
          <div class="career-game__actions">
            <button type="button" class="career-game__primary" @click="replay">Rejouer</button>
            <RoundButton icon="home" label="Accueil" @click="goHome" />
          </div>
          <button type="button" class="career-game__secondary" @click="goSettings">Changer les réglages</button>
        </HeroCard>

        <template v-else>
          <CareerProgress :rounds="game.rounds" :index="game.index" :elapsed="game.elapsed" />
          <template v-if="round.outcome">
            <PlayerReveal :player="player" :found="round.outcome === 'found'" />
            <button type="button" class="career-game__primary" @click="next">{{ isLast ? 'Voir le résultat' : 'Joueur suivant' }}</button>
          </template>
          <template v-else>
            <MysteryCard :player="player" :hints="round.hints" :quota="quota" @reveal="reveal" />
            <GuessInput :key="game.index" :submit="submit" noun="joueur" />
            <button type="button" class="career-game__pass" @click="pass">
              Passer ce joueur
              <AppIcon name="forward-step" :size="16" />
            </button>
          </template>
        </template>
      </header>
    </div>

    <NotchDivider class="career-game__notch" />
    <!-- Keyed so that each player's career starts scrolled to the top -->
    <section :key="game.over ? 'result' : game.index" class="career-game__sheet">
      <template v-if="game.over">
        <h2 class="career-game__heading">Les {{ results.length }} joueurs</h2>
        <CareerResult :results="results" />
      </template>
      <PlayerProfile v-else-if="round.outcome" :player="player" />
      <template v-else>
        <h2 class="career-game__heading">Son parcours</h2>
        <CareerTimeline :clubs="player.clubs" />
      </template>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.career-game {
  display: flex;
  flex-direction: column;
  // On mobile the page fits the screen and only the career scrolls
  height: 100dvh;

  &__header {
    display: flex;
    flex-direction: column;
    gap: $space-md;
    padding: calc(#{$space-lg} + env(safe-area-inset-top)) $space-xl $space-sm;
  }

  &__bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: $space-sm;
    min-height: $control;

    &--centered {
      justify-content: center;
    }
  }

  &__title {
    color: $white;
    @include title($title-sm);
    text-align: center;
  }

  &__result {
    gap: $space-xl;
    padding: $space-xl;
  }

  &__whistle,
  &__hint-count {
    text-align: center;
  }

  &__whistle {
    @include title($title-md);
  }

  &__hint-count {
    @include text($text-sm, 700);
  }

  &__actions {
    display: flex;
    gap: 10px;
  }

  &__primary {
    flex: 1;
    min-height: $control;
    border-radius: $radius-pill;
    background: $white;
    color: $navy;
    @include title($title-sm);
  }

  &__pass,
  &__secondary {
    min-height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: $space-sm;
    border: 2px solid $white;
    border-radius: $radius-pill;
    color: $white;
    @include text($text-sm, 700);
  }

  // Keeps a few rows reachable on very short screens, where the page scrolls instead
  &__sheet {
    position: relative;
    flex: 1;
    min-height: 160px;
    display: flex;
    flex-direction: column;
    gap: $space-md;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: $space-sm $space-xl calc(#{$space-xxl} + env(safe-area-inset-bottom));
    background: $white;

    > * {
      flex: none;
    }
  }

  &__heading {
    @include title($title-md);
  }
}

@media (min-width: $bp-laptop) {
  .career-game {
    display: grid;
    grid-template-columns: minmax(380px, 1fr) 2fr;
    align-items: start;
    align-content: start;
    height: auto;
    min-height: 100dvh;
    column-gap: $space-xxl;
    padding: $space-xxl;

    &__panel {
      position: sticky;
      top: $space-xxl;
    }

    &__header {
      padding: 0;
    }

    &__notch {
      display: none;
    }

    &__sheet {
      overflow: visible;
      padding: $space-xl;
      border-radius: $radius-xl;
    }
  }
}
</style>
