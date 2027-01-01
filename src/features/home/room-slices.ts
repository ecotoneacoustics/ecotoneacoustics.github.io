/* One room, cut into slices with different finishes: the way into the VR page. The slice under the pointer grows, the others make room. */

import { gsap, ScrollTrigger } from '@/lib/gsap'
import { $, $$ } from '@/lib/dom'
import { clamp } from '@/lib/math'
import type { Scope } from '@/lib/scope'
import { device } from '@/engine/core/device'

export function mountRoomSlices(scope: Scope): void {
  const box = $('.cut')
  if (!box) return

  const room = $('.cut-room', box),
    pics = $$('img', room),
    lines = $$('i', room),
    few = matchMedia('(max-width: 760px), (max-height: 500px) and (pointer: coarse)')
  let N = few.matches ? Math.min(3, pics.length) : pics.length
  const rest = lines.map((e, i) => Math.min(1, (i + 1) / N)),
    at = rest.slice(),
    want = rest.slice()
  let on = false,
    raf = 0,
    x: number | null = null
  const put = () => {
    at.forEach((v, i) => {
      pics[i + 1].style.clipPath = `inset(0 0 0 ${(v * 100).toFixed(2)}%)`
      lines[i].style.transform = `translateX(${(v * room.clientWidth).toFixed(1)}px)`
    })
  }
  const step = () => {
    let far = 0
    at.forEach((v, i) => {
      const d = want[i] - v
      at[i] += d * 0.085
      far = Math.max(far, Math.abs(d))
    })
    put()
    raf = on && far > 0.0004 ? scope.frame(step) : 0
  }
  const wake = () => {
    if (!raf) raf = scope.frame(step)
  }
  // the slice under the pointer grows, the others make room
  const aim = () => {
    const w: number[] = pics.map((e, k) => (k < N ? 1 : 0))
    if (x !== null) {
      const L = at.concat(1)
      const k = clamp(
        L.findIndex((v) => x! < v),
        0,
        N - 1,
      )
      w[k] = N < 3 ? 2.2 : 3.4
    }
    const sum = w.reduce((a, b) => a + b)
    let s = 0
    lines.forEach((e, i) => {
      s += w[i]
      want[i] = s / sum
    })
    wake()
  }
  scope.on(
    room,
    'pointermove',
    (e) => {
      if (e.pointerType === 'mouse') {
        const r = room.getBoundingClientRect()
        x = (e.clientX - r.left) / r.width
        aim()
      }
    },
    { passive: true },
  )
  scope.on(room, 'pointerleave', () => {
    x = null
    aim()
  })
  scope.on(room, 'pointerdown', (e) => {
    if (e.pointerType !== 'mouse') {
      const r = room.getBoundingClientRect()
      x = (e.clientX - r.left) / r.width
      aim()
    }
  })
  scope
    .watch(
      new IntersectionObserver((e) => {
        on = e[0].isIntersecting
        if (on) aim()
      }),
    )
    .observe(room)
  scope.on(window, 'resize', put)
  scope.on(few, 'change', () => {
    N = few.matches ? Math.min(3, pics.length) : pics.length
    aim()
  }) // three pictures on phones, all of them from there on
  if (!device.reduced) {
    at.forEach((v, i) => {
      at[i] = 1
    })
    ScrollTrigger.create({
      trigger: room,
      start: 'top 62%',
      once: true,
      onEnter: () => {
        on = true
        aim()
      },
    })
    gsap.fromTo(
      pics,
      { scale: 1.12 },
      { scale: 1, ease: 'none', scrollTrigger: { trigger: box, start: 'top bottom', end: 'top top', scrub: true } },
    )
  }
  put()
}
