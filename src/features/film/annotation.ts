/* What is drawn over the picture: in a scene a thin line from each name to its component, with a point at its end; for a component that is looked at one line, and small numbers on the parts of its inside.
   On upright screens the names stand below the picture, and lines to all of them would cross each other. There the name stands beside the point instead.
   The words come and go with the scene (legend.ts). A note of the walk, like the one on the movable wall, follows the film time alone, so it goes back in when the clock runs back. */

import { $, $$ } from '@/lib/dom'
import { BEATS, type Beat } from '@/engine/film/stories'
import { clamp, smooth } from '@/lib/math'
import type { Scope } from '@/lib/scope'
import type { Legend } from '@/features/film/legend'

interface Item {
  b: Beat
  el: HTMLElement
  /** the thin line above its name, where the line to the component begins */
  rule: HTMLElement
  /** its point in a scene */
  mark: HTMLElement | null
  /** upright screens: the words of a component stand in a field of their own, and the line ends above the first of them */
  field: HTMLElement | null
  parts: HTMLElement[]
  /** where the words stand on the screen */
  at: { left: number; right: number; y: number } | null
}
const numberOf = (v: number) => v.toFixed(1)

export class Annotation {
  private lines: SVGPolylineElement[]
  private ring: HTMLElement
  private numbers: HTMLElement[]
  private shade: HTMLElement
  private items: (Item | null)[]
  private on: Item | null = null
  private hits: (HTMLButtonElement & { on?: boolean })[]
  private small = false
  /** the lines of a scene: below each one a dark one, so that it is seen over every picture */
  private threads: SVGPolylineElement[][]
  /** the scene whose points are there */
  private told: Item[] = []
  private shaded = ''

