/* The word Inquiry in the header with the number of products on the quotation list. It always leads to the contact page, where the list stands beside the form. */

import { $, $$ } from '@/lib/dom'
import type { Scope } from '@/lib/scope'
import { quote } from '@/features/quote/quote-store'

export function mountQuoteBadge(scope: Scope): void {
  scope.end(
    quote.on((list, fresh) => {
      $$('.picked').forEach((a) => {
        const b = $('b', a)
        b.hidden = !list.length
        b.textContent = list.length
        a.classList.remove('new')
        a.setAttribute(
          'aria-label',
          list.length
            ? `Inquiry: ${list.length} ${list.length === 1 ? 'product' : 'products'} on your list`
            : 'Inquiry',
        )
        if (fresh) {
          void a.offsetWidth // the animation starts again
          a.classList.add('new')
        }
      })
    }),
  )
  scope.on(window, 'storage', (e) => {
    if (e.key === quote.key) quote.reload()
  })
  scope.on(window, 'pageshow', (e) => {
    if (e.persisted) quote.reload()
  })
}
