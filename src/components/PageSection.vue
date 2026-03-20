<script setup lang="ts">
import { useSlots } from 'vue'

const props = defineProps<{
  heading?: string
  description?: string
}>()

const slots = useSlots()
</script>

<template>
  <s-section v-bind="$attrs" :heading="props.heading">
    <s-stack gap="base">
      <s-text v-if="props.description" tone="subdued">{{ props.description }}</s-text>
      <slot />
      <s-text v-if="slots.footer" tone="subdued">
        <slot name="footer" />
      </s-text>
    </s-stack>
  </s-section>
</template>
