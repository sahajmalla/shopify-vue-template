<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import AsyncState from '@/components/AsyncState.vue'
import PageSection from '@/components/PageSection.vue'
import { api } from '@/lib/api'
import type { PingResponse } from '@/types/api'

const loading = ref(true)
const error = ref<string | null>(null)
const ping = ref<PingResponse | null>(null)
const lastCheckedAt = ref<string | null>(null)

const statusTone = computed(() => {
  if (!ping.value) return 'subdued'
  if (typeof ping.value.ok === 'boolean') {
    return ping.value.ok ? 'success' : 'critical'
  }
  return 'success'
})

const statusLabel = computed(() => {
  if (!ping.value) return 'Unknown'
  if (typeof ping.value.ok === 'boolean') {
    return ping.value.ok ? 'OK' : 'Error'
  }
  return 'OK'
})

const load = async () => {
  loading.value = true
  error.value = null

  try {
    ping.value = await api.ping()
    lastCheckedAt.value = new Date().toISOString()
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Unable to reach the backend.'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  void load()
})
</script>

<template>
  <PageSection
    heading="Health check"
    description="Verify the backend is reachable and session tokens are accepted."
  >
    <AsyncState :loading="loading" :error="error" :on-retry="load">
      <s-stack gap="base">
        <s-inline gap="base">
          <s-text>Status</s-text>
          <s-badge :tone="statusTone">{{ statusLabel }}</s-badge>
        </s-inline>
        <s-text v-if="lastCheckedAt" tone="subdued">Last checked: {{ lastCheckedAt }}</s-text>
        <s-box padding="base" background="subdued" border="base" borderRadius="base">
          <pre>{{ JSON.stringify(ping, null, 2) }}</pre>
        </s-box>
      </s-stack>
    </AsyncState>
  </PageSection>
</template>
