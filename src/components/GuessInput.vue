<script setup>
import { onMounted, ref } from 'vue'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  // Returns true when the value named a club
  submit: { type: Function, required: true },
})

const value = ref('')
const input = ref(null)

function check() {
  if (props.submit(value.value)) value.value = ''
}

onMounted(() => input.value.focus({ preventScroll: true }))
</script>

<template>
  <form class="guess-input" @submit.prevent="check">
    <input
      ref="input"
      v-model="value"
      class="guess-input__field"
      type="text"
      aria-label="Nom d’un club"
      placeholder="Tape un club…"
      autocomplete="off"
      autocorrect="off"
      autocapitalize="off"
      spellcheck="false"
      enterkeyhint="go"
      @input="check"
    />
    <button type="submit" class="guess-input__submit" aria-label="Valider">
      <AppIcon name="arrow-right" :size="20" />
    </button>
  </form>
</template>

<style lang="scss" scoped>
.guess-input {
  display: flex;
  align-items: center;
  padding: 6px;
  border: 3px solid var(--league-bg);
  border-radius: $radius-pill;
  background: $white;

  &__field {
    flex: 1;
    min-width: 0;
    height: 44px;
    padding: 0 $space-lg;
    border: none;
    outline: none;
    background: transparent;
    color: $ink;
    @include text($text-lg, 700);
  }

  &__submit {
    width: 44px;
    height: 44px;
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: var(--league-accent);
    color: var(--league-accent-fg);
  }

  &:focus-within {
    box-shadow: 0 0 0 3px $white;
  }
}
</style>
