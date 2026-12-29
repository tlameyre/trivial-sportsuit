<script setup>
import { SPORTS } from '../data/sports.js'
import CardBadge from '../components/CardBadge.vue'
import NavCard from '../components/NavCard.vue'
import NavPage from '../components/NavPage.vue'
</script>

<template>
  <NavPage title="Trivial Sportsuit">
    <li>
      <NavCard class="home__mode card--find-all" :to="{ name: 'sports' }" title="Trouve-les tous" :pills="[`${SPORTS.length} sports`]">
        <template #badge>
          <CardBadge class="home__badge">1→n</CardBadge>
        </template>
        <p class="home__description">Remplis le classement : retrouve chaque nom.</p>
      </NavCard>
    </li>
  </NavPage>
</template>

<style lang="scss" scoped>
.home {
  &__mode {
    --card-height: 360px;
    --card-title-size: #{$title-xxl};
  }

  &__badge {
    @include title($text-sm);
  }

  &__description {
    @include text($text-sm, 700);
  }
}
</style>
