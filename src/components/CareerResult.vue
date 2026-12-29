<script setup>
defineProps({
  // Rounds of the series, each with its `player`
  results: { type: Array, required: true },
})

const hintsLabel = (count) => (count ? ` · ${count} indice${count > 1 ? 's' : ''}` : '')
</script>

<template>
  <ol class="career-result">
    <li v-for="(result, index) in results" :key="result.id" class="career-result__row" :class="`career-result__row--${result.outcome}`">
      <span class="career-result__rank">{{ index + 1 }}</span>
      <span class="career-result__name">{{ result.player.name }}</span>
      <span class="career-result__outcome">{{ result.outcome === 'found' ? 'Trouvé' : 'Passé' }}{{ hintsLabel(result.hints.length) }}</span>
    </li>
  </ol>
</template>

<style lang="scss" scoped>
.career-result {
  display: flex;
  flex-direction: column;
  gap: $space-sm;

  &__row {
    display: flex;
    align-items: center;
    gap: $space-md;
    min-height: $row-height;
    padding: $space-sm $space-lg $space-sm $space-md;
    border-radius: $radius-md;
    background: $grey;

    &--passed {
      background: $red;
      color: $white;
    }
  }

  &__rank {
    width: 36px;
    height: 36px;
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: $white;
    color: $ink;
    @include title($title-xs);
  }

  &__name {
    flex: 1;
    min-width: 0;
    @include text($text-sm, 700);
  }

  &__outcome {
    @include text($text-xs, 700);
  }
}
</style>
