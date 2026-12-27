<template>
  <div class="hero-card">
    <svg class="hero-card__rings" width="350" height="230" viewBox="0 0 350 230" fill="none" aria-hidden="true">
      <circle v-for="index in 10" :key="index" cx="40" cy="60" :r="16 + index * 34" />
    </svg>
    <slot />
  </div>
</template>

<style lang="scss" scoped>
.hero-card {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: $radius-lg;
  background: var(--league-bg);
  color: var(--league-fg);

  &__rings {
    position: absolute;
    top: 0;
    left: 0;
    stroke: var(--league-ring);
  }

  > :deep(:not(.hero-card__rings)) {
    position: relative;
  }
}
</style>
