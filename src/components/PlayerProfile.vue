<script setup>
import { computed, ref } from 'vue'
import { careerTotals } from '../utils/careerPlayer.js'
import CareerTimeline from './CareerTimeline.vue'

const props = defineProps({
  player: { type: Object, required: true },
})

const TABS = [
  { id: 'career', label: 'Parcours' },
  { id: 'trophies', label: 'Trophées' },
  { id: 'awards', label: 'Distinctions' },
]
const LISTED_YEARS = 3

const tab = ref('career')

const stats = computed(() => {
  const { apps, goals, trophies } = careerTotals(props.player)
  return [
    { label: 'matchs', value: apps },
    { label: 'buts', value: goals },
    // No trophy at all means the article has no list, not that the player won nothing
    { label: 'trophées', value: trophies || '–' },
  ]
})

const wins = (years) => (years.length > LISTED_YEARS ? `${years.length}×` : years.join(', '))
</script>

<template>
  <div class="player-profile">
    <ul class="player-profile__stats">
      <li v-for="stat in stats" :key="stat.label" class="player-profile__stat">
        <span class="player-profile__value">{{ stat.value }}</span>
        <span class="player-profile__label">{{ stat.label }}</span>
      </li>
    </ul>

    <div class="player-profile__tabs" role="tablist">
      <button
        v-for="item in TABS"
        :key="item.id"
        type="button"
        role="tab"
        class="player-profile__tab"
        :class="{ 'player-profile__tab--active': tab === item.id }"
        :aria-selected="tab === item.id"
        @click="tab = item.id"
      >
        {{ item.label }}
      </button>
    </div>

    <CareerTimeline v-if="tab === 'career'" :clubs="player.clubs" with-goals />

    <template v-else-if="tab === 'trophies'">
      <ul v-if="player.trophies.length" class="player-profile__trophies">
        <li v-for="trophy in player.trophies" :key="trophy.name" class="player-profile__item">
          <span class="player-profile__name">{{ trophy.name }}</span>
          <span class="player-profile__count">{{ trophy.count }}</span>
        </li>
      </ul>
      <p v-else class="player-profile__empty">Aucun trophée répertorié.</p>
    </template>

    <template v-else>
      <ul v-if="player.awards.length" class="player-profile__awards">
        <li v-for="award in player.awards" :key="award.name" class="player-profile__item">
          <span class="player-profile__name">{{ award.name }}</span>
          <span class="player-profile__years">{{ wins(award.years) }}</span>
        </li>
      </ul>
      <p v-else class="player-profile__empty">Aucune grande distinction individuelle.</p>
    </template>
  </div>
</template>

<style lang="scss" scoped>
.player-profile {
  display: flex;
  flex-direction: column;
  gap: $space-md;

  &__stats {
    display: flex;
    gap: $space-sm;
  }

  &__stat {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: $space-md $space-sm;
    border-radius: $radius-md;
    background: $navy;
    color: $white;
  }

  &__value {
    @include title($title-md);
  }

  &__label {
    @include text($text-xs, 700);
  }

  &__tabs {
    display: flex;
    gap: $space-xs;
    padding: $space-xs;
    border-radius: $radius-pill;
    background: $grey;
  }

  &__tab {
    flex: 1;
    min-height: 44px;
    border-radius: $radius-pill;
    color: $ink;
    @include text($text-sm, 700);

    &--active {
      background: $ink;
      color: $white;
    }
  }

  &__trophies {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: $space-sm;
  }

  &__awards {
    display: flex;
    flex-direction: column;
    gap: $space-sm;
  }

  &__item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: $space-sm;
    min-height: $row-height;
    padding: $space-sm $space-lg;
    border-radius: $radius-md;
    background: $grey;
  }

  &__name {
    min-width: 0;
    overflow-wrap: anywhere;
    @include text($text-sm, 700);
  }

  &__count {
    @include title($title-sm);
  }

  &__years {
    max-width: 45%;
    text-align: right;
    color: $muted;
    @include text($text-xs);
  }

  &__empty {
    color: $muted;
    text-align: center;
    @include text($text-sm);
  }
}
</style>
