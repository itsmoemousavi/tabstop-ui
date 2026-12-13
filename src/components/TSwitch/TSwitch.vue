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
