<script setup>
import HeroCard from './HeroCard.vue'

defineProps({
  player: { type: Object, required: true },
  found: { type: Boolean, required: true },
})
</script>

<template>
  <HeroCard class="player-reveal" :class="found ? 'player-reveal--found' : 'player-reveal--passed'" role="status">
    <span class="player-reveal__outcome">{{ found ? 'Trouvé !' : 'Passé' }}</span>
    <h2 class="player-reveal__name">{{ player.name }}</h2>
    <p class="player-reveal__details">{{ player.nationality }} · {{ player.position }}</p>
  </HeroCard>
</template>

<style lang="scss" scoped>
.player-reveal {
  flex: none;
  gap: $space-lg;
  padding: 18px;

  &--found {
    background: $green;
    color: $ink;
  }

  &--passed {
    background: $red;
    color: $white;
  }

  &__outcome {
    align-self: flex-start;
    padding: $space-xs $space-md;
    border-radius: $radius-pill;
    background: $ink;
    color: $white;
    @include text($text-xs, 700);
  }

  &__name {
    @include title($title-xxl);
  }

  &__details {
    @include text($text-sm, 700);
  }
}
</style>
