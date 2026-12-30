<script setup>
import { useId } from 'vue'

defineProps({
  legend: { type: String, required: true },
  // [{ value, label }]
  options: { type: Array, required: true },
})

const model = defineModel({ type: [String, Number], required: true })
const name = `option-group-${useId()}`
</script>

<template>
  <fieldset class="option-group">
    <legend class="option-group__legend">{{ legend }}</legend>
    <div class="option-group__options">
      <label v-for="option in options" :key="option.value" class="option-group__option">
        <input v-model="model" type="radio" class="visually-hidden" :name="name" :value="option.value" />
        <span class="option-group__pill">{{ option.label }}</span>
      </label>
    </div>
  </fieldset>
</template>

<style lang="scss" scoped>
.option-group {
  border: none;

  &__legend {
    margin-bottom: $space-sm;
    @include title($title-sm);
  }

  &__options {
    display: flex;
    gap: $space-sm;
  }

  &__option {
    flex: 1;
    display: flex;
    cursor: pointer;
  }

  &__pill {
    flex: 1;
    min-height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: $space-xs $space-sm;
    border-radius: $radius-pill;
    background: rgba($white, 0.18);
    text-align: center;
    @include text($text-xs, 700);
  }

  input:checked + &__pill {
    background: $white;
    color: $navy;
  }

  input:focus-visible + &__pill {
    outline: 2px solid $white;
    outline-offset: 2px;
  }
}
</style>
