<script setup>
import { onMounted, ref } from 'vue'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  // Returns true when the value named an entry
  submit: { type: Function, required: true },
  noun: { type: String, required: true },
  feminine: { type: Boolean, default: false },
})

const value = ref('')
const input = ref(null)

// `validated` when the player presses Enter or the button, not on each keystroke
function check(validated) {
  if (props.submit(value.value, validated)) value.value = ''
}

onMounted(() => input.value.focus({ preventScroll: true }))
</script>

<template>
  <form class="guess-input" @submit.prevent="check(true)">
    <!-- A search field, never labelled "nom", so that password managers do not take it for an identity field. Each data- attribute opts out of one of them. -->
    <input
      ref="input"
      v-model="value"
      class="guess-input__field"
      type="search"
      name="guess-search"
      :aria-label="`Recherche d’un ${noun}`"
      :placeholder="`Tape ${feminine ? 'une' : 'un'} ${noun}…`"
      autocomplete="off"
      autocorrect="off"
      autocapitalize="off"
      spellcheck="false"
      enterkeyhint="go"
      data-np-ignore="true"
      data-1p-ignore
      data-lpignore="true"
      data-bwignore="true"
      data-form-type="other"
      @input="check(false)"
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
    appearance: none;

    &::-webkit-search-cancel-button {
      display: none;
    }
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
