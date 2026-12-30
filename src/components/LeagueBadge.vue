<script setup>
import { assetUrl } from '../utils/assetUrl.js'

defineProps({
  league: { type: Object, required: true },
})
</script>

<template>
  <span class="league-badge" :class="{ 'league-badge--wide': league.wideLogo }">
    <img class="league-badge__logo" :src="assetUrl(`/logos/leagues/${league.logo}`)" :alt="league.name" />
  </span>
</template>

<style lang="scss" scoped>
.league-badge {
  width: var(--badge-size, #{$control});
  height: var(--badge-size, #{$control});
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: $white;

  &__logo {
    width: 70%;
    height: 70%;
    object-fit: contain;
  }

  // Wordmarks are drawn on the league color, without the white disc
  &--wide {
    width: var(--wordmark-width, calc(var(--badge-size, #{$control}) + 30px));
    background: none;

    .league-badge__logo {
      width: 100%;
      height: auto;
    }
  }
}
</style>
