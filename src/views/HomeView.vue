<script setup>
import { PLAYERS } from '../data/players.js'
import { SPORTS } from '../data/sports.js'
import AppIcon from '../components/AppIcon.vue'
import CardBadge from '../components/CardBadge.vue'
import NavCard from '../components/NavCard.vue'
import NavPage from '../components/NavPage.vue'
</script>

<template>
  <NavPage title="Trivial Sportsuit">
    <li>
      <NavCard class="home__mode card--find-all" :to="{ name: 'sports' }" title="Trouve-les tous" :pills="[`${SPORTS.length} sports`]">
        <template #badge>
          <CardBadge><AppIcon name="list-ul" :size="24" /></CardBadge>
        </template>
        <p class="home__description">Remplis le classement : retrouve chaque nom.</p>
      </NavCard>
    </li>
    <li>
      <NavCard class="home__mode card--career" :to="{ name: 'career' }" title="Parcours mystère" :pills="[`${PLAYERS.length} joueurs`]">
        <template #badge>
          <CardBadge class="home__badge">?</CardBadge>
        </template>
        <p class="home__description">Devine le joueur grâce à ses clubs.</p>
      </NavCard>
    </li>
  </NavPage>
</template>

<style lang="scss" scoped>
.home {
  &__mode {
    --card-height: 340px;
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
