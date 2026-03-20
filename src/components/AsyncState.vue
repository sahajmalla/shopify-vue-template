<script setup lang="ts">
const props = defineProps<{
  loading: boolean
  error?: string | null
  onRetry?: () => void
}>()
</script>

<template>
  <s-stack gap="base">
    <template v-if="props.loading">
      <s-text tone="subdued">Loading...</s-text>
    </template>
    <template v-else-if="props.error">
      <s-banner tone="critical" heading="Unable to load">
        <s-text>{{ props.error }}</s-text>
      </s-banner>
      <s-button v-if="props.onRetry" @click="props.onRetry">Try again</s-button>
    </template>
    <template v-else>
      <slot />
    </template>
  </s-stack>
</template>
