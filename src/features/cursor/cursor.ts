/* The cursor: Acoustic Pulse. A dot at the exact point of the mouse, and around it two hairline rings, like sound around its source.
   The inner ring swells with the speed and settles again. The outer ring is the ripple: every bit of way the mouse makes carries it further out, where it fades and starts again inside.
   Both hang a little behind the dot. Only for a real mouse, not for touch or reduced motion. It draws while something moves, and rests otherwise. */

import { $ } from '@/lib/dom'
import { gsap } from '@/lib/gsap'
import type { Scope } from '@/lib/scope'

const SIZE = 140,
  HALF = SIZE / 2 // the small drawing that follows the mouse
const LOOK = { inner: 11, swell: 4.5, from: 4, reach: 17, over: 6, rest: 0.36, way: 170, pace: 1.5 } // px, and: where the ripple rests, px of way for one ripple, at most so many ripples in a second

export function mountCursor(scope: Scope): void {
  if (
    !matchMedia('(hover: hover) and (pointer: fine)').matches ||
    matchMedia('(prefers-reduced-motion: reduce)').matches
  )
    return
  const html = document.documentElement,
    box = document.createElement('div')
  box.className = 'pulse-cursor'
  box.setAttribute('aria-hidden', 'true')
  box.innerHTML = `<svg width="${SIZE}" height="${SIZE}" viewBox="${-HALF} ${-HALF} ${SIZE} ${SIZE}">${'<g><circle class="edge"/><circle class="line"/></g>'.repeat(2)}<circle class="dot" r="2.75"/></svg>`
  const [outer, inner] = [...box.querySelectorAll('g')].map((g) => ({ g, circles: [...g.children], x: 0, y: 0 })),
    dot = $('.dot', box)
  const NATIVE = 'input:not([type=radio], [type=checkbox], [type=file]), textarea, select',
    PRESS = 'a, button, label, summary, [role=button], .divider.live'
  let x = 0,
    y = 0,
    wasX = 0,
    wasY = 0,
    speed = 0,
    swell = 0,
    push = 0,
    over = 0,
    down = 0,
    phase = LOOK.rest,
    on = false,
    awake = false,
    ahead = false,
    pressed = false,
    looked = 0

  /** what lies under the mouse: light or dark, something to press, or a field that keeps the normal cursor */
  function look(el) {
    looked = performance.now()
    if (!el || !el.closest) return
    const field = el.matches(NATIVE),
      ground = el.closest('.button, .top, .paper, .mist, .slate, .view, .reel, .end')
    box.classList.toggle('away', field)
    ahead = !field && !!el.closest(PRESS)
    box.classList.toggle(
      'on-light',
      !!ground && ground.matches('.paper, .mist, .top[data-tone=light], .top[data-tone=mist]'),
    )
  }
  const place = (ring, r) => {
    for (const c of ring.circles) {
      c.setAttribute('cx', ring.sx.toFixed(2))
      c.setAttribute('cy', ring.sy.toFixed(2))
      c.setAttribute('r', r.toFixed(2))
    }
  }
  /** a ring comes after the dot, but never leaves it: the further behind, the less it falls back */
  const follow = (ring, dt, pull, most) => {
    const k = Math.exp(-dt * pull)
    ring.x = (ring.x - x) * k + x
    ring.y = (ring.y - y) * k + y
    const dx = ring.x - x,
      dy = ring.y - y,
      far = Math.hypot(dx, dy),
      s = most / (most + far)
    ring.sx = dx * s
    ring.sy = dy * s
    return far
  }

  function draw(time, ms) {
    const dt = Math.min(0.05, Math.max(0.001, ms / 1000)),
      way = Math.hypot(x - wasX, y - wasY)
    wasX = x
    wasY = y
    speed += (way / dt - speed) * (1 - Math.exp(-dt * 14))
    over += ((ahead ? 1 : 0) - over) * (1 - Math.exp(-dt * 13))
    down += ((pressed ? 1 : 0) - down) * (1 - Math.exp(-dt * 22))
    push += ((Math.min(1, speed / 1500) - swell) * 190 - push * 17) * dt
    swell += push * dt // a soft spring: opens with the speed, and closes a touch too far before it settles
    let step = Math.min(way / LOOK.way, dt * LOOK.pace)
    const left = (LOOK.rest - phase + 1) % 1
    if (way < 0.5 && left > 0.001) step = Math.min(left, dt * (0.12 + Math.min(1.3, left * 4)))
    phase = (phase + step) % 1
    if (Math.abs(LOOK.rest - phase) < 0.002) phase = LOOK.rest
    const a = follow(inner, dt, 24, 9),
      b = follow(outer, dt, 15, 17),
      r = (LOOK.inner + swell * LOOK.swell + over * LOOK.over) * (1 - down * 0.22),
      out = 1 - (1 - phase) * (1 - phase)
    place(inner, r)
    place(outer, r + LOOK.from + LOOK.reach * out)
    outer.g.style.opacity = (Math.pow(Math.sin(Math.PI * Math.pow(phase, 0.7)), 1.2) * 0.62).toFixed(3)
    dot!.setAttribute('r', (2.75 - over * 0.5).toFixed(2))
    box.style.transform = `translate3d(${x - HALF}px, ${y - HALF}px, 0)`
    if (
      way < 0.01 &&
      a < 0.05 &&
      b < 0.05 &&
      Math.abs(swell) < 0.002 &&
      Math.abs(push) < 0.02 &&
      phase === LOOK.rest &&
      Math.abs(over - (ahead ? 1 : 0)) < 0.004 &&
      Math.abs(down - (pressed ? 1 : 0)) < 0.004
    ) {
      awake = false
      gsap.ticker.remove(draw)
    }
  }
  const wake = () => {
    if (!awake && on) {
      awake = true
      gsap.ticker.add(draw)
    }
  }
  const hide = () => {
    on = false
    box.classList.remove('on')
    html.classList.remove('pulse')
  }

  scope.on(
    window,
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return
      x = e.clientX
      y = e.clientY
      if (!on) {
        on = true
        wasX = inner.x = outer.x = x
        wasY = inner.y = outer.y = y
        html.classList.add('pulse')
        box.classList.add('on')
      }
      look(e.target)
      wake()
    },
    { passive: true },
  )
  scope.on(
    window,
    'pointerdown',
    (e) => {
      if (e.pointerType !== 'mouse') return hide()
      pressed = true
      wake()
    },
    { passive: true },
  )
  scope.on(
    window,
    'pointerup',
    () => {
      if (pressed) {
        pressed = false
        phase = 0.02
        wake()
      }
    },
    { passive: true },
  ) // a click sends one ripple
  scope.on(window, 'pointercancel', () => {
    pressed = false
    wake()
  })
  scope.on(
    window,
    'scroll',
    () => {
      if (on && performance.now() - looked > 140) {
        look(document.elementFromPoint(x, y))
        wake()
      }
    },
    { passive: true },
  ) // the page moves under a mouse that rests
  scope.on(html, 'mouseleave', hide)
  scope.on(window, 'blur', hide)
  scope.put(box)
  scope.end(() => {
    gsap.ticker.remove(draw)
    hide()
  })
}
