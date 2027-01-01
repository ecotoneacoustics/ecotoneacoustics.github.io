/* The Products page: puts its parts together and follows links to a category, a product or the list. */

import { $ } from '@/lib/dom'
import type { Scope } from '@/lib/scope'
import { quote } from '@/features/quote/quote-store'
import { mountMakerStrip } from '@/features/products/maker-strip'
import { mountProductCards } from '@/features/products/product-cards'
import { mountProductFilters } from '@/features/products/product-filters'
import { mountQuoteTray } from '@/features/products/quote-tray'
import type { ShopCatalogue } from '@/types/content'

export function mountProductsPage(scope: Scope, R: ShopCatalogue): void {
  const goods = Object.fromEntries(R.products.map((p) => [p.id, p]))
  const cards = mountProductCards(scope, R)
  const filters = mountProductFilters(scope, R, cards)
  mountMakerStrip(scope, (maker) => filters.set('maker', maker))
  const lift = mountQuoteTray(scope, () => R.products.forEach(cards.mark))

  filters.sort(true)
  const arrive = () => {
    const h = decodeURIComponent(location.hash.slice(1))
    if (h === 'quote') {
      if (quote.list().length) lift(true)
      return
    }
    if (R.kind[h]) {
      filters.state.cat = h
      filters.clear()
      filters.sort(true)
      scope.frame(() => filters.go(filters.shelfTop()))
    } else if (goods[h]) {
      const c: any = cards.element(h)
      if (c.hidden) {
        filters.state.cat = ''
        filters.clear()
        filters.sort(true)
      }
      scope.frame(() => {
        filters.go(c.getBoundingClientRect().top + scrollY - filters.bar.offsetHeight - 90)
        if (matchMedia('(max-width: 760px)').matches) c.parentElement.scrollTo({ left: c.offsetLeft - 20 })
        c.classList.remove('seen')
        void c.offsetWidth
        c.classList.add('seen')
      })
    }
  }
  arrive()
  scope.on(window, 'hashchange', arrive)
  scope.on($('.board'), 'click', (e) => {
    const a = e.target.closest('a')
    if (a && a.hash === location.hash) {
      e.preventDefault()
      arrive()
    }
  })
}
