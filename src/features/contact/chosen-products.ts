/* The products from the quotation list, above the questions of the form. */

import { $ } from '@/lib/dom'
import type { Scope } from '@/lib/scope'
import { publicUrl } from '@/lib/asset-url'
import { quote } from '@/features/quote/quote-store'
import { iconMarkup } from '@/icons/markup'
import { x as cross } from '@/icons/paths'

export function mountChosenProducts(scope: Scope, form: any): void {
  const chosen = document.getElementById('chosen')
  if (!chosen) return

  const L = $('ul', chosen),
    more = $('.chosen-more', chosen),
    FEW = 3
  let all = false,
    count = 0 // a long list shows its first three lines, the button opens the rest
  const cut = () => {
    ;[...L.children].forEach((li, i) => {
      li.hidden = !all && i >= FEW
    })
    more.hidden = count <= FEW
    more.setAttribute('aria-expanded', all)
    $('span', more).textContent = all ? 'Show fewer' : `Show all ${count}`
    chosen.classList.toggle('all', all && count > FEW)
  }
  scope.on(more, 'click', () => {
    const from = L.offsetHeight
    all = !all
    if (!all) L.scrollTop = 0
    cut()
    const to = L.offsetHeight
    if (L.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches)
      L.animate(
        [
          { height: from + 'px', overflow: 'hidden' },
          { height: to + 'px', overflow: 'hidden' },
        ],
        { duration: 520, easing: 'cubic-bezier(.16, 1, .3, 1)' },
      )
    if (!all && chosen.getBoundingClientRect().top < 0) chosen.scrollIntoView({ block: 'start' })
  })
  const line = (q) => {
    const li = document.createElement('li'),
      a = document.createElement('a'),
      t = document.createElement('span'),
      s = document.createElement('small'),
      m = document.createElement('input'),
      x = document.createElement('button')
    if (q.image && /^[\w/.-]+$/.test(q.image)) {
      const i = new Image()
      i.src = publicUrl(q.image)
      i.alt = ''
      i.width = 72
      i.height = 54
      a.append(i)
    }
    a.href = publicUrl('products/#') + encodeURIComponent(q.product || '')
    t.textContent = q.name
    s.textContent = q.choice || ''
    t.append(s)
    a.append(t)
    m.type = 'text'
    m.placeholder = 'Amount, m²'
    m.value = q.amount || ''
    m.maxLength = 40
    m.setAttribute('aria-label', `Amount of ${q.name}`)
    m.addEventListener('input', () => quote.amount(q.id, m.value))
    x.type = 'button'
    x.setAttribute('aria-label', `Take ${q.name} off the list`)
    x.innerHTML = iconMarkup(cross)
    x.addEventListener('click', () => quote.drop(q.id))
    li.append(a, m, x)
    return li
  }
  scope.end(
    quote.on((list) => {
      chosen.hidden = !list.length
      count = list.length
      if (count <= FEW) all = false
      const y = L.scrollTop
      L.replaceChildren(...list.map(line))
      L.scrollTop = y
      $('[data-count]', chosen).textContent = `(${count})`
      cut()
    }),
  )
  if (quote.list().length)
    form.elements.about.placeholder = 'For example: a meeting room, about 5 by 7 m, needed in March'
}
