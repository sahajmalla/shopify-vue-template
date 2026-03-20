import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import AppShell from '@/components/AppShell.vue'
import { createMemoryHistory, createRouter } from 'vue-router'

describe('AppShell', () => {
  it('renders the app shell', async () => {
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [{ path: '/', component: { template: '<div />' } }],
    })
    await router.push('/')
    await router.isReady()

    const wrapper = mount(AppShell, {
      global: {
        plugins: [router],
      },
      slots: {
        default: '<div>Slot</div>',
      },
    })
    expect(wrapper.text()).toContain('Shopify Embedded App')
  })
})
