/* The one annotation on the screen: a thin line from the words to the component, and small numbers where layers or places are named.
   Words: li data-beat in the page. Clicked, it opens: legend.ts. When and where: engine/film/stories.ts. How far it has come out follows from the film time alone, so it goes back in when you scroll back. There is never more than one. */

import { $ } from '@/lib/dom'
import { BEATS } from '@/engine/film/stories'
import { clamp, smooth } from '@/lib/math'
import type { Scope } from '@/lib/scope'

export class Annotation {
  box: any
  lines!: any[]
  ring: any
  numbers!: any[]
  sides!: { left: any; right: any }
  items: any
  on: any
  near!: number
  press: any
  hits!: HTMLButtonElement[]
  small!: boolean

  constructor(
    private scope: Scope,
    box,
  ) {
    this.box = box
    this.lines = [...box.querySelectorAll('polyline')]
    this.ring = $('.told-end', box)
    this.numbers = [...box.querySelectorAll('.told-number')]
    this.sides = { left: $('.told-left', box), right: $('.told-right', box) }
    this.items = BEATS.map((b) => {
      const el = $(`[data-beat="${b.id}"]`)
      if (el && b.side === 'right') el.classList.add('right')
      return (
        el && {
          b,
          el,
          rule: $('.rule', el),
          parts: [...el.children].filter((e) => !e.classList.contains('rule')),
        }
      )
    })
    this.on = null
    this.near = 0
    this.size()
    // the end of the line and the numbers can be pressed too: buttons without a picture over them, a second way for mouse and finger (the list in the annotation is the one for the keyboard)
    this.press = null
    this.hits = [this.ring, ...this.numbers].map((e, i) => {
      const h = document.createElement('button')
      h.type = 'button'
      h.className = 'told-hit'
      h.tabIndex = -1
      h.setAttribute('aria-hidden', 'true')
      this.scope.on(h, 'click', () => this.on && this.press && this.press(this.on.b, i - 1))
      return this.scope.put(h)
    })
  }
  /** a button over the end of the line (0) or a number (1 to 3), or none */
  hit(i, x?, y?) {
    const h: any = this.hits[i],
      on = x !== undefined
    if (on !== !!h.on) {
      h.on = on
      h.style.visibility = on ? 'visible' : 'hidden'
    }
    if (on) h.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
  }
  size() {
    this.small = matchMedia('(max-aspect-ratio: 37/40)').matches
    for (const i of this.items) if (i) i.at = null
  }
  /** upright screens: where the words of each annotation begin, as a share of the height of the picture */
  /** where the words begin, as a share of the height. spare = how much higher they stand when the bars of a phone browser are out */
  tops(height, spare = 0) {
    return this.small
      ? this.items.map((i) =>
          i
            ? (i.rule.getBoundingClientRect().top - i.el.closest('.view').getBoundingClientRect().top - spare) / height
            : 0,
        )
      : null
  }
  /** spots: beat, then x, y, in sight for the end of the line and for each number, as the picture on screen has them */
  draw(spots, reel, clock, near = 0, part = 0) {
    const it = spots.length ? this.items[spots[0]] : null,
      b = it && it.b
    if (!it || b.reel !== reel) return this.clear()
    const p = smooth((clock - b.first) / 0.2) * (1 - smooth((clock - b.last + 0.12) / 0.11))
    if (p < 0.004) return this.clear()
    if (near !== this.near || near > 0) {
      this.near = near
      it.at = null
    }
    if (this.on !== it) {
      this.clear()
      this.on = it
      it.el.classList.add('on')
      it.el.style.visibility = this.box.style.visibility = 'visible'
    }
    it.parts.forEach((e, i) => {
      const q = smooth(p * (1.5 + i * 0.12) - 0.12 * i - 0.1 * Number(i > 0))
      e.style.opacity = q.toFixed(3)
      e.style.transform = `translate3d(0, ${((1 - q) * 14).toFixed(1)}px, 0)`
    })
    it.rule.style.setProperty('--draw', smooth(p * 2.2).toFixed(3))
    const side = this.small ? 'left' : b.side
    for (const k in this.sides) this.sides[k].style.opacity = k === side ? p.toFixed(3) : 0
    if (!it.at) {
      const r = it.el.getBoundingClientRect()
      it.at = { left: r.left, right: r.right, y: it.rule.getBoundingClientRect().top + 0.5 }
    } // measured once, for the words stand still while they are read, and again while the annotation opens and closes
    const at = it.at,
      x = spots[1],
      y = spots[2],
      seen = spots[3] && x > 4 && x < innerWidth - 4 && y > 54 && y < (this.small ? at.y - 6 : innerHeight - 20)
    let way = ''
    if (seen) {
      let a, e
      if (this.small) {
        const u = clamp(x, at.left + 24, at.right - 2)
        a = [u, at.y]
        e = [u, Math.min(at.y, y + Math.abs(x - u))]
      } // upright: straight up from the hairline, then to the component
      else {
        const to = side === 'left' ? 1 : -1,
          from = to > 0 ? at.right : at.left,
          bend = x - to * Math.abs(y - at.y) * 0.8
        a = [from, at.y]
        e = [to > 0 ? Math.max(from + 18, Math.min(bend, x)) : Math.min(from - 18, Math.max(bend, x)), at.y]
      }
      way = `${a[0].toFixed(1)},${a[1].toFixed(1)} ${e[0].toFixed(1)},${e[1].toFixed(1)} ${x.toFixed(1)},${y.toFixed(1)}`
      const long = Math.hypot(e[0] - a[0], e[1] - a[1]) + Math.hypot(x - e[0], y - e[1]),
        q = smooth(p * 2 - 0.86) * (1 - smooth(near * 2.4))
      for (const l of this.lines) l.style.strokeDasharray = `${(long * q).toFixed(1)} ${(long + 9).toFixed(1)}`
      this.ring.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${(smooth(p * 3 - 2) * (1 - smooth(near * 2.4))).toFixed(3)})`
    }
    for (const l of this.lines) l.setAttribute('points', way)
    this.ring.style.visibility = seen ? 'visible' : 'hidden'
    if (seen && b.inside && p > 0.6 && near < 0.02) this.hit(0, x, y)
    else this.hit(0)
    this.numbers.forEach((e, i) => {
      const k = 4 + i * 3,
        on =
          spots[k + 2] &&
          spots[k] > 8 &&
          spots[k] < innerWidth - 8 &&
          spots[k + 1] > 62 &&
          spots[k + 1] < (this.small ? at.y - 14 : innerHeight - 10) &&
          (this.small || (b.side === 'left' ? spots[k] > at.right + 14 : spots[k] < at.left - 14)),
        q = on ? smooth(p * 3 - 1.4) * smooth(near * 3.4 - 2.1 - 0.12 * i) : 0
      e.classList.toggle('now', i === part)
      e.style.visibility = q > 0.01 ? 'visible' : 'hidden'
      if (on && q > 0.5) this.hit(i + 1, spots[k], spots[k + 1])
      else this.hit(i + 1)
      if (on)
        e.style.transform = `translate3d(${spots[k].toFixed(1)}px, ${spots[k + 1].toFixed(1)}px, 0) scale(${q.toFixed(3)})`
    })
  }
  clear() {
    if (!this.on) return
    this.on.el.classList.remove('on')
    this.on.el.style.visibility = this.box.style.visibility = 'hidden'
    this.ring.style.visibility = ''
    for (const e of this.numbers) e.style.visibility = ''
    this.hits.forEach((h, i) => this.hit(i))
    this.on = null
  }
}
