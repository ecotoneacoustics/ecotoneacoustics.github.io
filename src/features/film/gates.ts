/* The picture of all rooms. Each of the four is a link straight into it: the room itself, and the button that belongs to it. The picture tells where the corners of every room are on the screen (engine/scene/model.ts),
   this file puts a clickable area over each of them and the button below or beside it, joined by a thin line. The room below the pointer keeps its light, its ceiling comes in, and the others step back. */

import { $, $$ } from '@/lib/dom'
import { gsap } from '@/lib/gsap'
import type { Scope } from '@/lib/scope'
import { clamp, smooth } from '@/lib/math'

const DIM = 0.38
type Point = [x: number, y: number]
interface Item {
  a: HTMLAnchorElement
  i: number
  area: HTMLElement
  tag: HTMLElement
  go: HTMLElement
  line: SVGPolylineElement
  at: Point
}
/** the outline around some points: x, y, x, y … */
const hull = (n: number[]): Point[] => {
  const p: Point[] = []
  for (let i = 0; i < n.length; i += 2) p.push([n[i], n[i + 1]])
  p.sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const turn = (a: Point, b: Point, c: Point) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const half = (p: Point[]) => {
    const h: Point[] = []
    for (const q of p) {
      while (h.length > 1 && turn(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop()
      h.push(q)
    }
    h.pop()
    return h
  }
  return [...half(p), ...half(p.reverse())]
}
const bounds = (h: Point[]) => ({
  left: Math.min(...h.map((p) => p[0])),
  right: Math.max(...h.map((p) => p[0])),
  top: h.reduce((a, p) => (p[1] < a[1] ? p : a)),
  foot: h.reduce((a, p) => (p[1] > a[1] ? p : a)),
})
/** the rooms in the order in which the model counts them */
const ORDER = ['auditorium', 'theatre', 'office', 'classroom']
const LIGHT = ['lit0', 'lit3', 'lit1', 'lit2'] as const
/** the ceilings of the three small rooms. The hall keeps its own and lifts it */
const ROOF = [null, 'roof1', 'roof2', 'roof3'] as const

export class Gates {
  /** the numbers of the picture that the pointer changes */
  numbers = { lit0: 1, lit1: 1, lit2: 1, lit3: 1, up0: 0, roof1: 0, up1: 0.9, roof2: 0, up2: 1.1, roof3: 0, up3: 1 }
  /** nothing can be pointed at while the camera is on its way */
  held = false
  /** the names are there and can be pressed */
  live = false
  shown = -1
  private on = -1
  private items: Item[]
  private settled = false

  constructor(
    scope: Scope,
    private box: HTMLElement,
  ) {
    const lines: SVGPolylineElement[] = $$('polyline', box)
    this.items = ORDER.map((id, i) => {
      const a: HTMLAnchorElement = $(`[data-gate="${id}"]`, box)
      return {
        a,
        i,
        area: $('.gate-area', a),
        tag: $('.gate-tag', a),
        go: $('.gate-go', a),
        line: lines[i],
        at: [0, 0],
      }
    })
    for (const { a, i } of this.items) {
      scope.on(a, 'pointerenter', (e) => {
        if (e.pointerType === 'mouse') this.point(i)
      })
      scope.on(a, 'pointerleave', () => {
        if (!a.matches(':focus-visible')) this.point(-1)
      })
      scope.on(a, 'focus', () => {
        if (a.matches(':focus-visible')) this.point(i)
      })
      scope.on(a, 'blur', () => this.point(-1))
    }
  }
  size(): void {
    this.settled = false
  }
  /** the room was visited */
  seen(id: string): void {
    this.items[ORDER.indexOf(id)]?.a.classList.add('seen')
  }
  /** which room is pointed at, or -1 */
  point(k: number): void {
    if (this.held || k === this.on) return
    this.on = k
    for (const { a, i, line } of this.items) {
      a.classList.toggle('on', i === k)
      a.classList.toggle('off', k >= 0 && i !== k)
      line.classList.toggle('on', i === k)
    }
    const to = (v: object, duration: number, ease: string) =>
      gsap.to(this.numbers, { ...v, duration, ease, overwrite: 'auto' })
    to(Object.fromEntries(LIGHT.map((n, i) => [n, k >= 0 && k !== i ? DIM : 1])), 0.6, 'power2.out')
    // the hall lifts its ceiling, the small rooms get theirs, one element after the other
    to({ up0: k === 0 ? 1.6 : 0 }, 1, 'power3.out')
    ROOF.forEach((roof, i) => {
      if (roof) to({ [roof]: k === i ? 1 : 0 }, k === i ? 1.3 : 0.6, 'power1.inOut')
    })
  }
  /** points: for each of the four rooms its corners as the picture on screen has them. p: how much of the names is there. still: the model stands still */
  draw(points: number[][] | null, p: number, still = false): void {
    const live = p > 0.6
    if (live !== this.live) {
      this.live = live
      this.box.classList.toggle('live', live)
      if (!live) this.point(-1)
    }
    if (p < 0.004 || !points) {
      if (this.shown) {
        this.shown = 0
        this.box.style.visibility = 'hidden'
        this.box.style.setProperty('--p', '0')
      }
      return
    }
    if (p !== this.shown) {
      this.shown = p
      this.box.style.visibility = 'visible'
      this.box.style.setProperty('--p', p.toFixed(3))
    }
    const all = points.map(hull)
    for (const { area, i } of this.items)
      area.style.clipPath = `polygon(${all[i].map((q) => `${q[0]}px ${q[1]}px`).join()})`
    if (!this.settled || !still) {
      this.settled = still
      this.place(all.map(bounds))
    }
    // the thin lines from the buttons to the rooms
    for (const it of this.items) {
      const q = this.way(it, all[it.i])
      it.line.setAttribute('points', q.map((p) => p.map((v) => v.toFixed(1)).join()).join(' '))
      const long = q.slice(1).reduce((a, p, k) => a + Math.hypot(p[0] - q[k][0], p[1] - q[k][1]), 0)
      it.line.style.strokeDasharray = `${(long * smooth(clamp(p * 1.6 - 0.5))).toFixed(1)} ${(long + 9).toFixed(1)}`
    }
  }
  private get tall(): boolean {
    return matchMedia('(max-aspect-ratio: 37/40)').matches
  }
  /** where the buttons stand. Wide screens: the one of the hall beside it, the others below their rooms, in one row. Upright screens: each one beside its room, in the free corner */
  private place([hall, theatre, office, school]: ReturnType<typeof bounds>[]): void {
    const W = innerWidth
    const H = this.box.clientHeight
    const side = parseFloat(getComputedStyle(this.box).paddingLeft)
    const size = this.items.map((it) => [it.tag.offsetWidth, it.tag.offsetHeight])
    const put = (i: number, x: number, y: number) => {
      const it = this.items[i]
      const [w, h] = size[i]
      it.at = [Math.round(clamp(x, side, W - side - w)), Math.round(clamp(y, 66, H - h - 14))]
      it.tag.style.transform = `translate(${it.at[0]}px, ${it.at[1]}px)`
    }
    if (this.tall) {
      const gap = Math.min(14, W * 0.03)
      // the one of the hall stays above the office
      put(0, side, Math.min(hall.foot[1] + gap * 0.4, office.top[1] - size[0][1] - gap * 0.6))
      put(1, W, theatre.foot[1] + gap * 0.6)
      put(2, side, office.foot[1] + gap)
      put(3, W, school.foot[1] - size[3][1] * 0.5)
      return
    }
    put(0, hall.right + W * 0.026, hall.top[1] + 6)
    const row = Math.max(theatre.foot[1], office.foot[1], school.foot[1]) + H * 0.022
    put(1, theatre.foot[0] - size[1][0] / 2, row)
    put(2, office.foot[0] - size[2][0] / 2, row)
    put(3, school.foot[0] - size[3][0] / 2, row)
  }
  private way({ at: [x, y], i, go }: Item, h: Point[]): Point[] {
    const b = bounds(h)
    const w = go.offsetWidth
    const middle = y + go.offsetHeight / 2
    if (i === 0 && !this.tall) {
      // the corner of the hall on the right
      const end: Point = [
        b.right - 4,
        h.reduce((a, p) => (Math.abs(p[0] - b.right) < 3 ? Math.min(a, p[1]) : a), 1e9) + 16,
      ]
      return [[x, middle], [Math.max(end[0] + 10, x - Math.abs(end[1] - middle)), middle], end]
    }
    // up to the lowest corner of the room
    const [fx, fy] = b.foot
    const from: Point = [clamp(fx, x + 12, x + w - 12), y]
    return fy + 3 < y && Math.abs(from[0] - fx) < 2 ? [from, [fx, fy + 3]] : []
  }
}
