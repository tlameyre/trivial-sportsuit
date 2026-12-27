<script setup>
defineProps({
  league: { type: Object, required: true },
})
</script>

<template>
  <span class="league-badge">
    <img class="league-badge__logo" :src="`/logos/leagues/${league.logo}`" :alt="league.name" />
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
}
</style>
