<template>
  <div class="hero-card">
    <div class="hero-card__backdrop">
      <slot name="backdrop">
        <svg class="hero-card__rings" width="350" height="230" viewBox="0 0 350 230" fill="none" aria-hidden="true">
          <circle v-for="index in 10" :key="index" cx="40" cy="60" :r="16 + index * 34" />
        </svg>
      </slot>
    </div>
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

  &__backdrop {
    position: absolute;
    inset: 0;
  }

  &__rings {
    display: block;
    stroke: var(--league-ring);
  }

  > :deep(:not(.hero-card__backdrop)) {
    position: relative;
  }
}
</style>
