import type { Router } from 'vue-router'

export const installShopifyNavigation = (router: Router): void => {
  const handleNavigate = (event: Event) => {
    const path = typeof event.composedPath === 'function' ? event.composedPath() : []
    const targetWithHref = path.find((item) =>
      item instanceof HTMLElement ? item.hasAttribute('href') : false,
    ) as HTMLElement | undefined
    const href = targetWithHref?.getAttribute('href')

    if (!href) {
      return
    }

    if (href.startsWith('http://') || href.startsWith('https://')) {
      window.open(href, '_blank', 'noopener')
      return
    }

    void router.push(href)
  }

  document.addEventListener('shopify:navigate', handleNavigate)
}
