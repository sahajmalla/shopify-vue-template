<script setup lang="ts">
import { onMounted, ref } from 'vue'
import AsyncState from '@/components/AsyncState.vue'
import PageSection from '@/components/PageSection.vue'
import { api } from '@/lib/api'
import type { MeResponse } from '@/types/api'

const loading = ref(true)
const error = ref<string | null>(null)
const me = ref<MeResponse | null>(null)

const load = async () => {
  loading.value = true
  error.value = null

  try {
    me.value = await api.me()
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Unable to load merchant info.'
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
    heading="Welcome"
    description="This embedded app frontend is ready to talk to your backend using session tokens."
  >
    <AsyncState :loading="loading" :error="error" :on-retry="load">
      <s-stack gap="base">
        <s-text>Connected merchant</s-text>
        <s-box padding="base" background="subdued" border="base" borderRadius="base">
          <pre>{{ JSON.stringify(me, null, 2) }}</pre>
        </s-box>
        <s-text tone="subdued">
          Update <code>/api/me</code> to return fields you care about.
        </s-text>
      </s-stack>
    </AsyncState>
  </PageSection>

  <PageSection heading="Next steps" description="Confirm your backend accepts session tokens.">
    <s-stack gap="base">
      <s-text>
        The API service automatically fetches a session token from App Bridge and sends it in the
        <code>Authorization</code> header.
      </s-text>
      <s-link href="/settings">Configure settings</s-link>
    </s-stack>
  </PageSection>
</template>
