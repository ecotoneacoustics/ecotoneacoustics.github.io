/* On phones all filters stand in one sheet that comes up from below. Nothing changes on the page until Apply is pressed. */

import { $, $$ } from '@/lib/dom'
import type { Scope } from '@/lib/scope'
import { smooth } from '@/features/scroll/smooth-scroll'
import { iconMarkup } from '@/icons/markup'
import { adjustmentsHorizontal, x } from '@/icons/paths'
import type { FilterSet } from '@/features/products/filter-sets'
import { calm, escapeText, type ShopProduct } from '@/features/products/shared'

interface FilterPage {
  /** the bar above the products, where the button goes */
  bar: HTMLElement
  sets: Record<string, FilterSet>
  /** what is applied now */
  state: Record<string, string>
  /** how many products fit. skip: a filter that does not count */
  count(skip: string, test: ((p: ShopProduct) => boolean) | null, state: Record<string, string>): number
  many(n: number): string
  apply(chosen: Record<string, string>): void
  closeOthers(): void
}

/** gives back a function that shows on the page what is applied */
export function mountFilterSheet(scope: Scope, page: FilterPage): { update(n: number): void } {
  const { bar, sets: SETS, state, count, many } = page
  const K = Object.keys(SETS)
  // ---- on phones all filters stand in one sheet that comes up from below. Nothing changes on the page until Apply is pressed
  const sheet = document.createElement('dialog'),
    sift = document.createElement('div')
  let draft: Record<string, string> = { ...state }
  sift.className = 'pd-sift'
  sift.innerHTML = `<button type="button" class="chip pd-open-sheet" aria-haspopup="dialog">${iconMarkup(adjustmentsHorizontal)}<span>Filter</span><small></small></button><span class="pd-chosen"></span><span class="pd-sum"></span>`
  scope.put(sift, $('.wrap', bar))
  sheet.className = 'pd-sheet paper'
  sheet.setAttribute('aria-labelledby', 'sheet-title')
  sheet.dataset.lenisPrevent = ''
  sheet.innerHTML = `<div class="sheet-head"><h2 id="sheet-title">Filter</h2><button type="button" class="sheet-shut" aria-label="Close the filters">${iconMarkup(x)}</button></div><div class="sheet-body">${K.map(
    (k) =>
      `<fieldset class="sheet-set"><legend>${SETS[k].name}</legend><div class="chips">${SETS[k]
        .of()
        .map(
          (v) =>
            `<button type="button" class="chip" data-k="${k}" data-v="${escapeText(v)}">${SETS[k].dot ? `<i style="--c:${SETS[k].dot(v)}"></i>` : ''}${escapeText(SETS[k].say(v))} <small></small></button>`,
        )
        .join('')}</div></fieldset>`,
  ).join(
    '',
  )}</div><div class="sheet-foot"><button type="button" class="button line sheet-reset">Reset</button><button type="button" class="button prime sheet-apply"><span></span></button></div>`
  scope.put(sheet)
  scope.end(() => {
    if (sheet.open) hold(false)
  })
  const choices = $$('.sheet-set .chip', sheet),
    apply = $('.sheet-apply', sheet),
    reset = $('.sheet-reset', sheet),
    opener = $('.pd-open-sheet', sift),
    chosen = $('.pd-chosen', sift)
  /** the sheet: what is chosen in it, and how many products each choice would leave */
  const mark = () => {
    choices.forEach((b) => {
      const { k, v } = b.dataset,
        on = draft[k] === v,
        n = count(k, (p) => SETS[k].test(p, v), draft)
      b.setAttribute('aria-pressed', on)
      b.disabled = !n && !on
      $('small', b).textContent = n
    })
    const n = count('', null, draft)
    $('span', apply).textContent = n ? `Apply, ${many(n)}` : 'No product matches'
    apply.disabled = !n
    reset.disabled = !K.some((k) => draft[k])
  }
  /** the page: what is applied */
  function update(n) {
    const on = K.filter((k) => state[k])
    $('small', opener).textContent = on.length || ''
    opener.setAttribute('aria-label', on.length ? `Filter, ${on.length} applied` : 'Filter')
    $('.pd-sum', sift).textContent = many(n)
    chosen.innerHTML = on
      .map(
        (k) =>
          `<button type="button" class="chip" data-k="${k}" aria-label="Remove the filter ${escapeText(SETS[k].name)}: ${escapeText(SETS[k].say(state[k]))}">${SETS[k].dot ? `<i style="--c:${SETS[k].dot(state[k])}"></i>` : ''}${escapeText(SETS[k].say(state[k]))}${iconMarkup(x)}</button>`,
      )
      .join('')
  }
  const hold = (on) => {
    if (on) smooth.lenis?.stop()
    else smooth.lenis?.start()
    document.documentElement.style.overflow = on ? 'hidden' : ''
  }
  const shutSheet = (then?: () => void) => {
    if (!sheet.open || sheet.classList.contains('goes')) return
    const end = () => {
      sheet.classList.remove('goes')
      sheet.style.cssText = ''
      sheet.close()
      hold(false)
      opener.focus({ preventScroll: true })
      if (then) then()
    }
    if (calm()) return end()
    sheet.classList.add('goes')
    scope.delay(end, 250)
  }
  scope.on(opener, 'click', () => {
    draft = { ...state }
    mark()
    hold(true)
    sheet.showModal()
    $('.sheet-body', sheet).scrollTop = 0
  })
  scope.on($('.sheet-shut', sheet), 'click', () => shutSheet())
  scope.on(sheet, 'cancel', (e) => {
    e.preventDefault()
    shutSheet()
  })
  scope.on(sheet, 'click', (e) => {
    if (e.target === sheet) {
      const r = sheet.getBoundingClientRect()
      if (e.clientY < r.top || e.clientX < r.left || e.clientX > r.right) shutSheet()
    }
  })
  scope.on($('.sheet-body', sheet), 'click', (e) => {
    const b = e.target.closest('.chip')
    if (!b) return
    const { k, v } = b.dataset
    draft[k] = draft[k] === v ? '' : v
    mark()
  })
  scope.on(reset, 'click', () => {
    for (const k of K) draft[k] = ''
    mark()
    choices[0].focus({ preventScroll: true })
  })
  scope.on(apply, 'click', () =>
    shutSheet(() => {
      page.apply(draft)
    }),
  )
  scope.on(chosen, 'click', (e) => {
    const b = e.target.closest('.chip')
    if (b) {
      page.apply({ ...state, [b.dataset.k]: '' })
      opener.focus({ preventScroll: true })
    }
  })
  // the head of the sheet can be pulled down to close it
  {
    const head = $('.sheet-head', sheet)
    let y0: any = null,
      y = 0,
      t0 = 0
    scope.on(head, 'pointerdown', (e) => {
      if (e.target.closest('button')) return
      y0 = e.clientY
      y = 0
      t0 = e.timeStamp
      head.setPointerCapture(e.pointerId)
      sheet.style.animation = 'none'
    })
    scope.on(head, 'pointermove', (e) => {
      if (y0 === null) return
      y = Math.max(0, e.clientY - y0)
      sheet.style.transform = `translateY(${y}px)`
    })
    for (const n of ['pointerup', 'pointercancel'])
      scope.on(head, n, (e) => {
        if (y0 === null) return
        y0 = null
        const quick = y / Math.max(1, e.timeStamp - t0) > 0.5
        if (n === 'pointerup' && (y > 110 || (quick && y > 24))) {
          sheet.style.cssText = `--pull: ${y}px`
          return shutSheet()
        }
        sheet.style.transition = 'transform .35s cubic-bezier(.16, 1, .3, 1)'
        sheet.style.transform = ''
        scope.delay(() => {
          if (sheet.open && y0 === null) sheet.style.transition = ''
        }, 360)
      })
  }
  scope.on(matchMedia('(max-width: 760px), (max-height: 500px) and (pointer: coarse)'), 'change', (e) => {
    page.closeOthers()
    if (!e.matches) shutSheet()
  })

  return { update }
}
