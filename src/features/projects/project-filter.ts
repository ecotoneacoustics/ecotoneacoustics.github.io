/* Projects: shows one category. ?show=Cinema in the address chooses it. */

import { gsap, ScrollTrigger } from '@/lib/gsap'
import { $, $$ } from '@/lib/dom'
import type { Scope } from '@/lib/scope'
import { device } from '@/engine/core/device'

export function mountProjectFilter(scope: Scope): void {
  const filter = $('.p-filter')
  if (!filter) return

  const folio = $('.folio'),
    pieces = $$('.piece', folio),
    none = $('.p-none'),
    said = $('.sr', filter),
    buttons = $$('button', filter),
    of = (p, kind) => p.dataset.kind.split('|').includes(kind) // a project can be in several categories
  const show = (kind, still?) => {
    buttons.forEach((b) => b.setAttribute('aria-pressed', b.dataset.kind === kind))
    const mine = pieces.filter((p) => !kind || of(p, kind)),
      change = () => {
        folio.classList.toggle('chosen', !!kind)
        folio.hidden = !mine.length
        none.hidden = !!mine.length
        $('.eyebrow', none).textContent = kind
        pieces.forEach((p) => {
          p.hidden = !mine.includes(p)
        })
        mine.forEach((p, i) => p.style.setProperty('--n', i))
        ScrollTrigger.refresh()
      }
    if (still || device.reduced) return change()
    said.textContent = `${mine.length} ${mine.length === 1 ? 'project' : 'projects'}`
    gsap.to([folio, none], {
      opacity: 0,
      duration: 0.22,
      ease: 'power1.in',
      onComplete: () => {
        change()
        $$('[data-frame]', folio).forEach((f) => gsap.set([f, ...$$('img', f)], { clearProps: 'clipPath,scale' }))
        gsap.fromTo(
          [folio, none],
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', clearProps: 'transform' },
        )
      },
    })
    const u = new URL(location.href)
    kind ? u.searchParams.set('show', kind) : u.searchParams.delete('show')
    history.replaceState(null, '', u)
  }
  scope.on(filter, 'click', (e) => {
    const b = e.target.closest('button')
    if (b) show(b.dataset.kind)
  })
  scope.on(none, 'click', (e) => {
    if (!e.target.closest('button')) return
    show('')
    buttons[0].focus({ preventScroll: true })
  })
  const first = new URLSearchParams(location.search).get('show')
  if (first && buttons.some((b) => b.dataset.kind === first)) show(first, true)
}
