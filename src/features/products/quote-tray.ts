/* The quotation list at the lower edge of the Products page. */

import { $ } from '@/lib/dom'
import type { Scope } from '@/lib/scope'
import { publicUrl } from '@/lib/asset-url'
import { quote } from '@/features/quote/quote-store'
import { iconMarkup } from '@/icons/markup'
import { x } from '@/icons/paths'
import { escapeText } from '@/features/products/shared'

/** changed: the list is another one now. Gives back a function that opens or closes the list */
export function mountQuoteTray(scope: Scope, changed: () => void): (open: boolean) => void {
  const tray = $('.tray'),
    list = $('.tray-list'),
    rows = $('ul', list),
    knobT = $('.tray-open'),
    lift = (on) => {
      tray.classList.toggle('open', on)
      list.inert = !on
      knobT.setAttribute('aria-expanded', on)
    }
  const picture = (q) =>
    q.image && /^[\w/.-]+$/.test(q.image)
      ? `<img src="${publicUrl(q.image)}" alt="" width="56" height="56">`
      : '<i></i>'
  scope.end(
    quote.on((L) => {
      tray.hidden = !L.length
      if (!L.length) lift(false)
      $('.tray-pics').innerHTML = L.slice(-4).map(picture).join('')
      $('.tray-count').textContent = `${L.length} ${L.length === 1 ? 'product' : 'products'} chosen`
      rows.innerHTML = L.map(
        (q, i) =>
          `<li>${picture(q)}<div><b>${escapeText(q.name)}</b><small>${escapeText(q.choice || '')}</small></div><button type="button" data-i="${i}" aria-label="Remove ${escapeText(q.name)}">${iconMarkup(x)}</button></li>`,
      ).join('')
      changed()
    }),
  )
  scope.on(knobT, 'click', () => lift(!tray.classList.contains('open')))
  scope.on(rows, 'click', (e) => {
    const b = e.target.closest('button')
    if (b) quote.drop(quote.list()[b.dataset.i].id)
  })
  scope.on($('[data-empty]'), 'click', () => quote.empty())
  scope.on(document, 'pointerdown', (e) => {
    if (tray.classList.contains('open') && !tray.contains(e.target)) lift(false)
  })

  return lift
}
