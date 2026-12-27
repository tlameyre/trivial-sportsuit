<script setup>
import AppIcon from './AppIcon.vue'
import HeroCard from './HeroCard.vue'
import LeagueBadge from './LeagueBadge.vue'

defineProps({
  league: { type: Object, required: true },
  total: { type: Number, required: true },
})
</script>

<template>
  <RouterLink class="league-card" :class="`league--${league.id}`" :to="{ name: 'league', params: { id: league.id } }">
    <HeroCard class="league-card__body">
      <LeagueBadge class="league-card__badge" :league="league" />
      <div class="league-card__info">
        <h2 class="league-card__name">{{ league.name }}</h2>
        <div class="league-card__row">
          <span class="league-card__pill">{{ league.country }}</span>
          <span class="league-card__neck" />
          <span class="league-card__pill">{{ total }} clubs</span>
          <span class="league-card__neck" />
          <span class="league-card__go"><AppIcon class="league-card__arrow" name="arrow-right" :size="22" /></span>
        </div>
      </div>
    </HeroCard>
  </RouterLink>
</template>

<style lang="scss" scoped>
.league-card {
  display: block;

  &__body {
    justify-content: space-between;
    height: 200px;
    padding: 18px;
  }

  &__badge {
    --badge-size: 60px;
  }

  &__info {
    display: flex;
    flex-direction: column;
    gap: $space-md;
  }

  &__name {
    @include title($title-xl);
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
