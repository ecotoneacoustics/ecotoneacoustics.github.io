/* The makers: their logos pass by slowly. They can be pushed, and a click shows what we have from that maker. */

import { $ } from '@/lib/dom'
import type { Scope } from '@/lib/scope'
import { calm } from '@/features/products/shared'

export function mountMakerStrip(scope: Scope, choose: (maker: string) => void): void {
  const strip = $('.maker-strip'),
    ul = $('ul', strip)
  if (!strip) return

  let w = 0,
    x = 0,
    speed = 0,
    held = false,
    over = false,
    moved = 0,
    last = 0,
    lastX = 0,
    seen = false,
    raf = 0
  const PACE = 28
  scope.on(strip, 'click', (e) => {
    const b = e.target.closest('.maker')
    if (b && moved < 6) choose(b.dataset.maker)
  })
  if (!calm()) {
    strip.classList.add('runs')
    const first = [...ul.children]
    const fill = () => {
      while (ul.children.length > first.length) ul.lastChild.remove()
      const gap = parseFloat(getComputedStyle(ul).columnGap) || 0
      w = first.reduce((a, l) => a + l.offsetWidth + gap, 0)
      for (let i = Math.ceil(strip.offsetWidth / w); i > 0; i--)
        for (const l of first) {
          const c = l.cloneNode(true)
          c.setAttribute('aria-hidden', 'true')
          $('button', c).tabIndex = -1
          ul.append(c)
        }
    }
    const put = () => {
      x = ((x % w) + w) % w
      ul.style.transform = `translate3d(${-x}px, 0, 0)`
    }
    const run = (t) => {
      raf = seen ? scope.frame(run) : 0
      const d = Math.min(0.05, (t - last) / 1000 || 0)
      last = t
      if (held) return
      const want = over ? 0 : PACE
      speed += (want - speed) * Math.min(1, d * 3.2)
      if (Math.abs(speed) > 0.2) {
        x += speed * d
        put()
      }
    }
    fill()
    scope.on(window, 'resize', () => {
      fill()
      put()
    })
    scope
      .watch(
        new IntersectionObserver(([e]) => {
          seen = e.isIntersecting
          if (seen && !raf) {
            last = performance.now()
            raf = scope.frame(run)
          }
        }),
      )
      .observe(strip)
    scope.on(strip, 'pointerenter', (e) => {
      if (e.pointerType === 'mouse') over = true
    })
    scope.on(strip, 'pointerleave', () => {
      over = false
    })
    scope.on(strip, 'pointerdown', (e) => {
      held = true
      moved = 0
      lastX = e.clientX
      last = e.timeStamp
      speed = 0
    })
    scope.on(strip, 'dragstart', (e) => e.preventDefault())
    scope.on(
      window,
      'pointermove',
      (e) => {
        if (!held) return
        const d = lastX - e.clientX
        if (!d) return
        moved += Math.abs(d)
        x += d
        put()
        speed = speed * 0.6 + (0.4 * d) / Math.max(0.008, (e.timeStamp - last) / 1000)
        last = e.timeStamp
        lastX = e.clientX
        if (moved > 6) strip.classList.add('pushed')
      },
      { passive: true },
    )
    for (const n of ['pointerup', 'pointercancel'])
      scope.on(window, n, () => {
        if (!held) return
        held = false
        speed = Math.max(-1600, Math.min(1600, speed))
        last = performance.now()
        scope.delay(() => {
          moved = 0
          strip.classList.remove('pushed')
        }, 60)
      })
    // with the keyboard: the row stands still and brings the chosen logo into view
    scope.on(strip, 'focusin', (e) => {
      const b = e.target.closest('.maker')
      if (!b || !b.matches(':focus-visible')) return
      over = true
      strip.scrollLeft = 0
      const l = b.parentElement
      x = l.offsetLeft - Math.max(20, strip.offsetWidth * 0.1)
      put()
    })
    scope.on(strip, 'focusout', () => {
      over = strip.matches(':hover')
    })
  }
}
