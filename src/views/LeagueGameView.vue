<script setup>
import { useRouter } from 'vue-router'
import { useLeagueGame } from '../composables/useLeagueGame.js'
import EntryTable from '../components/EntryTable.vue'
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
const { league, entries, game, found, submit, abandon, restart } = useLeagueGame(props.id, props.mock)

const goHome = () => router.push({ name: 'home' })
</script>

<template>
  <main class="league-game" :class="[`league--${id}`, { 'league-game--over': game.over }]">
    <div class="league-game__panel">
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
          <ScoreBoard :noun="league.noun" :feminine="league.feminine" :found="found.size" :total="entries.length" :elapsed="game.elapsed" />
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
          <ScoreBoard :noun="league.noun" :feminine="league.feminine" :found="found.size" :total="entries.length" :elapsed="game.elapsed" />
        </HeroCard>
      </header>

      <div v-if="!game.over" class="league-game__input">
        <GuessInput :submit="submit" :noun="league.noun" :feminine="league.feminine" />
      </div>
    </div>

    <NotchDivider class="league-game__notch" />
    <section class="league-game__sheet" aria-label="Classement">
      <h2 class="league-game__ranking">Classement</h2>
      <EntryTable :entries="entries" :noun="league.noun" :found="found" :over="game.over" />
    </section>
  </main>
</template>

<style lang="scss" scoped>
.league-game {
  display: flex;
  flex-direction: column;
  // On mobile the page fits the screen and only the ranking scrolls
  height: 100dvh;

  &__header {
    display: flex;
    flex-direction: column;
    gap: $space-lg;
    padding: calc(#{$space-xl} + env(safe-area-inset-top)) $space-xl 14px;
    background: $ink;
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
    @include league-title($title-md);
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
    @include league-title($title-lg);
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

  &__input {
    padding: 0 $space-xl $space-xxs;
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

  // Keeps a few rows reachable on very short screens, where the page scrolls instead
  &__sheet {
    // Holds the rows' visually hidden texts, which would otherwise make the page scroll
    position: relative;
    flex: 1;
    min-height: 160px;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: $space-sm $space-xl calc(#{$space-xxl} + env(safe-area-inset-bottom));
    background: $white;
  }

}

@media (min-width: $bp-laptop) {
  .league-game {
    display: grid;
    grid-template-columns: minmax(380px, 1fr) 2fr;
    align-items: start;
    align-content: start;
    height: auto;
    min-height: 100dvh;
    column-gap: $space-xxl;
    padding: $space-xxl;

    // Score and input stay in view while the ranking scrolls
    &__panel {
      display: flex;
      flex-direction: column;
      position: sticky;
      top: $space-xxl;
    }

    &__header {
      gap: $space-xl;
      padding: 0;
    }

    &__hero {
      --badge-size: 72px;
      min-height: 330px;
      padding: $space-xxl;
    }

    &__title {
      @include league-title($title-xxl);
    }

    &__input {
      padding: $space-xl 0 0;
    }

    &__notch {
      display: none;
    }

    &__sheet {
      overflow: visible;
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
