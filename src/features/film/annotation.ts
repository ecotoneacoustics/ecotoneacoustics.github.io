/* What is drawn over the picture: a thin line from the words to the component that is looked at, small numbers on the parts of its inside, and, while one sees the whole room, a number on everything that belongs to one of its two groups.
   The words of a component come and go with its group (legend.ts). A note of the walk, like the one on the movable wall, follows the film time alone, so it goes back in when the clock runs back. There is never more than one. */

import { $, $$ } from '@/lib/dom'
import { BEATS, toldIn, type Beat } from '@/engine/film/stories'
import { clamp, smooth } from '@/lib/math'
import type { Scope } from '@/lib/scope'
import type { Legend } from '@/features/film/legend'

interface Item {
  b: Beat
  el: HTMLElement
  rule: HTMLElement
  /** upright screens: the words of a component stand in a field of their own, and the line ends on its upper edge */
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
  /** the numbers on the whole room, for each reel in the order of its groups */
  private marks: HTMLElement[][]
  private marked = 0
  private words: DOMRect | null = null
  private shaded = ''

  constructor(
    private scope: Scope,
    box: HTMLElement,
    private legend: Legend,
  ) {
    this.lines = $$('polyline', box)
    this.ring = $('.told-end', box)
    this.numbers = $$('.told-number', box)
    this.shade = $('.told-left', box)
    this.items = BEATS.map((b) => {
      const el: HTMLElement | null = $(`[data-beat="${b.id}"]`)
      if (!el) return null
      const parts = ([...el.children] as HTMLElement[]).filter((e) => !e.classList.contains('rule'))
      return { b, el, rule: $('.rule', el), field: el.closest('.focus'), parts, at: null }
    })
    this.marks = [0, 1, 2, 3, 4].map((reel) => toldIn(reel).map((b) => $(`[data-mark="${b.id}"]`)))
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
    this.words = null
  }
  /** upright screens: where the words of each annotation begin, as a share of the height. spare = how much higher they stand when the bars of a phone browser are out */
  tops(height: number, spare = 0): number[] | null {
    const top = (i: Item) =>
      i.field && !i.b.walk
        ? i.field.offsetTop
        : i.rule.getBoundingClientRect().top - i.el.closest('.view')!.getBoundingClientRect().top
    return this.small ? this.items.map((i) => (i ? (top(i) - spare) / height : 0)) : null
  }
  /** legend: how much of the numbers on the whole room is there, near: how close one is to a component. spots: first a component, or -1 for the whole room, then x, y, in sight for every point, as the picture on screen has them */
  draw(spots: number[], reel: number, clock: number, legend: number, near: number): void {
    this.room(spots[0] === -1 ? spots : null, reel, legend)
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
      it.at = { left: r.left, right: r.right, y: r.top + 0.5 }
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
    let way = ''
    if (seen) {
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
      way = [a, e, [x, y]].map((q) => q.map(numberOf).join()).join(' ')
      const long = Math.hypot(e[0] - a[0], e[1] - a[1]) + Math.hypot(x - e[0], y - e[1])
      for (const l of this.lines) l.style.strokeDasharray = `${numberOf(long * line)} ${numberOf(long + 9)}`
      const ring = b.walk ? smooth(p * 3 - 2) : smooth(line * 3 - 2)
      this.ring.style.transform = `translate3d(${numberOf(x)}px, ${numberOf(y)}px, 0) scale(${ring.toFixed(3)})`
    }
    for (const l of this.lines) l.setAttribute('points', way)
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
  /** the dark below the words */
  private dark(v: number): void {
    const o = smooth(v).toFixed(3)
    if (o !== this.shaded) this.shade.style.opacity = this.shaded = o
  }
  /** the numbers on the whole room */
  private room(spots: number[] | null, reel: number, much: number): void {
    const before = this.marked
    this.marked = spots && much > 0.01 ? reel : 0
    if (before && before !== this.marked) for (const e of this.marks[before]) e.style.visibility = 'hidden'
    if (!this.marked || !spots) return
    if (before !== this.marked || !this.words) {
      // none of them stands on the words
      const box: HTMLElement | null = this.marks[reel][0]?.closest('.view')?.querySelector('.stop .copy') ?? null
      this.words = box?.getBoundingClientRect() ?? null
    }
    const w = this.words
    this.marks[reel].forEach((e, i) => {
      const [x, y, seen] = spots.slice(1 + i * 3)
      const on =
        seen &&
        x > 20 &&
        x < innerWidth - 20 &&
        y > 70 &&
        y < innerHeight - 20 &&
        !(w && x < w.right + 16 && y > w.top - 16)
      e.style.visibility = on ? 'visible' : 'hidden'
      if (!on) return
      e.style.opacity = much.toFixed(3)
      e.style.transform = `translate3d(${numberOf(x)}px, ${numberOf(y)}px, 0)`
      e.classList.toggle('left', x > innerWidth - 180)
    })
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
