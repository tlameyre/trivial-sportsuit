<template>
  <span class="card-badge"><slot /></span>
</template>

<style lang="scss" scoped>
.card-badge {
  width: 60px;
  height: 60px;
  flex: none;
  align-self: flex-start;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: $white;
  color: $ink;
}
</style>
