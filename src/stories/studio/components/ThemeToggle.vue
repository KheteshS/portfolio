<script setup lang="ts">
import ButtonRound from "./ButtonRound.vue";
import { theme, toggleTheme } from "../composables/useTheme";

const props = defineProps<{
  /** True while the header sits over the dark-blue scan section. */
  overDark: boolean;
}>();
</script>

<template>
  <ButtonRound
    variant="theme"
    :class="{ 'theme-toggle': true, 'theme-toggle-over-dark': props.overDark, 'children-unclickable': true }"
    @click="toggleTheme"
    :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
    :aria-pressed="theme === 'dark'"
    data-cursor="circle-white"
  >
    <svg v-if="theme === 'dark'" viewBox="0 0 24 24" fill="none" stroke="var(--icon-color)" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" fill="var(--icon-color)" />
      <path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" />
    </svg>
    <svg v-else viewBox="0 0 24 24" fill="var(--icon-color)" aria-hidden="true">
      <path d="M20.2 14.6A8.6 8.6 0 0 1 9.4 3.8a.6.6 0 0 0-.8-.7A9.5 9.5 0 1 0 20.9 15.4a.6.6 0 0 0-.7-.8z" />
    </svg>
  </ButtonRound>
</template>

<style scoped lang="scss">
.theme-toggle {
  &-over-dark {
    background-color: var(--color-dark-blue-500);
    color: var(--color-white-400);
    --icon-color: var(--color-white-400);
  }
}
</style>
