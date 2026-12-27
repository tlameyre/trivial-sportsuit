<script setup>
import ClubRow from './ClubRow.vue'

const props = defineProps({
  clubs: { type: Array, required: true },
  found: { type: Set, required: true },
  // Reveals the clubs that were not found
  over: { type: Boolean, required: true },
})

function status(club) {
  if (props.found.has(club.id)) return 'found'
  return props.over ? 'missed' : 'hidden'
}
</script>

<template>
  <ol class="club-table" :style="{ '--rows': Math.ceil(clubs.length / 2) }">
    <ClubRow v-for="club in clubs" :key="club.id" :club="club" :status="status(club)" />
  </ol>
</template>

<style lang="scss" scoped>
.club-table {
  display: flex;
  flex-direction: column;
  gap: $space-sm;
}

@media (min-width: $bp-laptop) {
  .club-table {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: repeat(var(--rows), $row-height);
    grid-auto-flow: column;
    align-items: center;
    gap: $space-md $space-lg;
  }
}
</style>
