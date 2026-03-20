import type { ShopifyGlobal } from '../lib/shopify'

declare global {
  interface Window {
    shopify?: ShopifyGlobal
  }

  const shopify: ShopifyGlobal | undefined
}

export {}