  constructor(
    private scope: Scope,
    box: HTMLElement,
    private legend: Legend,
  ) {
    this.lines = $$('svg > polyline', box)
    this.threads = $$('.told-scene > g', box).map((g) => $$('polyline', g))
    this.ring = $('.told-end', box)
    this.numbers = $$('.told-number', box)
    this.shade = $('.told-left', box)
    this.items = BEATS.map((b) => {
      const el: HTMLElement | null = $(`[data-beat="${b.id}"]`)
      if (!el) return null
      const parts = ([...el.children] as HTMLElement[]).filter((e) => !e.classList.contains('rule'))
      const rule: HTMLElement = $('.rule', el.closest('.item') ?? el)
      return { b, el, rule, mark: $(`[data-mark="${b.id}"]`), field: el.closest('.focus'), parts, at: null }
    })
    this.size()
    // the end of the line and the numbers can be pressed too: buttons without a picture over them, a second way for mouse and finger (the list beside the words is the one for the keyboard)
    this.hits = [this.ring, ...this.numbers].map((_, i) => {
      const h = document.createElement('button')
      h.type = 'button'
      h.className = 'told-hit'
      h.tabIndex = -1
      h.setAttribute('aria-hidden', 'true')
      scope.on(h, 'click', () => legend.look(Math.max(0, i - 1)))
      return scope.put(h)
    })
  }
  /** a button over the end of the line (0) or a number (1 to 3), or none */
  private hit(i: number, x?: number, y?: number): void {
    const h = this.hits[i]
    const on = x !== undefined
    if (on !== !!h.on) {
      h.on = on
      h.style.visibility = on ? 'visible' : 'hidden'
    }
    if (on) h.style.transform = `translate3d(${numberOf(x)}px, ${numberOf(y!)}px, 0)`
  }
  size(): void {
    this.small = matchMedia('(max-aspect-ratio: 37/40)').matches
    for (const i of this.items) if (i) i.at = null
  }
  /** upright screens: where the words of each annotation begin, as a share of the height. spare = how much higher they stand when the bars of a phone browser are out */
  tops(height: number, spare = 0): number[] | null {
    const top = (i: Item) =>
      i.field && !i.b.walk
        ? i.field.offsetTop
        : i.rule.getBoundingClientRect().top - i.el.closest('.view')!.getBoundingClientRect().top
    return this.small ? this.items.map((i) => (i ? (top(i) - spare) / height : 0)) : null
  }
  /** near: how close one is to a component or a scene. spots: first which one it is, then x, y, in sight for every point, as the picture on screen has them */
  draw(spots: number[], reel: number, clock: number, near: number): void {
    const scene = spots.length ? BEATS[spots[0]] : null
    if (scene?.tell) {
      this.clear()
      this.dark(near)
      return this.scene(scene, spots, near)
    }
    this.scene(null, spots, 0)
    const it = spots.length ? this.items[spots[0]] : null
    if (!it || it.b.reel !== reel) {
      this.dark(near)
      return this.clear()
    }
    const { b } = it
    const p = b.walk
      ? smooth((clock - b.first) / 0.2) * (1 - smooth((clock - b.last + 0.12) / 0.11))
      : this.legend.on === b
        ? 1
        : 0
    this.dark(b.walk ? p : near)
    if (p < 0.004) return this.clear()
    if (this.on !== it) {
      this.clear()
      this.on = it
      it.el.classList.add('on')
      if (b.walk) it.el.style.visibility = 'visible'
    }
    const line = b.walk ? smooth(p * 2 - 0.86) : this.legend.part < 0 ? this.legend.line.v : 0
    if (b.walk) {
      it.parts.forEach((e, i) => {
        const q = smooth(p * (1.5 + i * 0.12) - 0.12 * i - 0.1 * Number(i > 0))
        e.style.opacity = q.toFixed(3)
        e.style.transform = `translate3d(0, ${numberOf((1 - q) * 14)}px, 0)`
      })
      it.rule.style.setProperty('--draw', smooth(p * 2.2).toFixed(3))
    }
    // measured once, for the words stand still while they are read, and again while they open and close
    if (!it.at || !b.walk) {
      const r = ((this.small && it.field) || it.rule).getBoundingClientRect()
      it.at = { left: r.left, right: r.right, y: this.small && it.field ? this.above(it.field) : r.top + 0.5 }
    }
    const { at } = it
    const [, x, y] = spots
    const seen =
      line > 0.002 &&
      !!spots[3] &&
      x > 4 &&
      x < innerWidth - 4 &&
      y > 54 &&
      y < (this.small ? at.y - 6 : innerHeight - 20) &&
      (this.small || x > at.right)
    this.thread(this.lines, seen ? at : null, x, y, line)
    if (seen) {
      const ring = b.walk ? smooth(p * 3 - 2) : smooth(line * 3 - 2)
      this.ring.style.transform = `translate3d(${numberOf(x)}px, ${numberOf(y)}px, 0) scale(${ring.toFixed(3)})`
    }
    this.ring.style.visibility = seen ? 'visible' : 'hidden'
    if (seen && b.inside && line > 0.6) this.hit(0, x, y)
    else this.hit(0)
    const deep = b.walk ? 0 : this.legend.deep.v
    this.numbers.forEach((e, i) => {
      const k = 4 + i * 3
      const [nx, ny] = [spots[k], spots[k + 1]]
      const on =
        !!spots[k + 2] &&
        nx > 8 &&
        nx < innerWidth - 8 &&
        ny > 62 &&
        ny < (this.small ? at.y - 14 : innerHeight - 10) &&
        (this.small || nx > at.right + 14)
      const q = on ? smooth(deep * 1.3 - 0.12 * i) : 0
      e.classList.toggle('now', i === this.legend.part)
      e.style.visibility = q > 0.01 ? 'visible' : 'hidden'
      if (on && q > 0.5) this.hit(i + 1, nx, ny)
      else this.hit(i + 1)
      if (on) e.style.transform = `translate3d(${numberOf(nx)}px, ${numberOf(ny)}px, 0) scale(${q.toFixed(3)})`
    })
  }
  /** upright screens: the names stand at the foot of their field. Where the first of them begins, and the picture above it ends */
  private above(field: HTMLElement): number {
    return Math.max(field.getBoundingClientRect().top, field.firstElementChild!.getBoundingClientRect().top) + 0.5
  }
  /** the dark below the words */
  private dark(v: number): void {
    const o = smooth(v).toFixed(3)
    if (o !== this.shaded) this.shade.style.opacity = this.shaded = o
  }
  /** a thin line from the rule above some words to a point of the picture. much: how far it has come out */
  private thread(lines: SVGPolylineElement[], at: Item['at'], x: number, y: number, much: number): void {
    if (!at) {
      for (const l of lines) l.setAttribute('points', '')
      return
    }
    let a: number[]
    let e: number[]
    if (this.small) {
      const u = clamp(x, Math.max(at.left, 20) + 24, Math.min(at.right, innerWidth - 20) - 2)
      a = [u, at.y]
      e = [u, Math.min(at.y, y + Math.abs(x - u))]
    } // upright: straight up from the hairline, then to the component
    else {
      a = [at.right, at.y]
      e = [Math.max(at.right + 18, Math.min(x - Math.abs(y - at.y) * 0.8, x)), at.y]
    }
    const way = [a, e, [x, y]].map((q) => q.map(numberOf).join()).join(' ')
    const long = Math.hypot(e[0] - a[0], e[1] - a[1]) + Math.hypot(x - e[0], y - e[1])
    for (const l of lines) {
      l.style.strokeDasharray = `${numberOf(long * much)} ${numberOf(long + 9)}`
      l.setAttribute('points', way)
    }
  }
  /** the points of a scene and the lines to them, one after the other. None: they go */
  private scene(c: Beat | null, spots: number[], near: number): void {
    const there = c && this.legend.scene === c && !this.legend.on && near > 0.01
    const told = there ? c.tell!.map((id) => this.items.find((i) => i?.b.id === id)!) : []
    for (const it of this.told) if (!told.includes(it)) it.mark!.style.visibility = 'hidden'
    if (this.told.length && !told.length) for (const t of this.threads) this.thread(t, null, 0, 0, 0)
    this.told = told
    const end = told.length && this.small ? this.above(told[0].field!) - 12 : innerHeight - 16
    told.forEach((it, i) => {
      const [x, y, front] = spots.slice(1 + i * 3)
      const mark = it.mark!
      const r = it.rule.getBoundingClientRect()
      const much = smooth(this.legend.line.v * 1.5 - 0.25 * i)
      const on =
        front && much > 0.002 && x > 12 && x < innerWidth - 12 && y > 62 && y < end && (this.small || x > r.right + 20)
      const at = { left: r.left, right: r.right, y: r.top + 0.5 }
      this.thread(this.threads[i], on && !this.small ? at : null, x, y, much)
      mark.style.visibility = on ? 'visible' : 'hidden'
      if (!on) return
      mark.style.opacity = smooth(much * 3 - 2).toFixed(3)
      mark.style.transform = `translate3d(${numberOf(x)}px, ${numberOf(y)}px, 0)`
      mark.classList.toggle('left', x > innerWidth * 0.55)
    })
    for (let i = told.length; told.length && i < this.threads.length; i++) this.thread(this.threads[i], null, 0, 0, 0)
  }
  clear(): void {
    if (!this.on) return
    const { el, b } = this.on
    el.classList.remove('on')
    if (b.walk) el.style.visibility = 'hidden'
    for (const l of this.lines) l.setAttribute('points', '')
    for (const e of [this.ring, ...this.numbers]) e.style.visibility = 'hidden'
    this.hits.forEach((_, i) => this.hit(i))
    this.on = null
  }
}
