<script setup>
import { assetUrl } from '../utils/assetUrl.js'
import RiderNumber from './RiderNumber.vue'
import { TEAM_NAMES } from '../data/teams.js'

defineProps({
  // A club, or a rider or driver (which has a `team`)
  entry: { type: Object, required: true },
  noun: { type: String, required: true },
  // 'found' | 'missed' | 'hidden'
  status: { type: String, required: true },
})
</script>

<template>
  <li class="entry-row" :class="[`entry-row--${status}`, entry.team && ['entry-row--rider', `team--${entry.team}`]]">
    <span class="entry-row__rank">{{ entry.rank }}</span>
    <span v-if="status === 'hidden'" class="entry-row__blank" :style="{ width: `${90 + (entry.rank * 37) % 70}px` }">
      <span class="visually-hidden">{{ noun }} à trouver</span>
    </span>
    <template v-else>
      <RiderNumber v-if="entry.team" :rider="entry" />
      <span v-else class="entry-row__logo">
        <img :src="assetUrl(entry.logo)" alt="" />
      </span>
      <span class="entry-row__identity">
        <span class="entry-row__name">{{ entry.name }}</span>
        <span v-if="entry.team" class="entry-row__team">{{ TEAM_NAMES[entry.team] }}</span>
      </span>
      <span v-if="status === 'missed'" class="visually-hidden">(manqué)</span>
    </template>
  </li>
</template>

<style lang="scss" scoped>
.entry-row {
  display: flex;
  align-items: center;
  gap: $space-md;
  height: $row-height;
  padding: 0 $space-lg 0 $space-md;
  border-radius: $radius-md;

  &__rank {
    width: 36px;
    height: 36px;
    margin: 0 $space-xxs;
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    @include title($title-xs);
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

  &__team {
    @include text($text-xxs);
  }

  &__blank {
    height: 10px;
    border-radius: $radius-pill;
    background: $grey-dark;
  }

  &--found {
    background: var(--league-bg);
    color: var(--league-fg);

    .entry-row__rank {
      background: var(--league-pill);
      color: var(--league-pill-fg);
    }
  }

  // Riders are told apart by their team color
  &--rider {
    gap: 10px;
    padding: 0 10px 0 $space-sm;
  }

  &--rider#{&}--found {
    background: var(--team-bg);
    color: var(--team-fg);

    .entry-row__rank {
      background: $white;
      color: $ink;
    }
  }

  &--missed {
    background: $miss-bg;

    .entry-row__rank {
      background: $miss;
      color: $white;
    }
  }

  &--hidden {
    height: $row-height-hidden;
    border: 2px dashed $grey-border;
    color: $muted;

    .entry-row__rank {
      width: 32px;
      height: 32px;
      margin: 0 $space-xs;
      background: $grey;
    }
  }
}
</style>
