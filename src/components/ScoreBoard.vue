<script setup>
import { formatTime } from '../utils/formatTime.js'

defineProps({
  noun: { type: String, required: true },
  feminine: { type: Boolean, default: false },
  found: { type: Number, required: true },
  total: { type: Number, required: true },
  elapsed: { type: Number, required: true },
})
</script>

<template>
  <div class="score-board">
    <div class="score-board__column">
      <span class="score-board__label score-board__label--found">{{ noun }}s trouvé{{ feminine ? 'es' : 's' }}</span>
      <span class="score-board__score">{{ found }}<span class="score-board__total">/{{ total }}</span></span>
    </div>
    <span class="score-board__divider" />
    <div class="score-board__column score-board__column--time">
      <span class="score-board__label">Temps</span>
      <span class="score-board__time">{{ formatTime(elapsed) }}</span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.score-board {
  display: flex;
  align-items: flex-end;

  &__column {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: $space-xs;
    white-space: nowrap;

    &--time {
      align-self: stretch;
      align-items: flex-end;
      justify-content: space-between;
    }
  }

  &__label {
    @include text($text-xs, 700);
  }

  &__label--found::first-letter {
    text-transform: uppercase;
  }

  &__score {
    @include title($display-lg);
  }

  &__total {
    @include title($title-lg);
  }

  &__divider {
    width: 2px;
    height: 64px;
    background: currentColor;
    opacity: 0.35;
  }

  &__time {
    @include title($display-sm);
  }
}

@media (min-width: $bp-laptop) {
  .score-board {
    &__score {
      @include title($display-xl);
    }

    &__time {
      @include title($display-md);
    }
  }
}
</style>
