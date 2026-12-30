<script setup>
import HeroCard from './HeroCard.vue'
import { initials } from '../utils/careerPlayer.js'

const props = defineProps({
  player: { type: Object, required: true },
  // Keys of the hints already shown
  hints: { type: Array, required: true },
  // How many hints may be shown for this player
  quota: { type: Number, required: true },
})

defineEmits(['reveal'])

const fields = [
  { key: 'nationality', label: 'Nationalité', value: () => props.player.nationality },
  { key: 'position', label: 'Poste', value: () => props.player.position },
  { key: 'initials', label: 'Initiales', value: () => initials(props.player.name) },
]
</script>

<template>
  <HeroCard class="mystery-card">
    <div class="mystery-card__body">
      <span class="mystery-card__portrait" aria-hidden="true">?</span>
      <dl class="mystery-card__hints">
        <div v-for="field in fields" :key="field.key" class="mystery-card__hint">
          <dt class="mystery-card__label">{{ field.label }}</dt>
          <dd>
            <span v-if="hints.includes(field.key)" class="mystery-card__value">{{ field.value() }}</span>
            <button
              v-else-if="quota"
              type="button"
              class="mystery-card__show"
              :aria-label="`Voir : ${field.label}`"
              :disabled="hints.length >= quota"
              @click="$emit('reveal', field.key)"
            >
              Voir
            </button>
            <span v-else class="mystery-card__value">—</span>
          </dd>
        </div>
      </dl>
    </div>
  </HeroCard>
</template>

<style lang="scss" scoped>
.mystery-card {
  flex: none;
  padding: 18px;

  &__body {
    display: flex;
    align-items: center;
    gap: $space-lg;
  }

  &__portrait {
    width: 88px;
    height: 112px;
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: $radius-sm;
    background: $white;
    color: $navy;
    @include title($display-lg);
  }

  &__hints {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: $space-sm;
  }

  &__hint {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: $space-sm;
    min-height: 32px;
  }

  &__label {
    @include text($text-xs);
  }

  &__value {
    display: block;
    text-align: right;
    @include text($text-sm, 700);
  }

  &__show {
    height: 32px;
    padding: 0 $space-lg;
    border-radius: $radius-pill;
    background: rgba($white, 0.18);
    color: $white;
    @include text($text-xs, 700);

    &:disabled {
      opacity: 0.4;
      cursor: default;
    }
  }
}
</style>
