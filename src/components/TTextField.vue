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
  <div :class="attrs.class" :style="attrs.style">
    <label :for="inputId">{{ label }}</label>
    <input
      v-bind="forwardedAttrs"
      :id="inputId"
      v-model="model"
      :type
      :disabled
      :aria-describedby="ariaDescribedBy"
      :aria-invalid="error ? true : undefined"
    />
    <p v-if="hint" :id="`${inputId}-hint-message`">{{ hint }}</p>
    <p v-if="error" :id="`${inputId}-error-message`">{{ error }}</p>
  </div>
</template>
