<script setup>
import { LEAGUES } from '../data/leagues.js'
import { SPORTS } from '../data/sports.js'
import AppIcon from '../components/AppIcon.vue'
import CardBadge from '../components/CardBadge.vue'
import NavCard from '../components/NavCard.vue'
import NavPage from '../components/NavPage.vue'
import SportLines from '../components/SportLines.vue'

function countLabel(sport) {
  const count = LEAGUES.filter((league) => league.sport === sport.id).length
  return `${count} ${sport.unit}${count > 1 ? 's' : ''}`
}
</script>

<template>
  <NavPage title="Trouve-les tous" :back="{ name: 'home' }">
    <li v-for="sport in SPORTS" :key="sport.id">
      <NavCard class="sports__card" :class="`card--${sport.id}`" :to="{ name: 'sport', params: { id: sport.id } }" :title="sport.name" :pills="[countLabel(sport)]">
        <template #backdrop>
          <SportLines :sport="sport.id" />
        </template>
        <template #badge>
          <CardBadge><AppIcon :name="sport.icon" :size="28" /></CardBadge>
        </template>
      </NavCard>
    </li>
  </NavPage>
</template>

<style lang="scss" scoped>
.sports__card {
  --card-height: 196px;
  --card-title-size: 28px;
}
</style>
