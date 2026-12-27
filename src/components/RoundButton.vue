<script setup>
import AppIcon from './AppIcon.vue'

defineProps({
  icon: { type: String, required: true },
  label: { type: String, required: true },
  variant: { type: String, default: 'light' },
})
</script>

<template>
  <button type="button" class="round-button" :class="`round-button--${variant}`" :aria-label="label">
    <AppIcon :name="icon" :size="20" />
  </button>
</template>

<style lang="scss" scoped>
.round-button {
  width: $control;
  height: $control;
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;

  &--light {
    background: $white;
    color: $ink;
  }

  &--accent {
    background: var(--league-accent);
    color: var(--league-accent-fg);
  }
}
</style>
