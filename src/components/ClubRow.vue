<script setup>
defineProps({
  club: { type: Object, required: true },
  // 'found' | 'missed' | 'hidden'
  status: { type: String, required: true },
})
</script>

<template>
  <li class="club-row" :class="`club-row--${status}`">
    <span class="club-row__rank">{{ club.rank }}</span>
    <span v-if="status === 'hidden'" class="club-row__blank" :style="{ width: `${90 + (club.rank * 37) % 70}px` }">
      <span class="visually-hidden">Club à trouver</span>
    </span>
    <template v-else>
      <span class="club-row__logo">
        <img :src="`/logos/clubs/${club.id}.png`" alt="" />
      </span>
      <span class="club-row__name">{{ club.name }}</span>
      <span v-if="status === 'missed'" class="visually-hidden">(manqué)</span>
    </template>
  </li>
</template>

<style lang="scss" scoped>
.club-row {
  display: flex;
  align-items: center;
  gap: $space-md;
  height: $row-height;
  padding: 0 $space-lg 0 $space-md;
  border-radius: $radius-md;

  &__rank {
    width: 36px;
    height: 36px;
    margin: 0 $space-xxs;
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    @include title($title-xs);
  }

  &__logo {
    width: 44px;
    height: 44px;
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: $white;

    img {
      width: 30px;
      height: 30px;
      object-fit: contain;
    }
  }

  &__name {
    flex: 1;
    @include text($text-sm, 700);
  }

  &__blank {
    height: 10px;
    border-radius: $radius-pill;
    background: $grey-dark;
  }

  &--found {
    background: var(--league-bg);
    color: var(--league-fg);

    .club-row__rank {
      background: var(--league-pill);
      color: var(--league-pill-fg);
    }
  }

  &--missed {
    background: $miss-bg;

    .club-row__rank {
      background: $miss;
      color: $white;
    }
  }

  &--hidden {
    height: $row-height-hidden;
    border: 2px dashed $grey-border;
    color: $muted;

    .club-row__rank {
      width: 32px;
      height: 32px;
      margin: 0 $space-xs;
      background: $grey;
    }
  }
}
</style>
