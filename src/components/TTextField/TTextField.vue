<script setup lang="ts">
import { useId, computed, useAttrs } from "vue";

defineOptions({ inheritAttrs: false });

const {
  label,
  type = "text",
  hint,
  error,
  disabled,
} = defineProps<{
  label: string;
  type?: "text" | "email" | "password";
  hint?: string;
  error?: string;
  disabled?: boolean;
}>();

const attrs = useAttrs();
const model = defineModel<string>({ required: true });
const inputId = useId();

const ariaDescribedBy = computed(() => {
  const list = [
    hint ? `${inputId}-hint-message` : null,
    error ? `${inputId}-error-message` : null,
  ].filter(Boolean);

  return list.length ? list.join(" ") : undefined;
});

const forwardedAttrs = computed(() => {
  const { class: _, style: __, ...rest } = attrs;
  return rest;
});
</script>

<template>
  <div class="t-text-field" :class="attrs.class" :style="attrs.style">
    <label class="label" :for="inputId">{{ label }}</label>
    <input
      class="input"
      v-bind="forwardedAttrs"
      :id="inputId"
      v-model="model"
      :type
      :disabled
      :aria-describedby="ariaDescribedBy"
      :aria-invalid="error ? true : undefined"
    />
    <p v-if="hint" class="hint" :id="`${inputId}-hint-message`">{{ hint }}</p>
    <p v-if="error" class="error" :id="`${inputId}-error-message`">
      {{ error }}
    </p>
  </div>
</template>

<style src="../../styles/tokens.css"></style>

<style scoped>
.t-text-field {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.375rem;
  color: var(--t-color-ink);
  font-family: var(--t-font-family);
}

.label {
  font-weight: var(--t-font-weight-label);
}

.input {
  padding: 0.5rem 0.75rem;
  border: var(--t-border-width) solid var(--t-color-ink);
  border-radius: var(--t-radius);
  box-shadow: var(--t-shadow-offset) var(--t-shadow-offset) 0 var(--t-color-ink);
  background: var(--t-color-secondary);
  color: var(--t-color-ink);
  font: inherit;
  transition:
    border-color 100ms ease,
    box-shadow 100ms ease;

  &:focus-visible {
    border-color: var(--t-color-focus);
    box-shadow: var(--t-shadow-offset) var(--t-shadow-offset) 0
      var(--t-color-focus);
    outline: 2px solid transparent;
    outline-offset: 2px;
  }

  &[aria-invalid="true"] {
    border-color: var(--t-color-error);
    box-shadow: var(--t-shadow-offset) var(--t-shadow-offset) 0
      var(--t-color-error);
  }

  &[aria-invalid="true"]:focus-visible {
    box-shadow: calc(var(--t-shadow-offset) + 2px)
      calc(var(--t-shadow-offset) + 2px) 0 var(--t-color-error);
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

.hint,
.error {
  margin: 0;
  font-size: 0.875rem;
}

.error {
  color: var(--t-color-error);
  font-weight: var(--t-font-weight-label);
}
</style>
