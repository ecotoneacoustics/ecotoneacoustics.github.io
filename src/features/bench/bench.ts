/* The material models on the pages. Every <div class="bench" data-model="..."> is a place for one of them.
   One renderer serves all places of a page (engine/bench). It draws only what is on the screen and has changed.
   A model comes apart while its place is scrolled past. The slider below it, dragging, the arrow keys and the list of parts work on it too.
   data-model   name of the model in assets/models/bench
   data-face    which face a wall panel shows first (timber, holes, fabric, woodwool, felt)
   data-way     scroll (default): from its place on the screen; track: from the scroll way of the nearest [data-track]; none: only by slider or code
   data-span    from and to, as parts of that way: "0.1 0.7"
   data-stops   the model rests at these places of its own way, one for every step of the text: "0 .23 .4 .78 1"
   data-yaw, data-pitch, data-zoom, data-shift="x y"   other view than the one the model brings along
   Without WebGL 2 the picture in the place stays: assets/images/bench/NAME.webp */

import { $, $$ } from '@/lib/dom'
import { clamp } from '@/lib/math'
import type { Scope } from '@/lib/scope'
import { benchEngine, joinBench, leaveBench, type BenchEngine } from '@/engine/bench/bench-client'
import { device, exactSize, sharpness } from '@/engine/core/device'

const smooth = (t) => t * t * (3 - 2 * t)
const number = (v, d) => (v === undefined || v === '' ? d : +v)

/** what the places of one page share */
interface Room {
  engine: BenchEngine | null
  load(name: string): Promise<any>
  /** only one model is on the screen */
  single(): boolean
}
/** numbers that would lie on top of each other move aside, along the line between them */
const apart = (dots, room = 25) => {
  for (let n = 0; n < 8; n++)
    for (let i = 0; i < dots.length; i++)
      for (let k = i + 1; k < dots.length; k++) {
        const a = dots[i],
          b = dots[k]
        let x = b.x - a.x,
          y = b.y - a.y,
          d = Math.hypot(x, y)
        if (d >= room) continue
        if (d < 0.5) {
          x = 1
          y = 0.3
          d = 1.04
        }
        const s = (room - d) / 2 / d
        a.x -= x * s
        a.y -= y * s
        b.x += x * s
        b.y += y * s
      }
}
const canDraw = () =>
  'WebGL2RenderingContext' in window &&
  !((navigator as any).deviceMemory < 1.5) &&
  !((navigator as any).connection && (navigator as any).connection.saveData) &&
  !/[?&]still/.test(location.search)

class Place {
  canvas: any
  x: any
  dots: any
  slider: any
  track: any
  way: any
  lists!: any[]
  faces!: any[]
  id!: number
  last!: string
  asked!: boolean
  head: any
  name: any
  box: any
  numbers!: Record<string, any>
  marks: any
  face: any
  seen: any
  first!: boolean
  span: any
  stops: any
  hand!: number
  p: any
  was: any
  change!: number
  focus!: any[] | null
  wantTurn!: number
  wantTilt!: number
  goal: any
  turn: any
  tilt: any
  dim!: number
  kept: any
  busy!: boolean
  slow!: boolean
  sent!: number
  _page!: number[]
  took: any
  onshow: any

