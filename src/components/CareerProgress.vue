<script setup>
import { formatTime } from '../utils/formatTime.js'

defineProps({
  rounds: { type: Array, required: true },
  index: { type: Number, required: true },
  elapsed: { type: Number, required: true },
})
</script>

<template>
  <div class="career-progress">
    <div class="career-progress__labels">
      <span>Joueur {{ index + 1 }} / {{ rounds.length }}</span>
      <span><span class="visually-hidden">Temps </span>{{ formatTime(elapsed) }}</span>
    </div>
    <ol class="career-progress__pills" aria-label="Avancement">
      <li
        v-for="(round, position) in rounds"
        :key="round.id"
        class="career-progress__pill"
        :class="`career-progress__pill--${round.outcome ?? (position === index ? 'current' : 'pending')}`"
      >
        <span class="visually-hidden">
          Joueur {{ position + 1 }} : {{ { found: 'trouvé', passed: 'passé' }[round.outcome] ?? (position === index ? 'en cours' : 'à venir') }}
        </span>
      </li>
    </ol>
  </div>
</template>

<style lang="scss" scoped>
.career-progress {
  display: flex;
  flex-direction: column;
  gap: $space-sm;
  color: $white;

  &__labels {
    display: flex;
    justify-content: space-between;
    @include title($title-sm);
  }

  &__pills {
    display: flex;
    gap: $space-xs;
  }

  &__pill {
    flex: 1;
    height: 10px;
    border-radius: $radius-pill;

    &--found {
      background: $white;
    }

    &--passed {
      background: $red;
    }

    &--current {
      background: $current;
    }

    &--pending {
      background: $pending;
    }
  }
}
</style>
