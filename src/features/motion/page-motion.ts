/* Motion of the sections after the film, and of the other pages. There are only a few kinds of movement on the page, all with the same curve:
   lines slide in, pictures open, hairlines draw, large pictures drift a little. */

import { gsap, ScrollTrigger, SplitText } from '@/lib/gsap'
import { device } from '@/engine/core/device'
import { $, $$ } from '@/lib/dom'
import type { Scope } from '@/lib/scope'

const EASE = 'expo.out'
const SLOW = 1.2
function heads(scope: Scope): void {
  scope.after(document.fonts.ready, () =>
    $$('[data-lines]').forEach((el) =>
      SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'row',
        autoSplit: true,
        onSplit: (s) =>
          gsap.from(s.lines, {
            yPercent: 128,
            stagger: 0.1,
            duration: SLOW,
            ease: EASE,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }),
      }),
    ),
  )
}
/** pictures open from their lower edge, the photo inside comes to rest and then drifts with the scroll bar */
function pictures(): void {
  $$('[data-frame]').forEach((f) => {
    const img = $$('img', f)
    gsap.fromTo(
      f,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.5,
        ease: EASE,
        clearProps: 'clipPath',
        scrollTrigger: { trigger: f, start: 'top 84%', once: true },
      },
    )
    gsap.fromTo(
      img,
      { scale: 1.22 },
      { scale: 1, duration: 1.9, ease: EASE, scrollTrigger: { trigger: f, start: 'top 84%', once: true } },
    )
    gsap.fromTo(
      img,
      { yPercent: -6 },
      { yPercent: 6, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } },
    )
  })
}
/** what we do: the line one points at opens, and its picture comes up over the one before. On phones it is the line in the middle of the screen */
function services(scope: Scope): void {
  const pointer = matchMedia('(hover: hover) and (min-width: 1001px)').matches
  $$('.offer a').forEach((a) => {
    const box = $('i', a),
      img = $('img', a),
      move = gsap
        .timeline({ paused: true, defaults: { duration: 0.8, ease: EASE } })
        .fromTo(box, { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }, 0)
        .fromTo(img, { scale: 1.2 }, { scale: 1 }, 0)
    gsap.from($('span', a), {
      yPercent: 112,
      duration: SLOW,
      ease: EASE,
      scrollTrigger: { trigger: a, start: 'top 92%', once: true },
    })
    if (!pointer) {
      ScrollTrigger.create({ trigger: a, start: 'top 82%', once: true, onEnter: () => move.play() })
      return
    }
    for (const n of ['pointerenter', 'focus']) scope.on(a, n, () => move.timeScale(1).play())
    for (const n of ['pointerleave', 'blur']) scope.on(a, n, () => move.timeScale(1.6).reverse())
  })
}
/** the footer: the rows of seats come in, and a light follows the pointer */
function seats(scope: Scope): void {
  const box = $('.seats')
  if (!box) return
  // it starts when a good part of it is on the screen, never before, and is ready to start again once it has left the screen
  scope
    .watch(
      new IntersectionObserver(
        (L) => {
          const e = L[L.length - 1]
          if (e.intersectionRatio >= 0.38) box.classList.add('in')
          else if (!e.isIntersecting) box.classList.remove('in')
        },
        { threshold: [0, 0.38] },
      ),
    )
    .observe(box)
  if (device.reduced || !matchMedia('(hover: hover)').matches) return
  const svg = $('svg', box),
    lit = $('.seats-lit', box)
  scope.on(
    box.parentElement,
    'pointermove',
    (e) => {
      const m = svg.getScreenCTM()
      if (!m) return
      lit.style.setProperty('--x', ((e.clientX - m.e) / m.a).toFixed(1) + 'px')
      lit.style.setProperty('--y', ((e.clientY - m.f) / m.d).toFixed(1) + 'px')
    },
    { passive: true },
  )
}
/** the movements of one page. They start when the page is complete, so this comes after everything that changes its structure */
export function mountPageMotion(scope: Scope): void {
  scope.once($$('[data-in]'), (e) => e.classList.add('in'))
  seats(scope)
  if (device.reduced) return
  heads(scope)
  pictures()
  services(scope)
}