  constructor(
    private scope: Scope,
    private room: Room,
    box,
  ) {
    const d = box.dataset
    Object.assign(this, {
      box,
      name: d.model,
      head: null,
      near: false,
      seen: false,
      busy: false,
      last: '',
      p: 1,
      goal: 0,
      hand: null,
      turn: 0,
      tilt: 0,
      wantTurn: 0,
      wantTilt: 0,
      focus: null,
      dim: 0,
      face: d.face || null,
      was: null,
      change: 1,
      first: true,
      way: d.way || 'scroll',
      span: (d.span || '').split(' ').filter(Boolean).map(Number),
      stops: d.stops ? d.stops.split(' ').map(Number) : null,
    })
    this.canvas = $('canvas', box)
    this.x = this.canvas.getContext('2d')
    this.dots = $('.bench-dots', box)
    this.slider = $('input[type=range]', box)
    this.track = this.way === 'track' ? box.closest('[data-track]') : null
    this.lists = $$(`.bench-parts[data-for="${box.id}"]`)
    this.faces = $$(`.bench-faces[data-for="${box.id}"]`)
    this.id = joinBench(this)
    scope.end(() => leaveBench(this.id))
    scope.size(box, () => {
      this.last = ''
    })
    this.hands()
  }
  async open() {
    if (this.asked) return
    this.asked = true
    try {
      this.head = await this.scope.hold(this.room.load(this.name))
    } catch (e) {
      console.warn(e)
      this.box.classList.add('plain')
      return
    }
    const labels = this.head.parts.map((q, i) => ({ q, i })).filter(({ q }) => q.label)
    this.numbers = {}
    let n = 0,
      shared = 0
    for (const { q, i } of labels) {
      if (q.group && shared) {
        this.numbers[i] = shared
        continue
      }
      this.numbers[i] = ++n
      if (q.group) shared = n
    }
    if (this.dots)
      for (const { i } of labels)
        this.dots.append(
          Object.assign(document.createElement('b'), { textContent: this.numbers[i], className: 'bench-dot' }),
        )
    this.marks = labels.map(({ i }) => i)
    if (!this.face && this.head.faces) this.face = this.head.faces[0]
    this.fits()
    if (!this.seen) this.first = false
  }
  // ---- where in its way the model is: 0 put together, 1 taken apart
  scrolled() {
    const h = innerHeight
    let a
    if (this.track) {
      const r = this.track.getBoundingClientRect()
      a = clamp(-r.top / Math.max(1, r.height - h))
    } else {
      const r = this.box.getBoundingClientRect()
      a = clamp((h - r.top) / (h + r.height))
    }
    const [from, to] = this.span.length ? this.span : this.track ? [0.05, 0.85] : [0.3, 0.62]
    a = clamp((a - from) / (to - from))
    if (!this.stops) return a
    const n = this.stops.length - 1,
      i = Math.min(n - 1, Math.floor(a * n)),
      t = clamp((a * n - i - 0.22) / 0.56)
    return this.stops[i] + (this.stops[i + 1] - this.stops[i]) * smooth(t)
  }
  set(p, now?) {
    this.hand = clamp(p)
    if (now) this.p = this.hand
  }
  /** the faces of a wall panel take turns, and so do their lines in the list of parts */
  fits() {
    if (this.head && this.head.faces)
      for (const l of this.lists)
        for (const b of $$('button', l)) {
          const g = this.head.parts[+b.dataset.part].group
          b.parentElement.hidden = !!g && g !== this.face
        }
  }
  choose(face) {
    if (face === this.face) return
    this.was = this.face
    this.face = face
    this.change = 0
    this.fits()
    for (const f of this.faces) for (const b of $$('button', f)) b.setAttribute('aria-pressed', b.dataset.face === face)
    this.box.dispatchEvent(new CustomEvent('face', { detail: face }))
  }
  look(part) {
    const same = part === null || part === undefined
    this.focus = same ? null : [].concat(part)
    for (const l of this.lists)
      for (const b of $$('button', l)) b.classList.toggle('on', !same && this.focus!.includes(+b.dataset.part))
  }
  /** all parts with the same place in the list belong together: the slats of one ceiling, the boards of one floor */
  group(i) {
    const all = this.head.parts,
      name = all[i].name.replace(/\d+$|[A-D]$/, '')
    return all.map((q, k) => k).filter((k) => k === i || all[k].name.replace(/\d+$|[A-D]$/, '') === name)
  }
  hands() {
    const { box, slider } = this
    let held: { x: any; y: any; a: any; b: any } | null = null
    if (slider)
      this.scope.on(slider, 'input', () => {
        this.set(slider.value / 100)
      })
    this.scope.on(box, 'pointerdown', (e) => {
      if (!this.head || e.button || e.target.closest('input, button, a')) return
      held = { x: e.clientX, y: e.clientY, a: this.wantTurn, b: this.wantTilt }
      if (e.pointerType !== 'touch') {
        box.setPointerCapture(e.pointerId)
        e.preventDefault()
      }
      box.classList.add('held')
    })
    this.scope.on(box, 'pointermove', (e) => {
      if (!held) return
      const most = +(box.dataset.most || 58)
      this.wantTurn = clamp(held.a - (e.clientX - held.x) * 0.26, -most, most)
      if (e.pointerType !== 'touch') this.wantTilt = clamp(held.b + (e.clientY - held.y) * 0.12, -9, 14)
    })
    for (const n of ['pointerup', 'pointercancel', 'lostpointercapture'])
      this.scope.on(box, n, () => {
        held = null
        box.classList.remove('held')
      })
    for (const l of this.lists) {
      const over = (e) => {
          const b = e.target.closest('button')
          if (b && this.head) this.look(this.group(+b.dataset.part))
        },
        out = () => this.look(null)
      this.scope.on(l, 'pointerover', (e) => {
        if (e.pointerType === 'mouse') over(e)
      })
      this.scope.on(l, 'pointerleave', (e) => {
        if (e.pointerType === 'mouse') out()
      })
      this.scope.on(l, 'focusin', (e) => {
        if (e.target.matches(':focus-visible')) over(e)
      })
      this.scope.on(l, 'focusout', out)
      this.scope.on(l, 'click', (e) => {
        const b = e.target.closest('button')
        if (!b || !this.head) return
        const on = b.classList.contains('picked')
        $$('button', l).forEach((x) => {
          x.classList.remove('picked')
          x.setAttribute('aria-pressed', 'false')
        })
        if (on) out()
        else {
          b.classList.add('picked')
          b.setAttribute('aria-pressed', 'true')
          over(e)
          if (this.p < 0.6) this.set(1)
        }
      })
    }
    for (const f of this.faces)
      this.scope.on(f, 'click', (e) => {
        const b = e.target.closest('button')
        if (b) this.choose(b.dataset.face)
      })
  }
  // ---- one step: every number glides to where it should be; a picture is asked for only when something changed
  step(dt) {
    if (!this.head || !this.seen) return
    const H = this.head,
      d = this.box.dataset,
      k = (v) => 1 - Math.exp(-dt * v)
    this.goal = this.hand !== null ? this.hand : this.way === 'none' ? number(d.p, 0) : this.scrolled()
    if (device.reduced) this.p = this.hand !== null ? this.hand : 1
    else this.p += (this.goal - this.p) * k(this.hand !== null ? 5 : 9)
    if (Math.abs(this.goal - this.p) < 4e-4) this.p = this.goal
    this.turn += (this.wantTurn - this.turn) * k(9)
    this.tilt += (this.wantTilt - this.tilt) * k(9)
    this.dim += ((this.focus ? 1 : 0) - this.dim) * k(11)
    if (this.focus) this.kept = this.focus
    if (this.dim < 0.004) this.dim = 0
    if (this.change < 1) this.change = Math.min(1, this.change + dt / 0.75)
    if (this.busy || this.box.clientWidth < 2) return
    const [w, h] = exactSize(this.box),
      full = sharpness(w, h, { area: 5.2e6 }),
      moves =
        this.p !== this.goal ||
        this.hand !== null ||
        (this.dim > 0 && this.dim < 1) ||
        this.change < 1 ||
        Math.abs(this.wantTurn - this.turn) + Math.abs(this.wantTilt - this.tilt) > 0.02,
      s = this.slow && moves ? Math.min(full, 1.5) : full,
      sway = number(d.sway, 7) * (smooth(this.p) - 0.5)
    const o = {
      name: this.name,
      w: Math.round(w * s),
      h: Math.round(h * s),
      p: +this.p.toFixed(4),
      yaw: +(number(d.yaw, H.yaw) + this.turn + sway).toFixed(2),
      pitch: +(number(d.pitch, H.pitch) + this.tilt).toFixed(2),
      zoom: number(d.zoom, H.zoom || 0.92),
      shift: d.shift ? d.shift.split(' ').map(Number) : undefined,
      focus: this.dim ? this.kept : null,
      dim: +this.dim.toFixed(3),
      group: this.face,
      last: this.was,
      change: +this.change.toFixed(3),
      page: this.page,
      dark: d.dark ? +d.dark : undefined,
      fit: this.room.single(),
    }
    const key = JSON.stringify(o)
    if (key === this.last) return
    this.last = key
    this.busy = true
    this.sent = performance.now()
    this.room.engine!.draw(this.id, o)
  }
  /** the graphics chip was away */
  again() {
    this.busy = false
    this.last = ''
  }
  get page() {
    if (!this._page) {
      const c = getComputedStyle(this.box.closest('[data-tone]') || document.body)
        .backgroundColor.match(/[\d.]+/g)!
        .map(Number)
      this._page = c.slice(0, 3).map((v) => v / 255)
    }
    return this._page
  }
  show(im, spots) {
    const o = JSON.parse(this.last || '{}'),
      w = o.w || im.width,
      h = o.h || im.height
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w
      this.canvas.height = h
    } else this.x.clearRect(0, 0, w, h)
    this.x.drawImage(im, 0, 0, w, h, 0, 0, w, h)
    if (im.close) im.close()
    this.busy = false
    this.box.classList.add('drawn')
    {
      const L = (this.took = this.took || [])
      L.push(performance.now() - this.sent)
      if (L.length > 24) {
        this.slow = L.sort((a, b) => a - b)[12] > 34
        this.took = null
      }
    } // a slow chip: on a very dense screen fewer points while it moves, all of them at rest
    if (this.slider && this.slider !== document.activeElement) this.slider.value = Math.round(this.p * 100)
    this.box.classList.toggle('apart', this.p > 0.42)
    if (this.dots && spots.length) {
      const at: Record<string, any> = {}
      for (const q of spots) at[q.i] = { x: q.x * this.box.clientWidth, y: q.y * this.box.clientHeight }
      apart(this.marks.map((i) => at[i]).filter(Boolean))
      this.marks.forEach((i, n) => {
        const e = this.dots.children[n],
          q = at[i],
          lit = !this.focus || this.focus.includes(i)
        if (!q) {
          e.style.visibility = 'hidden'
          return
        }
        e.style.visibility = ''
        e.style.opacity = lit ? '' : '.18'
        e.style.transform = `translate(${q.x.toFixed(1)}px, ${q.y.toFixed(1)}px)`
      })
    }
    if (this.onshow) this.onshow(this)
  }
}
export function mountBenches(scope: Scope): void {
  const boxes = $$('.bench')
  const plain = () => boxes.forEach((b) => b.classList.add('plain'))
  const loads: Record<string, Promise<any>> = {}
  const room: Room = {
    engine: null,
    load: (name) => (loads[name] ??= benchEngine().then((e) => e.load(name))),
    single: () => places.filter((p) => p.seen && p.head).length < 2,
  }
  const places = boxes.map((b) => (b.place = new Place(scope, room, b)))
  if (!places.length || !canDraw()) return plain()
  const of = (e) => e.target.place,
    near = scope.watch(
      new IntersectionObserver(
        (L) => {
          for (const e of L)
            if (e.isIntersecting) {
              near.unobserve(e.target)
              of(e).open()
            }
        },
        { rootMargin: '90% 0px 90% 0px' },
      ),
    ),
    seen = scope.watch(
      new IntersectionObserver(
        (L) => {
          for (const e of L) {
            const p = of(e)
            p.seen = e.isIntersecting
            if (!p.seen) {
              p.hand = null
            }
          }
        },
        { rootMargin: '4% 0px 4% 0px' },
      ),
    )
  const go = () => {
    places.forEach((p) => {
      near.observe(p.box)
      seen.observe(p.box)
    })
    scope.hold(benchEngine()).then((e) => {
      room.engine = e
    }, plain)
  }
  scope.idle(go, 900, 200)
  let phone = 0
  scope.tick((t, ms) => {
    if (!room.engine || document.hidden) return
    const dt = Math.min(0.06, ms / 1000)
    phone += dt
    if (device.touch && phone < 0.0155) return
    for (const p of places) p.step(device.touch ? phone : dt)
    phone = 0
  })
}
