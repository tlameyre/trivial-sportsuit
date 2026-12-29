<script setup>
import { useRouter } from 'vue-router'
import RoundButton from './RoundButton.vue'

const props = defineProps({
  title: { type: String, required: true },
  // Route of the level above; the home page has none and shows the app mark instead
  back: { type: Object, default: null },
})

const router = useRouter()
const goBack = () => router.push(props.back)
</script>

<template>
  <main class="nav-page">
    <header class="nav-page__header" :class="{ 'nav-page__header--sub': back }">
      <RoundButton v-if="back" icon="arrow-left" label="Retour" @click="goBack" />
      <span v-else class="nav-page__mark" aria-hidden="true">TS</span>
      <h1 class="nav-page__title">{{ title }}</h1>
    </header>
    <ul class="nav-page__cards">
      <slot />
    </ul>
  </main>
</template>

<style lang="scss" scoped>
.nav-page {
  max-width: 480px;
  margin: 0 auto;
  padding: calc(#{$space-xl} + env(safe-area-inset-top)) $space-xl $space-xxl;

  &__header {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: $space-xl;

    // The empty last column keeps the title centered
    &--sub {
      display: grid;
      grid-template-columns: $control 1fr $control;
      text-align: center;
    }
  }

  &__mark {
    width: $control;
    height: $control;
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: $red;
    color: $white;
    @include title($text-lg);
  }

  &__title {
    color: $white;
    @include title($title-md);
  }

  &__cards {
    display: grid;
    gap: 14px;
  }
}

@media (min-width: $bp-laptop) {
  .nav-page {
    max-width: 1080px;

    &__cards {
      grid-template-columns: repeat(2, 1fr);
    }
  }
}
</style>
