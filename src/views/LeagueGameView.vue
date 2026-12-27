<script setup>
import { useRouter } from 'vue-router'
import { useLeagueGame } from '../composables/useLeagueGame.js'
import ClubTable from '../components/ClubTable.vue'
import GuessInput from '../components/GuessInput.vue'
import HeroCard from '../components/HeroCard.vue'
import LeagueBadge from '../components/LeagueBadge.vue'
import NotchDivider from '../components/NotchDivider.vue'
import RoundButton from '../components/RoundButton.vue'
import ScoreBoard from '../components/ScoreBoard.vue'

const props = defineProps({
  id: { type: String, required: true },
  mock: { type: Object, default: null },
})

const router = useRouter()
const { league, clubs, game, found, submit, abandon, restart } = useLeagueGame(props.id, props.mock)

const goHome = () => router.push({ name: 'home' })
</script>

<template>
  <main class="league-game" :class="[`league--${id}`, { 'league-game--over': game.over }]">
    <header class="league-game__header">
      <div v-if="game.over" class="league-game__bar league-game__bar--centered">
        <h1 class="league-game__name">{{ league.name }}</h1>
      </div>
      <div v-else class="league-game__bar">
        <RoundButton icon="home" label="Accueil" @click="goHome" />
        <span class="league-game__status">Partie en cours</span>
        <RoundButton icon="flag" label="Abandonner" variant="accent" @click="abandon" />
      </div>

      <HeroCard v-if="game.over" class="league-game__result">
        <h2 class="league-game__whistle">Coup de sifflet final</h2>
        <ScoreBoard :found="found.size" :total="clubs.length" :elapsed="game.elapsed" />
        <div class="league-game__actions">
          <button type="button" class="league-game__replay" @click="restart">Rejouer</button>
          <RoundButton icon="home" label="Accueil" @click="goHome" />
        </div>
      </HeroCard>
      <HeroCard v-else class="league-game__hero">
        <div class="league-game__identity">
          <h1 class="league-game__title">{{ league.name }}</h1>
          <LeagueBadge class="league-game__badge" :league="league" />
        </div>
        <ScoreBoard :found="found.size" :total="clubs.length" :elapsed="game.elapsed" />
      </HeroCard>
    </header>

    <div v-if="!game.over" class="league-game__input">
      <GuessInput :submit="submit" />
    </div>

    <NotchDivider class="league-game__notch" />
    <section class="league-game__sheet" aria-label="Classement">
      <h2 class="league-game__ranking">Classement</h2>
      <ClubTable :clubs="clubs" :found="found" :over="game.over" />
    </section>
  </main>
</template>

<style lang="scss" scoped>
.league-game {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;

  &__header {
    display: flex;
    flex-direction: column;
    gap: $space-lg;
    padding: calc(#{$space-xl} + env(safe-area-inset-top)) $space-xl 14px;
    background: $ink;
  }

  // The final score stays on screen while the table scrolls
  &--over &__header {
    position: sticky;
    top: 0;
    z-index: 2;
    padding-bottom: 0;
  }

  &--over &__notch {
    margin-top: 14px;
  }

  &__bar {
    display: flex;
    align-items: center;
    justify-content: space-between;

    &--centered {
      justify-content: center;
    }
  }

  &__status {
    color: $white;
    @include text($text-lg, 700);
  }

  &__name {
    color: $white;
    @include title($title-md);
  }

  &__hero {
    justify-content: space-between;
    gap: $space-xxl;
    min-height: 232px;
    padding: 18px;
  }

  &__identity {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: $space-md;
  }

  &__title {
    min-width: 0;
    @include title($title-lg);
  }

  &__result {
    gap: $space-xxl;
    padding: $space-xl;
  }

  &__whistle {
    text-align: center;
    @include title($title-md);
  }

  &__actions {
    display: flex;
    gap: 10px;
  }

  &__replay {
    flex: 1;
    height: $control;
    border-radius: $radius-pill;
    background: var(--league-pill);
    color: var(--league-pill-fg);
    @include title($title-sm);
  }

  // Sticks on mobile so typing stays possible further down the table
  &__input {
    position: sticky;
    top: 0;
    z-index: 2;
    padding: env(safe-area-inset-top) $space-xl $space-xxs;
    background: $ink;
  }

  &__notch {
    background: $ink;
  }

  // Only shown as a heading on desktop
  &__ranking {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }

  &__sheet {
    flex: 1;
    padding: $space-sm $space-xl $space-xxl;
    background: $white;
  }

}

@media (min-width: $bp-laptop) {
  .league-game {
    display: grid;
    grid-template-columns: minmax(380px, 1fr) 2fr;
    grid-template-rows: auto 1fr;
    align-content: start;
    column-gap: $space-xxl;
    padding: $space-xxl;

    &__header,
    &--over &__header {
      grid-column: 1;
      grid-row: 1;
      position: static;
      gap: $space-xl;
      padding: 0;
    }

    &__hero {
      --badge-size: 72px;
      min-height: 330px;
      padding: $space-xxl;
    }

    &__title {
      @include title($title-xxl);
    }

    &__input {
      grid-column: 1;
      grid-row: 2;
      align-self: start;
      top: $space-xxl;
      padding: $space-xl 0 0;
    }

    &__notch {
      display: none;
    }

    &__sheet {
      grid-column: 2;
      grid-row: 1 / span 2;
      padding: $space-md * 2;
      border-radius: $radius-xl;
    }

    &__ranking {
      position: static;
      width: auto;
      height: auto;
      clip-path: none;
      margin-bottom: 18px;
      @include title(26px);
    }
  }
}
</style>
