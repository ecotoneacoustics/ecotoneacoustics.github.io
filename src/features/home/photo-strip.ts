/* A row of large pictures that is pulled sideways: with a finger, the mouse, the keyboard or the two buttons. */

import { $, $$ } from '@/lib/dom'
import { clamp } from '@/lib/math'
import type { Scope } from '@/lib/scope'
import { device } from '@/engine/core/device'

export function mountPhotoStrip(scope: Scope): void {
  const box = $('.strip')
  if (!box) return

  const items = $$('li', box),
    pics = $$('img', box),
    line = $('.strip-line i', box.parentElement),
    said = $('.strip-count', box.parentElement.parentElement),
    way = $$('.strip-way button', box.parentElement.parentElement)
  let held: { x: any; s: any; id: any; t: any } | null = null,
    moved = 0,
    speed = 0,
    raf = 0,
    at = -1
  const most = () => box.scrollWidth - box.clientWidth,
    left = (i) => items[i].offsetLeft - items[0].offsetLeft
  const draw = () => {
    const x = box.scrollLeft,
      w = box.clientWidth,
      p = clamp(x / Math.max(1, most()))
    if (line) line.style.transform = `scaleX(${(1 / items.length + p * (1 - 1 / items.length)).toFixed(4)})`
    if (!device.reduced)
      items.forEach((e, i) => {
        const q = (e.offsetLeft - items[0].offsetLeft - x) / w
        if (q > -1.2 && q < 1.4) pics[i].style.setProperty('--slide', (clamp(q, -1, 1.2) * -7).toFixed(2) + '%')
      })
    const i =
      p > 0.995
        ? items.length - 1
        : items.reduce((b, e, k) => (Math.abs(left(k) - x) < Math.abs(left(b) - x) ? k : b), 0)
    if (i !== at) {
      at = i
      if (said) said.textContent = `${i + 1} / ${items.length}`
    }
    if (way[0]) {
      way[0].disabled = x < 4
      way[1].disabled = x > most() - 4
    }
  }
  const to = (x) => {
    box.classList.remove('free')
    box.scrollTo({ left: clamp(x, 0, most()), behavior: device.reduced ? 'instant' : 'smooth' })
  }
  way.forEach((b, k) =>
    scope.on(b, 'click', () => {
      const x = box.scrollLeft,
        L = items.map((e, i) => left(i))
      to(k ? (L.find((v) => v > x + 8) ?? most()) : ([...L].reverse().find((v) => v < x - 8) ?? 0))
    }),
  )
  scope.on(box, 'scroll', draw, { passive: true })
  scope.on(window, 'resize', draw)
  // a mouse pulls the row like a finger does
  scope.on(box, 'pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button) return
    held = { x: e.clientX, s: box.scrollLeft, id: e.pointerId, t: e.timeStamp }
    moved = 0
    speed = 0
    cancelAnimationFrame(raf)
  })
  scope.on(window, 'pointermove', (e) => {
    if (!held) return
    const dx = e.clientX - held.x
    moved = Math.max(moved, Math.abs(dx))
    if (moved < 5) return
    box.classList.add('held', 'free')
    const was = box.scrollLeft
    box.scrollLeft = held.s - dx
    speed = speed * 0.5 + ((box.scrollLeft - was) / Math.max(4, e.timeStamp - held.t)) * 0.5
    held.t = e.timeStamp
  })
  const free = () => {
    if (!held) return
    held = null
    box.classList.remove('held')
    if (moved < 5) return
    const x = clamp(box.scrollLeft + speed * 340, 0, most()),
      near = items.reduce((b, e, k) => (Math.abs(left(k) - x) < Math.abs(b - x) ? left(k) : b), 0),
      goal = x > most() - 60 ? most() : near,
      from = box.scrollLeft,
      t0 = performance.now(),
      D = device.reduced ? 1 : 780
    const step = (t) => {
      const p = clamp((t - t0) / D)
      box.scrollLeft = from + (goal - from) * (1 - Math.pow(1 - p, 4))
      if (p < 1 && !held) raf = scope.frame(step)
      else if (!held) box.classList.remove('free')
    }
    raf = scope.frame(step)
  }
  scope.on(window, 'pointerup', free)
  scope.on(window, 'pointercancel', free)
  scope.on(box, 'dragstart', (e) => e.preventDefault())
  scope.on(
    box,
    'click',
    (e) => {
      if (moved > 5) {
        e.preventDefault()
        e.stopPropagation()
      }
      moved = 0
    },
    { capture: true },
  )
  scope.on(box, 'keydown', (e) => {
    if (e.target !== box) return
    const k = { ArrowRight: 1, ArrowLeft: 0 }[e.key]
    if (k !== undefined && way[k]) {
      e.preventDefault()
      way[k].click()
    }
  })
  draw()
}
