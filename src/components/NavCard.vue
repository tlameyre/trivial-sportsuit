<script setup>
import AppIcon from './AppIcon.vue'
import HeroCard from './HeroCard.vue'

defineProps({
  to: { type: Object, required: true },
  title: { type: String, required: true },
  pills: { type: Array, required: true },
})
</script>

<template>
  <RouterLink class="nav-card" :to="to">
    <HeroCard class="nav-card__body">
      <!-- Cards without their own backdrop keep the rings -->
      <template v-if="$slots.backdrop" #backdrop>
        <slot name="backdrop" />
      </template>
      <slot name="badge" />
      <div class="nav-card__info">
        <h2 class="nav-card__title">{{ title }}</h2>
        <slot />
        <div class="nav-card__row">
          <template v-for="pill in pills" :key="pill">
            <span class="nav-card__pill">{{ pill }}</span>
            <span class="nav-card__neck" />
          </template>
          <span class="nav-card__go"><AppIcon class="nav-card__arrow" name="arrow-right" :size="22" /></span>
        </div>
      </div>
    </HeroCard>
  </RouterLink>
</template>

<style lang="scss" scoped>
.nav-card {
  display: block;

  &__body {
    justify-content: space-between;
    min-height: var(--card-height, 200px);
    padding: 18px;
  }

  &__info {
    display: flex;
    flex-direction: column;
    gap: $space-md;
  }

  &__title {
    @include title(var(--card-title-size, #{$title-xl}));
  }

  &__row {
    display: flex;
    align-items: center;
  }

  &__pill {
    flex: 1;
    height: 42px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: $radius-pill;
    background: var(--league-pill);
    color: var(--league-pill-fg);
    @include text($text-xs);
  }

  &__neck {
    width: 12px;
    height: 21px;
    margin: 0 (-$space-xs);
    flex: none;
    background: var(--league-pill);
  }

  &__go {
    width: 52px;
    height: 52px;
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 5px solid var(--league-pill);
    border-radius: 50%;
    background: $white;
    color: $ink;
  }

  &__arrow {
    transform: rotate(-45deg);
  }
}
</style>
