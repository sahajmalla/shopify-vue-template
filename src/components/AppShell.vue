<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const appBridgeReady = ref(false)
const apiKeyPresent = ref(true)

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Settings', href: '/settings' },
  { label: 'Health Check', href: '/health' },
]

const appName = computed(() => 'Shopify Embedded App')

onMounted(() => {
  appBridgeReady.value = typeof window !== 'undefined' && Boolean(window.shopify)
  const apiKey = document.querySelector('meta[name="shopify-api-key"]')?.getAttribute('content')
  apiKeyPresent.value = Boolean(apiKey)
})
</script>

<template>
  <s-page>
    <s-section>
      <s-stack gap="base">
        <s-inline align="space-between" gap="base">
          <s-stack gap="small">
            <s-heading>{{ appName }}</s-heading>
            <s-text tone="subdued">Vue 3 + Vite + TypeScript, Polaris Web Components</s-text>
          </s-stack>
          <s-inline gap="base">
            <s-badge v-if="appBridgeReady" tone="success">App Bridge ready</s-badge>
            <s-badge v-else tone="critical">App Bridge missing</s-badge>
          </s-inline>
        </s-inline>
        <s-inline gap="base">
          <s-link
            v-for="item in navItems"
            :key="item.href"
            :href="item.href"
            :aria-current="route.path === item.href ? 'page' : undefined"
          >
            {{ item.label }}
          </s-link>
        </s-inline>
        <s-banner v-if="!apiKeyPresent" tone="critical" heading="Missing Shopify API key">
          <s-text> Add <code>VITE_SHOPIFY_API_KEY</code> so App Bridge can initialize. </s-text>
        </s-banner>
      </s-stack>
    </s-section>
    <slot />
  </s-page>
</template>
