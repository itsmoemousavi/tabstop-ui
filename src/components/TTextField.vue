<script setup lang="ts">
import { useId, computed } from "vue";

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

const model = defineModel<string>({ required: true });

const inputId = useId();

const ariaDescribedBy = computed(() => {
  const list = [
    hint ? `${inputId}-hint-message` : null,
    error ? `${inputId}-error-message` : null,
  ].filter(Boolean);

  return list.length ? list.join(" ") : undefined;
});
</script>

<template>
  <div>
    <label :for="inputId">{{ label }}</label>
    <input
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
