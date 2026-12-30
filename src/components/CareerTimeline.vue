<script setup>
import { assetUrl } from '../utils/assetUrl.js'

defineProps({
  // Stints in the order played: { name, from, to, loan, apps, goals, logo }
  // Goals are shown once the player is revealed
  clubs: { type: Array, required: true },
  withGoals: { type: Boolean, default: false },
})

const years = ({ from, to }) => (from === to ? `${from}` : `${from} – ${to ?? 'auj.'}`)
const short = (name) => name.replace(/[^\p{L}]/gu, '').slice(0, 3).toUpperCase()
</script>

<template>
  <ol class="career-timeline">
    <li v-for="(club, index) in clubs" :key="index" class="career-timeline__club">
      <span class="career-timeline__logo" aria-hidden="true">
        <img v-if="club.logo" :src="assetUrl(club.logo)" alt="" />
        <span v-else class="career-timeline__initials">{{ short(club.name) }}</span>
      </span>
      <span class="career-timeline__identity">
        <span class="career-timeline__name">{{ club.name }}</span>
        <span class="career-timeline__years">{{ years(club) }}</span>
      </span>
      <span v-if="club.loan" class="career-timeline__loan">Prêt</span>
      <span v-if="club.apps !== null" class="career-timeline__stat">
        <span class="career-timeline__count">{{ club.apps }}</span>
        <span class="career-timeline__unit">match{{ club.apps > 1 ? 's' : '' }}</span>
      </span>
      <span v-if="withGoals && club.goals !== null" class="career-timeline__stat">
        <span class="career-timeline__count">{{ club.goals }}</span>
        <span class="career-timeline__unit">but{{ club.goals > 1 ? 's' : '' }}</span>
      </span>
    </li>
  </ol>
</template>

<style lang="scss" scoped>
.career-timeline {
  display: flex;
  flex-direction: column;
  gap: $space-sm;

  &__club {
    position: relative;
    display: flex;
    align-items: center;
    gap: $space-md;
    min-height: $row-height;
    padding: $space-sm $space-lg $space-sm $space-md;
    border-radius: $radius-md;
    background: $grey;

    // Links a club to the previous one, under its logo
    & + &::before {
      content: '';
      position: absolute;
      top: -$space-sm;
      left: 28px;
      width: $space-md;
      height: $space-sm;
      background: $grey;
    }
  }

  &__logo {
    width: 44px;
    height: 44px;
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: $white;

    img {
      width: 30px;
      height: 30px;
      object-fit: contain;
    }
  }

  &__initials {
    color: $muted;
    @include title($title-xs);
  }

  &__identity {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: $space-xxs;
  }

  &__name {
    @include text($text-sm, 700);
  }

  &__years,
  &__unit {
    color: $muted;
    @include text($text-xs);
  }

  &__loan {
    padding: $space-xxs $space-sm;
    border-radius: $radius-pill;
    background: $navy;
    color: $white;
    @include text($text-xxs, 700);
  }

  &__stat {
    min-width: 44px;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
  }

  &__count {
    @include title($title-sm);
  }
}
</style>
