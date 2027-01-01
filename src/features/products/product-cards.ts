/* The cards of the products: their finishes, and the button that puts a product on the quotation list. The cards themselves are in the page already. */

import { $, $$ } from '@/lib/dom'
import type { Scope } from '@/lib/scope'
import { publicUrl } from '@/lib/asset-url'
import { quote } from '@/features/quote/quote-store'
import { iconMarkup } from '@/icons/markup'
import { check } from '@/icons/paths'
import { calm, productPicture, tell, type Cards, type ShopCatalogue } from '@/features/products/shared'

export function mountProductCards(scope: Scope, R: ShopCatalogue): Cards {
  const goods = Object.fromEntries(R.products.map((p) => [p.id, p]))
  const cards = Object.fromEntries($$('.good').map((c) => [c.id, c]))
  // the finish that is chosen for each product
  const pick: Record<string, string> = {}
  for (const p of R.products) pick[p.id] = cards[p.id].dataset.finish
  const finish = (p) => p.finishes.find((f) => f.id === pick[p.id]) || p.finishes[0],
    key = (p) => `${p.id}/${finish(p).id}`,
    choice = (p) => (p.finishes.length > 1 ? finish(p).name : '')
  const entry = (p) => ({
    id: key(p),
    name: p.name,
    kind: R.kind[p.cat],
    choice: choice(p),
    image: productPicture(p, finish(p).id, 'small'),
    link: `products/#${p.id}`,
    product: p.id,
  })

  // ---------------------------------------------------------------- the cards
  function show(p) {
    const c = cards[p.id],
      f = finish(p),
      img = $('.good-pic img:not(.old)', c)
    if (c.dataset.finish !== f.id) {
      c.dataset.finish = f.id
      const n = new Image()
      n.sizes = img.sizes
      n.srcset = `${publicUrl(productPicture(p, f.id, 'card'))} 640w, ${publicUrl(productPicture(p, f.id, 'large'))} 1120w`
      n.src = publicUrl(productPicture(p, f.id, 'card'))
      n.alt = `${p.name}, ${f.name}`
      n.width = 640
      n.height = 480
      c.asked = n
      const put = () => {
        if (c.asked !== n) return
        $$('.old', c).forEach((o) => o.remove())
        img.before(n)
        scope.frame(() => {
          img.classList.add('old')
          scope.delay(() => img.remove(), calm() ? 0 : 460)
        })
      }
      n.decode().then(put, put)
    }
    $$('[data-finish]', c).forEach((b) => b.setAttribute('aria-pressed', b.dataset.finish === f.id))
    marked(p)
  }
  function marked(p) {
    const c = cards[p.id],
      on = quote.has(key(p)),
      b = $('[data-add]', c)
    if (c.classList.contains('in') === on && b.hasAttribute('aria-pressed')) return
    c.classList.toggle('in', on)
    b.classList.toggle('line', on)
    b.setAttribute('aria-pressed', on)
    b.innerHTML = on ? `${iconMarkup(check)}<span>In your quote</span>` : '<span>Add to quote</span>'
  }
  function toggle(p, from) {
    if (quote.has(key(p))) {
      quote.drop(key(p))
      tell(`${p.name} removed from your quotation list`)
      return
    }
    quote.add(entry(p))
    tell(`${[p.name, choice(p)].filter(Boolean).join(', ')}, added to your quotation list`)
    if (!calm()) fly(from, publicUrl(productPicture(p, finish(p).id, 'small')))
  }
  function fly(from, src) {
    const a = from.getBoundingClientRect(),
      i = new Image()
    i.src = src
    i.className = 'flying'
    const s = Math.min(a.width, a.height, 260)
    Object.assign(i.style, {
      left: a.left + (a.width - s) / 2 + 'px',
      top: a.top + (a.height - s) / 2 + 'px',
      width: s + 'px',
      height: s + 'px',
    })
    scope.put(i)
    scope.frame(() => {
      const t = $('.tray-pics').getBoundingClientRect(),
        y = innerHeight - 74,
        x = Math.max(20, t.left),
        dx = x - (a.left + (a.width - s) / 2),
        dy = y - (a.top + (a.height - s) / 2),
        k = 44 / s
      i.style.transformOrigin = '0 0'
      i.animate(
        [
          { transform: 'none', opacity: 0.96 },
          { transform: `translate(${dx * 0.55}px, ${dy * 0.32}px) scale(${(1 + k) / 2.1})`, opacity: 1, offset: 0.5 },
          { transform: `translate(${dx}px, ${dy}px) scale(${k})`, opacity: 0.9 },
        ],
        { duration: 760, easing: 'cubic-bezier(.5, 0, .2, 1)' },
      )
        .finished.catch(() => {})
        .then(() => i.remove())
    })
  }
  scope.on($('.pd-shelves'), 'click', (e) => {
    const c = e.target.closest('.good'),
      b = e.target.closest('button'),
      p = c && goods[c.id]
    if (!p || !b) return
    if (b.dataset.finish) {
      pick[p.id] = b.dataset.finish
      show(p)
    } else if ('add' in b.dataset) toggle(p, $('.good-pic', c))
  })

  return { pick, show, mark: marked, element: (p) => cards[typeof p === 'string' ? p : p.id] }
}
