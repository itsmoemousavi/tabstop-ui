<script setup lang="ts">
type ButtonVariant = "primary" | "secondary";

const { variant = "primary" } = defineProps<{
  variant?: ButtonVariant;
}>();
</script>

<template>
  <button type="button" class="t-button" :class="variant">
    <slot />
  </button>
</template>

<style scoped>
.t-button {
  padding: 0.5rem 1rem;
  border: 1px solid transparent;

  &.primary {
    background: var(--t-button-primary-bg, #1d4ed8);
    color: var(--t-button-primary-text, #ffffff);
    border-color: var(--t-button-primary-border, #1d4ed8);
  }

  &.secondary {
    background: var(--t-button-secondary-bg, transparent);
    color: var(--t-button-secondary-text, #1d4ed8);
    border-color: var(--t-button-secondary-border, #1d4ed8);
  }
}
</style>
