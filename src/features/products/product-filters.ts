/* Categories and filters of the Products page. On wide screens the filters open below their buttons, on phones they stand in one sheet (filter-sheet.ts). */

import { ScrollTrigger } from '@/lib/gsap'
import { $, $$ } from '@/lib/dom'
import type { Scope } from '@/lib/scope'
import { smooth } from '@/features/scroll/smooth-scroll'
import { iconMarkup } from '@/icons/markup'
import { chevronDown, x } from '@/icons/paths'
import { mountFilterSheet } from '@/features/products/filter-sheet'
import { filterSets, tone } from '@/features/products/filter-sets'
import { calm, escapeText, tell, type Cards, type ShopCatalogue, type ShopProduct } from '@/features/products/shared'

const many = (n: number) => `${n} ${n === 1 ? 'product' : 'products'}`

export function mountProductFilters(scope: Scope, R: ShopCatalogue, cards: Cards) {
  const SETS = filterSets(R)
  const goods = Object.fromEntries(R.products.map((p) => [p.id, p]))
  const go = (y: number) => {
    if (smooth.lenis) smooth.lenis.scrollTo(y, { duration: calm() ? 0 : 0.9 })
    else scrollTo({ top: y, behavior: calm() ? 'auto' : 'smooth' })
  }
  const K = Object.keys(SETS),
    state: Record<string, string> = { cat: '' }
  for (const k of K) state[k] = ''
  const fits = (p, skip?, s: any = state) =>
      (skip === 'cat' || !s.cat || p.cat === s.cat) && K.every((k) => k === skip || !s[k] || SETS[k].test(p, s[k])),
    count = (skip?, test?: ((p: ShopProduct) => boolean) | null, s?) =>
      R.products.filter((p) => fits(p, skip, s) && (!test || test(p))).length
  const bar = $('.pd-bar'),
    tabs = $$('.pd-cats .chip'),
    more = $('.pd-more'),
    none = $('.pd-none'),
    row = document.createElement('div'),
    wipe = document.createElement('button'),
    panel = document.createElement('div')
  let unfolded = ''
  row.className = 'pd-picks'
  row.innerHTML = K.map(
    (k) =>
      `<button type="button" class="chip" data-k="${k}" aria-expanded="false" aria-controls="pd-panel"><span>${SETS[k].name}</span>${iconMarkup(chevronDown)}</button>`,
  ).join('')
  wipe.type = 'button'
  wipe.className = 'pd-wipe'
  wipe.dataset.clear = ''
  wipe.innerHTML = `${iconMarkup(x)}<span>Clear</span>`
  wipe.setAttribute('aria-label', 'Clear the filters')
  wipe.hidden = true
  scope.put(row, more)
  scope.put(wipe, more)
  panel.className = 'pd-panel paper'
  panel.id = 'pd-panel'
  panel.hidden = true
  panel.setAttribute('role', 'group')
  scope.put(panel, $('.wrap', bar))
  const knobs = $$('.chip', row)

  function sort(quick?) {
    const run = () => {
      for (const s of $$('.shelf')) {
        let any = false
        for (const c of $$('.good', s)) {
          const ok = fits(goods[c.id])
          c.hidden = !ok
          any = any || ok
        }
        s.hidden = !any
        $('.goods', s).scrollLeft = 0
      } // on phones a shelf begins at its first product again
      const n = count()
      none.hidden = n > 0
      if (state.colour)
        for (const p of R.products)
          if (fits(p) && !tone(state.colour)[2].includes(cards.pick[p.id])) {
            cards.pick[p.id] = p.finishes.find((f) => tone(state.colour)[2].includes(f.id))!.id
            cards.show(p)
          }
    }
    if (!quick && document.startViewTransition && !calm()) document.startViewTransition(run)
    else run()
    const n = count(),
      on = K.some((k) => state[k])
    wipe.hidden = !on
    tell(many(n))
    tabs.forEach((b) => {
      b.setAttribute('aria-pressed', b.dataset.cat === state.cat)
      const m = count('cat', (p) => !b.dataset.cat || p.cat === b.dataset.cat)
      $('small', b).textContent = m
      b.classList.toggle('faint', !m)
    })
    knobs.forEach((b) => {
      const v = state[b.dataset.k],
        s = SETS[b.dataset.k]
      b.setAttribute('aria-pressed', !!v)
      $('span', b).textContent = v ? s.say(v) : s.name
      b.setAttribute('aria-label', v ? `${s.name}: ${s.say(v)}` : s.name)
    })
    sheet.update(n)
    $$('.maker').forEach((b) => b.setAttribute('aria-pressed', b.dataset.maker === state.maker))
    scope.delay(() => ScrollTrigger.refresh(), quick ? 0 : 700)
  }
  /** the choices of one filter, under its button. Only what would find something is offered */
  function unfold(k) {
    unfolded = k
    panel.hidden = !k
    knobs.forEach((b) => b.setAttribute('aria-expanded', b.dataset.k === k))
    if (!k) return
    const s = SETS[k],
      b = knobs.find((b) => b.dataset.k === k)
    panel.setAttribute('aria-label', s.name)
    panel.innerHTML = s
      .of()
      .map((v): [string, number] => [v, count(k, (p) => s.test(p, v))])
      .filter(([v, n]) => n || state[k] === v)
      .map(
        ([v, n]) =>
          `<button type="button" class="chip" data-v="${escapeText(v)}" aria-pressed="${state[k] === v}">${s.dot ? `<i style="--c:${s.dot(v)}"></i>` : ''}${escapeText(s.say(v))} <small>${n}</small></button>`,
      )
      .join('')
    const w = panel.parentElement!.getBoundingClientRect(),
      x = b.getBoundingClientRect().left - w.left
    panel.style.setProperty(
      '--x',
      Math.max(
        0,
        Math.min(x, w.width - panel.offsetWidth - parseFloat(getComputedStyle(panel.parentElement!).paddingRight)),
      ) + 'px',
    )
  }
  const clear = () => {
      for (const k of K) state[k] = ''
    },
    shelfTop = () => $('.pd-shelves').getBoundingClientRect().top + scrollY - bar.offsetHeight - 66
  /** back to the first shelf, when one stands further down, or when the bar has not arrived at the top yet */
  const up = () => {
    const y = shelfTop()
    if (scrollY > y + 4) go(y)
  }
  const set = (k, v) => {
    state[k] = state[k] === v ? '' : v
    sort()
    up()
  }
  tabs.forEach((b) =>
    scope.on(b, 'click', () => {
      unfold('')
      state.cat = b.dataset.cat
      if (!count()) clear()
      sort()
      const y = shelfTop()
      if (scrollY > y + 4 || innerHeight * 0.8 < $('.pd-shelves').getBoundingClientRect().top) go(y)
      const r = b.parentElement
      r.scrollTo({ left: b.offsetLeft - (r.clientWidth - b.offsetWidth) / 2, behavior: calm() ? 'auto' : 'smooth' })
    }),
  )
  scope.on(row, 'click', (e) => {
    const b = e.target.closest('.chip')
    if (b) unfold(unfolded === b.dataset.k ? '' : b.dataset.k)
  })
  scope.on(panel, 'click', (e) => {
    const b = e.target.closest('.chip')
    if (!b) return
    const k = unfolded
    unfold('')
    set(k, b.dataset.v)
    knobs.find((b) => b.dataset.k === k).focus({ preventScroll: true })
  })
  scope.on(document, 'click', (e) => {
    if (e.target.closest('[data-clear]')) {
      unfold('')
      clear()
      if (!count()) state.cat = ''
      sort()
      up()
    }
  })
  scope.on(document, 'pointerdown', (e) => {
    if (unfolded && !e.target.closest('.pd-panel, .pd-picks')) unfold('')
  })
  scope.on(window, 'keydown', (e) => {
    if (e.key === 'Escape' && unfolded) {
      const b = knobs.find((b) => b.dataset.k === unfolded)
      unfold('')
      b.focus()
    }
  })
  scope.on(
    more,
    'scroll',
    () => {
      if (unfolded) unfold('')
    },
    { passive: true },
  )
  scope.on(window, 'resize', () => {
    if (unfolded) unfold(unfolded)
  })

  const sheet = mountFilterSheet(scope, {
    bar,
    sets: SETS,
    state,
    count,
    many,
    apply(chosen) {
      for (const k of K) state[k] = chosen[k]
      sort()
      up()
    },
    closeOthers: () => unfold(''),
  })
  return { state, clear, sort, set, go, shelfTop, bar }
}
