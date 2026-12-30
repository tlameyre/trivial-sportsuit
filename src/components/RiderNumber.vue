<script setup>
import { assetUrl } from '../utils/assetUrl.js'

defineProps({
  rider: { type: Object, required: true },
})
</script>

<template>
  <span class="rider-number">
    <img v-if="rider.art" class="rider-number__art" :src="assetUrl(rider.art)" :alt="`Numéro ${rider.id}`" />
    <span v-else class="rider-number__text">{{ rider.id }}</span>
  </span>
</template>

<style lang="scss" scoped>
.rider-number {
  width: 68px;
  height: 46px;
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: $radius-sm;
  background: $plate;
  color: $white;

  &__art {
    width: 58px;
    height: 36px;
    object-fit: contain;
  }

  &__text {
    @include moto-title($title-lg);
  }
}
</style>
