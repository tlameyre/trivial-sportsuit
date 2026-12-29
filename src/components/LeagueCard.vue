<script setup>
import LeagueBadge from './LeagueBadge.vue'
import NavCard from './NavCard.vue'

defineProps({
  league: { type: Object, required: true },
  total: { type: Number, required: true },
})
</script>

<template>
  <NavCard
    :class="`league--${league.id}`"
    :to="{ name: 'league', params: { id: league.id } }"
    :title="league.name"
    :pills="[league.tag, `${total} ${league.noun}s`]"
  >
    <template #badge>
      <LeagueBadge class="league-card__badge" :league="league" />
    </template>
  </NavCard>
</template>

<style lang="scss" scoped>
.league-card__badge {
  --badge-size: 60px;
  --wordmark-width: 132px;
  align-self: flex-start;
}
</style>
