/* VR page: turning, zooming and walking with the pointer, two fingers, the wheel and the keys, and the handle of the line between two looks. */

import { device } from '@/engine/core/device'
import type { RoomView } from '@/engine/vr/open-viewer'
import { $ } from '@/lib/dom'
import type { Scope } from '@/lib/scope'

interface Hands {
  canvas: HTMLCanvasElement
  vr: RoomView
  split: HTMLElement
  tap(under: { group: any; side: number }): void
  line(x: number): void
}

export function mountHands(scope: Scope, { canvas, vr, split, tap, line }: Hands): void {
  const down = new Map<number, [number, number]>()
  let far = 0,
    gap = 0,
    last = 0,
    speed = [0, 0]
  scope.on(canvas, 'pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId)
    down.set(e.pointerId, [e.clientX, e.clientY])
    far = down.size > 1 ? 99 : 0
    gap = 0
    vr.spin = [0, 0]
    speed = [0, 0]
    last = performance.now()
    document.documentElement.classList.add('vr-touched')
  })
  scope.on(canvas, 'pointermove', (e) => {
    const was = down.get(e.pointerId)
    if (!was) return
    const dx = e.clientX - was[0],
      dy = e.clientY - was[1]
    down.set(e.pointerId, [e.clientX, e.clientY])
    far += Math.abs(dx) + Math.abs(dy)
    if (down.size === 2) {
      const [a, b] = [...down.values()],
        g = Math.hypot(a[0] - b[0], a[1] - b[1])
      if (gap) vr.zoom(gap / g)
      gap = g
      return
    }
    if (far < 5) return
    vr.turn(dx, dy)
    const now = performance.now(),
      dt = Math.max(0.008, (now - last) / 1000)
    last = now
    speed = [speed[0] * 0.6 + (0.4 * dx) / dt, speed[1] * 0.6 + (0.4 * dy) / dt]
  })
  const up = (e) => {
    if (!down.delete(e.pointerId)) return
    gap = 0
    if (down.size) return
    if (far < 6 && e.type === 'pointerup') {
      const r = canvas.getBoundingClientRect()
      scope.after(Promise.resolve(vr.under(e.clientX - r.left, e.clientY - r.top)), (u) => {
        if (u.group) tap(u)
      })
    } else if (performance.now() - last < 60 && !device.reduced)
      vr.spin = speed.map((v) => Math.max(-1800, Math.min(1800, v)))
  }
  scope.on(canvas, 'pointerup', up)
  scope.on(canvas, 'pointercancel', up)
  scope.on(
    canvas,
    'wheel',
    (e) => {
      e.preventDefault()
      vr.zoom(Math.exp(Math.max(-60, Math.min(60, e.deltaY)) * 0.0022))
    },
    { passive: false },
  )
  scope.on(canvas, 'keydown', (e) => {
    const k = { ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 45], ArrowDown: [0, -45] }[e.key]
    if (k) {
      e.preventDefault()
      vr.turn(k[0], k[1])
    } else if (/^[1-4]$/.test(e.key)) vr.go(e.key - 1)
    else if (e.key === '+' || e.key === '=') vr.zoom(0.9)
    else if (e.key === '-') vr.zoom(1.1)
  })
  mountSplitHandle(
    scope,
    $('button', split),
    (e) => line(e.clientX / vr.w),
    (by) => line(vr.split + by),
  )
}

/** the round handle on the line between two looks. Also used by the camera mode */
export function mountSplitHandle(
  scope: Scope,
  handle: HTMLElement,
  drag: (e: PointerEvent) => void,
  step: (by: number) => void,
): void {
  let held = false
  scope.on(handle, 'pointerdown', (e) => {
    handle.setPointerCapture(e.pointerId)
    held = true
  })
  scope.on(handle, 'pointermove', (e) => {
    if (held) drag(e)
  })
  for (const n of ['pointerup', 'pointercancel'])
    scope.on(handle, n, () => {
      held = false
    })
  scope.on(handle, 'keydown', (e) => {
    const d = { ArrowLeft: -0.03, ArrowRight: 0.03 }[e.key]
    if (d) {
      e.preventDefault()
      step(d)
    }
  })
}
