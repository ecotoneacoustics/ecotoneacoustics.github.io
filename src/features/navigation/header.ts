/* The header on every page: the menu for small screens, and a bar that takes the colors of the section below it. */

import { $, $$ } from '@/lib/dom'
import type { Scope } from '@/lib/scope'
import { smooth } from '@/features/scroll/smooth-scroll'

/** opens or closes the menu for small screens */
export function toggleMenu(open: boolean): void {
  const burger = $('.burger')
  if (!burger || burger.getAttribute('aria-expanded') === String(open)) return
  burger.setAttribute('aria-expanded', open)
  burger.setAttribute('aria-label', open ? 'Close the menu' : 'Open the menu')
  $('#menu').classList.toggle('open', open)
  $('.top').classList.toggle('open', open)
  if (open) smooth.lenis?.stop()
  else smooth.lenis?.start()
  document.body.style.overflow = open ? 'hidden' : ''
}

export function mountHeader(scope: Scope): void {
  const burger = $('.burger')
  scope.on(burger, 'click', () => toggleMenu(burger.getAttribute('aria-expanded') !== 'true'))
  scope.on(window, 'keydown', (e) => {
    if (e.key === 'Escape' && $('#menu').classList.contains('open')) {
      toggleMenu(false)
      burger.focus()
    }
  })
  scope.on(matchMedia('(min-width: 1001px)'), 'change', () => toggleMenu(false))
  scope.on(window, 'pageshow', (e) => {
    if (e.persisted) toggleMenu(false)
  })
}

/** the look of the bar on the page that is open */
export function mountHeaderTone(scope: Scope): void {
  const top = $('.top')
  // clear over the first screen, compact and solid from then on
  const bar = () => top.classList.toggle('solid', scrollY > innerHeight * 0.09)
  scope.on(window, 'scroll', bar, { passive: true })
  bar()
  // it has the colors of the section below it
  top.dataset.tone = $('main [data-tone]')?.dataset.tone ?? 'dark'
  top.classList.remove('glass')
  const filmOn = () => document.documentElement.classList.contains('film')
  const parts = $$('main > [data-tone], .end')
  const inside = new Set<Element>()
  const under = scope.watch(
    new IntersectionObserver(
      (list) => {
        for (const e of list) {
          if (e.isIntersecting) inside.add(e.target)
          else inside.delete(e.target)
        }
        // where two overlap, the later one lies on top. The rooms of the film lie over the page all the time, but they are only seen when one is open
        const el = parts.filter((e) => inside.has(e) && !(filmOn() && e.classList.contains('room'))).pop()
        if (!el) return
        top.dataset.tone = el.dataset.tone
        top.classList.toggle('glass', !(filmOn() && el.classList.contains('reel')))
      },
      { rootMargin: '-4% 0px -95.5% 0px' },
    ),
  )
  parts.forEach((e) => under.observe(e))
}
