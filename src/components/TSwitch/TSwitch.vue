<script setup lang="ts">
import { useAttrs, useId, computed } from "vue";

defineOptions({ inheritAttrs: false });

const { label, disabled } = defineProps<{
  label: string;
  disabled?: boolean;
}>();

const attrs = useAttrs();
const model = defineModel<boolean>({ required: true });
const inputId = useId();

const forwardedAttrs = computed(() => {
  const { class: _, style: __, ...rest } = attrs;
  return rest;
});
</script>

<template>
  <div class="t-switch" :class="attrs.class" :style="attrs.style">
    <input
      class="input"
      v-bind="forwardedAttrs"
      :id="inputId"
      v-model="model"
      type="checkbox"
      role="switch"
      :disabled
    />
    <label class="label" :for="inputId">
      <span class="text">{{ label }}</span>
      <span class="track" aria-hidden="true">
        <span class="thumb"></span>
      </span>
    </label>
  </div>
</template>

<style src="../../styles/tokens.css"></style>

<style scoped>
.t-switch {
  position: relative;
  display: inline-flex;
  color: var(--t-color-ink);
  font-family: var(--t-font-family);
}

.input {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  border: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.label {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: var(--t-font-weight-label);
  cursor: pointer;
}

.track {
  --track-width: 3.25rem;
  --track-height: 1.75rem;
  --thumb-gap: 2px;
  --thumb-size: calc(
    var(--track-height) - 2 * var(--t-border-width) - 2 * var(--thumb-gap)
  );

  position: relative;
  flex-shrink: 0;
  box-sizing: border-box;
  width: var(--track-width);
  height: var(--track-height);
  border: var(--t-border-width) solid var(--t-color-ink);
  border-radius: var(--t-radius);
  box-shadow: var(--t-shadow-offset) var(--t-shadow-offset) 0 var(--t-color-ink);
  background: var(--t-color-secondary);
  transition: background 100ms ease;
}

.thumb {
  position: absolute;
  top: var(--thumb-gap);
  left: var(--thumb-gap);
  box-sizing: border-box;
  width: var(--thumb-size);
  height: var(--thumb-size);
  border: 2px solid var(--t-color-ink);
  border-radius: 2px;
  background: var(--t-color-secondary);
  transition: transform 100ms ease;
}

.input:checked + .label .track {
  background: var(--t-color-primary);
}

.input:focus-visible + .label .track {
  outline: 2px dashed var(--t-color-ink);
  outline-offset: calc(var(--t-shadow-offset) + 2px);
}

.input:checked + .label .thumb {
  transform: translateX(
    calc(
      var(--track-width) - 2 * var(--t-border-width) - 2 * var(--thumb-gap) -
        var(--thumb-size)
    )
  );
}

.input:disabled + .label {
  cursor: not-allowed;
}

.input:disabled + .label .track {
  background: var(--t-color-disabled);
  opacity: 0.7;
}

@media (prefers-reduced-motion: reduce) {
  .thumb,
  .track {
    transition: none;
  }
}
</style>
