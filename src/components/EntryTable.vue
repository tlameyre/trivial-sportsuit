<script setup>
import EntryRow from './EntryRow.vue'

const props = defineProps({
  entries: { type: Array, required: true },
  noun: { type: String, required: true },
  found: { type: Set, required: true },
  // Reveals the entries that were not found
  over: { type: Boolean, required: true },
})

function status(entry) {
  if (props.found.has(entry.id)) return 'found'
  return props.over ? 'missed' : 'hidden'
}
</script>

<template>
  <ol class="entry-table" :style="{ '--rows': Math.ceil(entries.length / 2) }">
    <EntryRow v-for="entry in entries" :key="entry.id" :entry="entry" :noun="noun" :status="status(entry)" />
  </ol>
</template>

<style lang="scss" scoped>
.entry-table {
  display: flex;
  flex-direction: column;
  gap: $space-sm;
}

@media (min-width: $bp-laptop) {
  .entry-table {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: repeat(var(--rows), $row-height);
    grid-auto-flow: column;
    align-items: center;
    gap: $space-md $space-lg;
  }
}
</style>
