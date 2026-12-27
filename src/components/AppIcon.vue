<script setup>
defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 24 },
})
</script>

<template>
  <svg class="app-icon" :width="size" :height="size" fill="none" aria-hidden="true">
    <use :href="`#icon-${name}`" />
  </svg>
</template>

<style lang="scss" scoped>
// As a flex item the svg would shrink below its size in tight containers
.app-icon {
  flex-shrink: 0;
}
</style>
