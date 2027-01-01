/* The names on the model. Between two rooms one sees all of them from outside: every part has its name, and is a link straight into it. The picture tells where the corners of every part are on the screen (engine/scene/model.ts),
   this file puts a clickable area over each of them and the name beside it, joined by a thin line like the annotations in the rooms. The part below the pointer keeps its light, its ceiling comes in, and the other two step back. */

import { $, $$ } from '@/lib/dom'
import { gsap } from '@/lib/gsap'
import type { Scope } from '@/lib/scope'
import { clamp, smooth } from '@/lib/math'

const DIM = 0.38
/** the outline around some points: x, y, x, y … */
const hull = (n) => {
  const p: any[] = []
  for (let i = 0; i < n.length; i += 2) p.push([n[i], n[i + 1]])
  p.sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const turn = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const half = (p) => {
    const h: any[] = []
    for (const q of p) {
      while (h.length > 1 && turn(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop()
      h.push(q)
    }
    h.pop()
    return h
  }
  return [...half(p), ...half(p.reverse())]
}
const bounds = (h) => ({
  left: Math.min(...h.map((p) => p[0])),
  right: Math.max(...h.map((p) => p[0])),
  top: h.reduce((a, p) => (p[1] < a[1] ? p : a)),
  foot: h.reduce((a, p) => (p[1] > a[1] ? p : a)),
})
export class Gates {
  box: any
  now: any
  says!: any[][]
  items!: { a: any; i: number; area: any; tag: any; line: any }[]
  on: any
  held!: boolean
  shown: any
  numbers!: {
    lit0: number
    lit1: number
    lit2: number
    up0: number
    roof2: number
    up2: number
    roof3: number
    up3: number
  }
  settled: any
  live!: boolean
  tall!: boolean
  sizes: any
  wide: any

  constructor(
    private scope: Scope,
    box,
  ) {
    this.box = box
    this.now = 1
    this.says = [...box.querySelectorAll('h2, .gates-cue')].map((e) => [...e.querySelectorAll('span')])
    this.items = [...box.querySelectorAll('.gate')].map((a, i) => ({
      a,
      i,
      area: $('.gate-area', a),
      tag: $('.gate-tag', a),
      line: $$('polyline', box)[i],
    }))
    this.on = -1
    this.held = false
    this.shown = -1
    this.numbers = { lit0: 1, lit1: 1, lit2: 1, up0: 0, roof2: 0, up2: 1.1, roof3: 0, up3: 1 }
    for (const it of this.items) {
      this.scope.on(it.a, 'pointerenter', (e) => {
        if (e.pointerType === 'mouse') this.point(it.i)
      })
      this.scope.on(it.a, 'pointerleave', () => {
        if (!it.a.matches(':focus-visible')) this.point(-1)
      })
      this.scope.on(it.a, 'focus', () => {
        if (it.a.matches(':focus-visible')) this.point(it.i)
      })
      this.scope.on(it.a, 'blur', () => this.point(-1))
    }
  }
  size() {
    this.settled = false
    this.mark()
  }
  /** how wide the letters of a name are */
  text(i) {
    const r = document.createRange()
    r.selectNodeContents(this.items[i].tag.querySelector('.gate-name'))
    return r.getBoundingClientRect().width
  }
  /** which part is pointed at, or -1 */
  point(k) {
    if (this.held || k === this.on) return
    this.on = k
    this.items.forEach((it) => {
      it.a.classList.toggle('on', it.i === k)
      it.a.classList.toggle('off', k >= 0 && it.i !== k)
      it.line.classList.toggle('on', it.i === k)
    })
    const to = (v, duration, ease) => gsap.to(this.numbers, { ...v, duration, ease, overwrite: 'auto' })
    to(
      { lit0: k > 0 ? DIM : 1, lit1: k >= 0 && k !== 1 ? DIM : 1, lit2: k >= 0 && k !== 2 ? DIM : 1 },
      0.6,
      'power2.out',
    )
    // the hall lifts its ceiling, office and classroom get theirs, one element after the other
    to({ up0: k === 0 ? 1.6 : 0 }, 1, 'power3.out')
    to({ roof2: k === 1 ? 1 : 0 }, k === 1 ? 1.3 : 0.6, 'power1.inOut')
    to({ roof3: k === 2 ? 1 : 0 }, k === 2 ? 1.3 : 0.6, 'power1.inOut')
  }
  /** points: for each of the three parts the corners of its pieces as the picture on screen has them, eight for each piece. p: how much of the names is there */
  draw(points, p, still) {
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
        this.box.style.setProperty('--p', 0)
      }
      return
    }
    if (p !== this.shown) {
      this.shown = p
      this.box.style.visibility = 'visible'
      this.box.style.setProperty('--p', p.toFixed(3))
    }
    const W = innerWidth,
      H = this.box.clientHeight,
      tall = matchMedia('(max-aspect-ratio: 37/40)').matches,
      side = parseFloat(getComputedStyle(this.box).paddingLeft),
      all = points.map((g) => {
        const L: any[] = []
        for (let i = 0; i < g.length; i += 16) L.push(hull(g.slice(i, i + 16)))
        return L
      })
    this.items.forEach((it, i) => {
      const way = all[i].map((h) => [...h, h[0]].map((q) => `${q[0]}px ${q[1]}px`)),
        joined = [...way.flat(), ...(way.length > 1 ? [way[0][0]] : [])]
      it.area.style.clipPath = `polygon(${joined.join(',')})`
    })
    if (!this.settled || !still) {
      this.settled = still
      const hall = bounds(all[0][0]),
        office = bounds(all[1][0]),
        school = bounds(all[2][0]),
        cinema = bounds(all[0][1]),
        size = this.items.map((it) => [it.tag.offsetWidth, it.tag.offsetHeight])
      const put = (i, x, y) => {
        const it: any = this.items[i]
        it.at = [Math.round(clamp(x, side, W - side - size[i][0])), Math.round(clamp(y, 70, H - size[i][1] - 14))]
        it.tag.style.transform = `translate(${it.at[0]}px, ${it.at[1]}px)`
      }
      if (tall) {
        const gap = Math.min(12, W * 0.03)
        put(0, side, Math.min(hall.foot[1] + gap, office.top[1] - gap - size[0][1]))
        put(1, Math.max(office.right + gap, W - side - size[1][0]), cinema.foot[1] + gap)
        put(2, side, Math.max(office.foot[1] + gap, school.foot[1] - size[2][1]))
      } else {
        put(0, hall.right + W * 0.026, hall.top[1] + 6)
        put(1, side, office.foot[1] + H * 0.028)
        const x = W - side - size[2][0],
          free = school.foot[0] - this.text(2) - 18
        put(2, free < x && x - free < 48 ? free : x, school.foot[1] + H * 0.028)
      }
      this.tall = tall
      this.sizes = size
      this.wide = this.items.map((it, i) => this.text(i))
    }
    // the thin lines from the names to the parts of the model
    this.items.forEach((it: any, i) => {
      const h = all[i][0],
        b = bounds(h),
        [x, y] = it.at,
        [w] = this.sizes[i],
        rule = y + $('.gate-rule', it.tag).offsetTop + 0.5
      let q
      if (tall) {
        const right = i !== 1,
          from = right ? x + w : x,
          to = i === 0 ? bounds(all[0][1]).left + 6 : right ? b.left + 6 : b.right - 6
        q = [
          [from, rule],
          [to, rule],
        ]
        if (right ? to < from : to > from) q = []
      } else if (i === 0) {
        const end = [b.right - 4, h.reduce((a, p) => (Math.abs(p[0] - b.right) < 3 ? Math.min(a, p[1]) : a), 1e9) + 16]
        q = [[x, rule], [Math.max(end[0] + 10, x - Math.abs(end[1] - rule)), rule], end]
      } else {
        // up to the lowest corner of the part, never through the name or the arrow
        const f = b.foot,
          u = f[0],
          name = this.wide[i],
          dial = $('.run', it.tag).getBoundingClientRect().width,
          over = (u > x - 6 && u < x + Math.min(name, w - dial) + 8) || (u > x + w - dial - 8 && u < x + w + 8),
          up = Math.min(rule, f[1] + 6)
        q = over
          ? y - 6 > up
            ? [
                [u, y - 6],
                [u, up],
              ]
            : []
          : u < x
            ? [
                [x, rule],
                [u, rule],
                [u, up],
              ]
            : u > x + w
              ? [
                  [x + w, rule],
                  [u, rule],
                  [u, up],
                ]
              : [
                  [u, rule],
                  [u, up],
                ]
      }
      it.line.setAttribute('points', q.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' '))
      const long = q.length > 1 ? q.slice(1).reduce((a, p, k) => a + Math.hypot(p[0] - q[k][0], p[1] - q[k][1]), 0) : 0
      it.line.style.strokeDasharray = `${(long * smooth(clamp(p * 1.6 - 0.5))).toFixed(1)} ${(long + 9).toFixed(1)}`
    })
  }
  /** which stop this is: 1 after the auditorium, 2 after the office, 3 after the classroom. The words change, the rooms one has seen are marked, and the next one stands out */
  stop(k) {
    if (k === this.now) return
    this.now = k
    this.settled = false
    for (const L of this.says)
      L.forEach((e, i) => {
        e.hidden = i !== k - 1
      })
    this.mark()
  }
  mark() {
    this.items.forEach(({ a, i }) => {
      a.classList.toggle('seen', i < this.now)
      a.classList.toggle('next', i === this.now)
    })
  }
}
