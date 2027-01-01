/* Scrolling: one smooth scroller for the page that is open, driven by the clock of GSAP, links to a place on the page, and the focus that never hides under the bar. */

import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { $, easeInOut } from '@/lib/dom'
import { clamp } from '@/lib/math'
import type { Scope } from '@/lib/scope'
import { device } from '@/engine/core/device'
import { visit } from '@/features/navigation/visit'

/** the scroller of the page that is open, for those who have to stop it for a moment (menu, sheets). null: the browser scrolls by itself */
export const smooth: { lenis: Lenis | null } = { lenis: null }

export function startSmoothScroll(scope: Scope): Lenis {
  const lenis = new Lenis({ autoRaf: false, lerp: 0.11, wheelMultiplier: 1 })
  smooth.lenis = lenis
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.lagSmoothing(0)
  scope.tick((t) => lenis.raf(t * 1000))
  scope.end(() => {
    lenis.destroy()
    if (smooth.lenis === lenis) smooth.lenis = null
  })
  return lenis
}

/** the page is at y now, without a movement */
export function jumpTo(y: number): void {
  scrollTo({ top: y, behavior: 'instant' })
  smooth.lenis?.scrollTo(y, { immediate: true, force: true })
}
/** the place of an element, below the bar where it needs that (scroll-margin-top in the styles) */
const placeOf = (el: Element) =>
  Math.max(0, el.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0))

function go(el: Element, quick = false): void {
  const y = placeOf(el)
  const far = Math.abs(y - scrollY) / innerHeight
  if (quick || !smooth.lenis) return jumpTo(y)
  smooth.lenis.scrollTo(y, { duration: clamp(0.9 + far * 0.16, 1, 2.2), easing: easeInOut })
}

/** scrolling on all pages behind the landing page. closeMenu: what to do before the page moves */
export function mountScroll(scope: Scope, closeMenu: () => void): void {
  if (!device.reduced) startSmoothScroll(scope)
  scope.on(document, 'click', (e) => {
    const a = e.target.closest('a[href*="#"]')
    if (!a || a.pathname !== location.pathname || a.host !== location.host || e.metaKey || e.ctrlKey) return
    const el = document.getElementById(a.hash.slice(1))
    if (!el) return
    e.preventDefault()
    closeMenu()
    go(el)
    history.pushState(null, '', a.hash)
    if (a.classList.contains('skip')) {
      el.tabIndex = -1
      el.focus({ preventScroll: true })
    }
  })
  const land = () => {
    const el = location.hash.length > 1 && document.getElementById(location.hash.slice(1))
    if (el) go(el, true)
  }
  let moved = false
  for (const n of ['wheel', 'touchstart', 'keydown', 'pointerdown'])
    scope.on(
      window,
      n,
      () => {
        moved = true
      },
      { once: true, passive: true },
    )
  const again = visit.returns() // then the page is already at the place where it was left
  scope.on(window, 'popstate', (e) => {
    if (!visit.stays()) return
    if (location.hash) land()
    else jumpTo(e.state?.y ?? 0)
  })
  scope.after(document.fonts.ready, () => {
    if (!moved && !(again && scrollY > 4)) land()
    ScrollTrigger.refresh()
  })
  // with the keyboard: what has the focus never hides under the bar
  scope.on(window, 'focusin', (e) => {
    const el = e.target
    if (!el.matches(':focus-visible') || el.closest('.top, .skip, .where, .stage')) return
    const y = el.getBoundingClientRect().top
    const bar = ($('.top')?.offsetHeight ?? 0) + 24
    if (y < bar && y > -innerHeight) jumpTo(Math.max(0, scrollY + y - bar - 40))
  })
}
