/* Services: where we are on the page, with a list of all services behind it. */

import { $, $$ } from '@/lib/dom'
import type { Scope } from '@/lib/scope'
import { clamp } from '@/lib/math'

export function mountServiceSwitcher(scope: Scope): void {
  const where = $('.where')
  if (!where) return

  const knob = $('button', where),
    name = $('span', knob),
    line = $('i', knob),
    links = $$('a', where),
    parts = links.map((a) => document.getElementById(a.hash.slice(1))),
    phone = matchMedia('(max-width: 760px)')
  let at = -2 // on phones the switcher comes when the card has arrived
  const list = (open) => {
      where.classList.toggle('open', open)
      knob.setAttribute('aria-expanded', open)
    },
    step = () => {
      const h = innerHeight,
        tops = parts.map((p) => p!.getBoundingClientRect())
      let i = -1
      tops.forEach((r, k) => {
        if (r.top < h * 0.5) i = k
      })
      const past = i === parts.length - 1 && tops[i].bottom < h * 0.6
      where.classList.toggle('on', i >= 0 && !past && (!phone.matches || tops[0].top < h * 0.08))
      if (i < 0) return
      line.style.setProperty('--p', clamp((h * 0.5 - tops[i].top) / tops[i].height).toFixed(3))
      if (i === at) return
      at = i
      name.textContent = parts[i]!.dataset.name
      links.forEach((a, k) => (k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')))
    }
  scope.on(knob, 'click', () => list(!where.classList.contains('open')))
  scope.on(where, 'click', (e) => {
    if (e.target.closest('a')) list(false)
  })
  scope.on(document, 'pointerdown', (e) => {
    if (!where.contains(e.target)) list(false)
  })
  scope.on(window, 'keydown', (e) => {
    if (e.key === 'Escape' && where.classList.contains('open')) {
      list(false)
      knob.focus()
    }
  })
  scope.on(where, 'focusout', (e) => {
    if (e.relatedTarget && !where.contains(e.relatedTarget)) list(false)
  })
  scope.on(window, 'scroll', step, { passive: true })
  scope.on(window, 'resize', step)
  step()
}
