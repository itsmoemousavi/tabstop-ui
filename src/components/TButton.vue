<script setup lang="ts">
type ButtonVariant = "primary" | "secondary";

const { variant = "primary", disabled } = defineProps<{
  variant?: ButtonVariant;
  disabled?: boolean;
}>();
</script>

<template>
  <button type="button" :disabled class="t-button" :class="variant">
    <slot />
  </button>
</template>

<style src="../styles/tokens.css"></style>
<style scoped>
.t-button {
  padding: 0.5rem 1rem;
  border: var(--t-border-width) solid var(--t-color-ink);
  border-radius: var(--t-radius);
  box-shadow: var(--t-shadow-offset) var(--t-shadow-offset) 0 var(--t-color-ink);
  color: var(--t-color-ink);
  font-family: var(--t-font-family);
  font-size: inherit;
  font-weight: var(--t-font-weight-label);
  transition:
    transform 100ms ease,
    box-shadow 100ms ease;

  cursor: pointer;

  &.primary {
    background: var(--t-color-primary);
  }

  &.secondary {
    background: var(--t-color-secondary);
  }

  &:hover:not(:disabled) {
    transform: translate(-2px, -2px);
    box-shadow: calc(var(--t-shadow-offset) + 2px)
      calc(var(--t-shadow-offset) + 2px) 0 var(--t-color-ink);
  }

  &:focus-visible {
    outline: 2px dashed var(--t-color-ink);
    outline-offset: calc(var(--t-shadow-offset) + 2px);
  }

  &:active:not(:disabled) {
    transform: translate(var(--t-shadow-offset), var(--t-shadow-offset));
    box-shadow: none;
  }

  &:disabled {
    background-color: var(--t-color-disabled);
    cursor: not-allowed;
    opacity: 0.7;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}
</style>
