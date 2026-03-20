<script setup lang="ts">
import { onMounted, ref } from 'vue'
import AsyncState from '@/components/AsyncState.vue'
import PageSection from '@/components/PageSection.vue'
import { api } from '@/lib/api'
import { notify } from '@/lib/shopify'
import type { Settings } from '@/types/api'

const loading = ref(true)
const saving = ref(false)
const error = ref<string | null>(null)
const saveError = ref<string | null>(null)
const saveSuccess = ref<string | null>(null)

const form = ref<Settings>({
  featureEnabled: false,
  defaultMessage: '',
})

const load = async () => {
  loading.value = true
  error.value = null

  try {
    const settings = await api.getSettings()
    form.value = { ...form.value, ...settings }
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Unable to load settings.'
  } finally {
    loading.value = false
  }
}

const save = async () => {
  saving.value = true
  saveError.value = null
  saveSuccess.value = null

  try {
    const updated = await api.updateSettings(form.value)
    form.value = { ...form.value, ...updated }
    saveSuccess.value = 'Settings saved successfully.'
    notify('Settings saved.')
  } catch (err) {
    saveError.value = err instanceof Error ? err.message : 'Unable to save settings.'
    notify('Unable to save settings.', true)
  } finally {
    saving.value = false
  }
}

const onFeatureChange = (event: Event) => {
  const target = event.target as HTMLSelectElement | null
  if (!target) return
  form.value.featureEnabled = target.value === 'true'
}

const onMessageChange = (event: Event) => {
  const target = event.target as HTMLInputElement | null
  if (!target) return
  form.value.defaultMessage = target.value
}

onMounted(() => {
  void load()
})
</script>

<template>
  <PageSection heading="Settings" description="Manage backend-driven configuration.">
    <AsyncState :loading="loading" :error="error" :on-retry="load">
      <s-stack gap="base">
        <s-select
          label="Feature mode"
          :value="form.featureEnabled ? 'true' : 'false'"
          @change="onFeatureChange"
        >
          <s-option value="true">Enabled</s-option>
          <s-option value="false">Disabled</s-option>
        </s-select>
        <s-text-field
          label="Default message"
          :value="form.defaultMessage"
          placeholder="Hello from your app"
          @input="onMessageChange"
        ></s-text-field>
        <s-inline gap="base">
          <s-button variant="primary" :disabled="saving" @click="save">
            {{ saving ? 'Saving...' : 'Save settings' }}
          </s-button>
          <s-text v-if="saveSuccess" tone="subdued">{{ saveSuccess }}</s-text>
        </s-inline>
        <s-banner v-if="saveError" tone="critical" heading="Save failed">
          <s-text>{{ saveError }}</s-text>
        </s-banner>
      </s-stack>
    </AsyncState>
  </PageSection>
</template>
