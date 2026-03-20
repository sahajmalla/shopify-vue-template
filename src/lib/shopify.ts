export type ShopifyGlobal = {
  idToken?: () => Promise<string>
  sessionToken?: {
    get: () => Promise<string>
  }
  toast?: (options: { message: string; isError?: boolean; duration?: number }) => void
}

const missingMessage =
  'Shopify App Bridge is not available. Ensure the app-bridge.js script is loaded and the app is running inside Shopify Admin.'

export const getShopifyGlobal = (): ShopifyGlobal => {
  if (typeof window === 'undefined' || !window.shopify) {
    throw new Error(missingMessage)
  }

  return window.shopify
}

export const getSessionToken = async (): Promise<string> => {
  const shopify = getShopifyGlobal()

  if (shopify.idToken) {
    return shopify.idToken()
  }

  if (shopify.sessionToken?.get) {
    return shopify.sessionToken.get()
  }

  throw new Error(
    'No session token API is available on the Shopify global. Update App Bridge or check that the app is embedded.',
  )
}

export const notify = (message: string, isError = false): void => {
  try {
    const shopify = getShopifyGlobal()
    shopify.toast?.({ message, isError })
  } catch (error) {
    if (isError) {
      console.error(message)
    } else {
      console.info(message)
    }
  }
}
