/* Turns a few progress numbers (0 to 1, set by the film) into the place of every object of the hall.
   It has no memory: the same numbers always give the same picture, so scrolling back plays the film backwards. */

import * as THREE from 'three'
import { clamp, smooth, smoother, easeOut as out, stagger, lerp } from '@/lib/math'

const along = (z) => clamp((13.6 + z) / 22.6)

export class Construction {
  h: any
  seats: any
  drawing: any
  keys!: any[]
  floor: any
  stage: any
  shell: any
  doors: any
  core: any
  alcove: any
  curtain: any
  bays!: any[]
  leftBays: any
  wallSpeakers: any
  arrays: any
  stageSpeakers: any
  tiers!: any[]
  steps: any
  stairTrim: any
  ring: any
  downlights: any
  fins!: any[]
  leds: any
  q!: THREE.Quaternion
  qe!: THREE.Euler
  open: any
  openIndex!: Map<any, any>
  hover: any
  hoverAmount!: number
  near: any
  lines!: Map<any, any>
  v!: THREE.Vector3
  want: any

  constructor(hall, seats, drawing) {
    this.h = hall
    this.seats = seats
    this.drawing = drawing
    this.keys = []
    const m = (re) => hall.match(re),
      by = (f) => (a, b) => f(a) - f(b)
    this.floor = m(/^Floor/)
    this.stage = m(/^Stage_/)
    this.shell = m(
      /^(Wall_|Flank|Column|Back_Wall|Side_Panel|Side_Header|Side_Sill|Side_Return|Ledge|Door|Over_Door|Exit|Rear_Corner|Left_Dado|Dado)/,
    ).filter(
      (p) => p.name !== 'Door_Leaf_Left' && p.name !== 'Door_Leaf_Right' && !/^Door_(Handle|Closer)/.test(p.name),
    )
    this.doors = m(/^Door_(Leaf|Handle|Closer)/)
    this.core = m(/^Wall_Right_Core/)
    this.alcove = m(/^Alcove/)
    this.curtain = m(/^Curtain/)
    this.bays = []
    for (let i = 1; i <= 7; i++) this.bays.push(m(new RegExp(`^Bay_${i}_`)))
    this.leftBays = m(/^Left_Bay/)
    // loudspeakers: on the walls from the front to the back, then the hanging ones and those on the stage
    this.wallSpeakers = m(/^Speaker_(Left|Right)_/)
    this.arrays = m(/^Speaker_Array/)
    this.stageSpeakers = m(/^Speaker_(Floor|Monitor)/)
    this.tiers = []
    for (let r = 13; r > 0; r--) this.tiers.push(m(new RegExp(`^Tier_(Edge_)?${String(r).padStart(2, '0')}$`)))
    this.steps = m(/^Stair_.*_Step_/)
    this.stairTrim = m(/^Stair_.*_(Edges|LED|Edge_Line|Handrail|Rail_Posts)$/)
    this.ring = m(/^(Ring_|Upper_Ceiling|Ceiling_Void)/)
    this.downlights = m(/^Downlight/)
    this.fins = []
    const order = 'CABD'
    for (const w of order) {
      const f = m(new RegExp(`^Wave_${w}_Fin`)).sort(by((p) => +p.name.slice(-2)))
      f.push(hall.part(`Wave_${w}_Edge_Fin`))
      f.forEach((p, i) => {
        p.wave = w
        p.order = i
      })
      this.fins.push(...f)
    }
    this.fins.forEach((p, i) => {
      p.i = i
    })
    this.leds = m(/^Wave_._LED/)
    this.leds.forEach((p) => {
      p.i = this.fins.findIndex((f) => f.name === p.name.replace('LED', 'Edge_Fin'))
    })
    this.q = new THREE.Quaternion()
    this.qe = new THREE.Euler()
    // ceiling chapter: these fins open up
    this.open = this.fins.filter((p) => p.wave === 'B' || (p.wave === 'D' && p.order < 9))
    this.openIndex = new Map(this.open.map((p, i) => [p, i]))
    this.hover = null
    this.hoverAmount = 0
    // what stands between the visitor and the hall when it is seen from outside, as a model
    this.near = m(
      /^(Wall_Back|Wall_Left|Back_Wall_Panel|Left_|Flank|Column|Ceiling_Void|Ring_|Upper_Ceiling|Downlight|Speaker_Left)/,
    )
  }
  update(S) {
    const h = this.h,
      key = [
        S.strip,
        S.floor,
        S.stage,
        S.walls,
        S.panels,
        S.tiers,
        S.seats,
        S.shellCeiling,
        S.fins,
        S.doors,
        S.open,
        S.finLight,
        S.bay,
        S.peel,
        S.up0,
        S.cutaway,
        this.hover ? this.hover.index : -1,
        this.hoverAmount,
      ]
        .map((v) => v.toFixed(4))
        .join()
    if (key === this.keys[h.set]) return false
    this.keys[h.set] = key
    // the finish can be taken away again, from the stage to the last row: 1 = this part is still there
    const keep = (p) => (S.strip <= 0 ? 1 : 1 - smooth(clamp((S.strip * 1.34 - along(p.center.z)) / 0.34)))
    for (const p of this.floor) {
      h.put(p, 0, 0, 0, clamp(S.floor))
      h.bareFloor(p, 1 - smooth(S.tiers * 1.6))
    }
    this.stage.forEach((p) => {
      const t = smoother(S.stage)
      h.put(p, 0, -0.78 * (1 - t), 0, S.stage > 0.001 ? 1 : 0)
    })
    for (const p of this.shell) {
      const d = p.center.z < -8 ? 0 : 0.12
      h.put(p, 0, 0, 0, smooth(clamp((S.walls - d) / (0.82 - d))) * keep(p))
    }
    for (const p of this.core) h.put(p, 0, 0, 0, S.doors > 0.001 ? 0 : smooth(S.walls) * keep(p))
    for (const p of this.curtain) h.put(p, 0, 0, 0, smooth(clamp((S.walls - 0.05) / 0.7)) * keep(p))
    for (const p of this.alcove) h.put(p, 0, 0, 0, smooth(clamp((S.walls - 0.3) / 0.6)) * keep(p))
    // the acoustic wall: backing, then ribs, pilasters and perforated boards slide in from the room, bay after bay
    this.bays.forEach((bay, i) => {
      const p0 = Math.min(stagger(S.panels, i, 7, 3.4), 1 - stagger(S.strip, i, 7, 3.4))
      for (const p of bay) {
        const n = p.name,
          late = /Backing|Reveal/.test(n)
            ? 0
            : /Fluted/.test(n)
              ? 0.14
              : /Plain/.test(n)
                ? 0.26
                : /Perforated/.test(n)
                  ? 0.4
                  : 0.55,
          t = clamp((p0 - late) / 0.45),
          e = out(t)
        // the story of the wall: one board is cut off above eye level, then the soft core behind it, so all layers can be seen
        if (/Hollow/.test(n)) h.put(p, 0, 0, 0, S.bay > 0.002 ? 1 : 0)
        else if (/Core/.test(n))
          h.put(
            p,
            -0.47 * smoother(clamp(S.bay * 1.25 - 0.25)),
            0,
            0,
            S.bay > 0.002 ? lerp(1, 0.308, smooth((S.bay - 0.1) / 0.6)) : 0,
          )
        else if (i === 1 && S.bay > 0 && /Perforated/.test(n))
          h.put(p, -0.96 * smoother(S.bay), 0, 0, lerp(1, 0.252, smooth(S.bay * 1.6)))
        else if (/LED|Spot|Backing|Reveal/.test(n)) h.put(p, 0, 0, 0, smooth(clamp((p0 - late) / 0.4)))
        else h.put(p, -1.5 * (1 - e), 0.35 * (1 - e), 0, t > 0 ? clamp(0.12 + t * 1.4) : 0)
      }
    })
    this.leftBays.forEach((p) => h.put(p, 0, 0, 0, smooth(S.panels) * keep(p)))
    for (const p of this.wallSpeakers) {
      const t = clamp((S.panels - 0.62 - 0.22 * along(p.center.z)) / 0.16),
        side = /Left/.test(p.name) ? 0.5 : -0.5
      h.put(p, side * (1 - out(t)), 0, 0, t > 0.02 && keep(p) > 0.5 ? 1 : 0)
    }
    for (const p of this.arrays) {
      const t = clamp((S.fins - 0.55) / 0.45)
      h.put(p, 0, 1.6 * (1 - out(t)), 0, t > 0.02 && keep(p) > 0.5 ? 1 : 0)
    }
    // on the stage and beside it they belong to the hall itself: they come up with the stage and stay when the finish is taken away (their shadows are part of its light)
    for (const p of this.stageSpeakers) {
      const t = /Monitor/.test(p.name) ? smoother(S.stage) : clamp((S.tiers - 0.1) / 0.5)
      h.put(p, 0, /Monitor/.test(p.name) ? -0.78 * (1 - t) : 0.5 * (1 - out(t)), 0, t > 0.002 ? 1 : 0)
    }
    // tiers and steps rise out of the floor, front row first; a tier is never higher than one step above the tier before it
    this.tiers.forEach((set, i) => {
      const t = smooth(stagger(S.tiers, i, 13, 5))
      for (const p of set) {
        h.put(p, 0, -(this.level(i) + 0.25) * (1 - t), 0, t > 0 ? 1 : 0)
        h.seated(p, smooth(clamp((S.seats * 1.16 - (i / 13) * 0.84) / 0.22)))
      }
    })
    this.steps.forEach((p) => {
      const n = +p.name.slice(-2) - 1,
        t = smooth(stagger(S.tiers, n / 2, 13, 5))
      h.put(p, 0, -(0.17 * (n + 1) + 0.2) * (1 - t), 0, t > 0 ? 1 : 0)
      h.seated(p, 1)
    })
    for (const p of this.stairTrim) {
      const t = clamp((S.tiers - 0.82) / 0.18)
      h.put(p, 0, /Rail|rail/.test(p.name) ? -0.9 * (1 - out(t)) : -0.02 * (1 - t), 0, t > 0.02 ? 1 : 0)
    }
    // ceiling
    for (const p of this.ring) h.put(p, 0, 0, 0, smooth(S.shellCeiling) * keep(p))
    for (const p of this.downlights) {
      const t = clamp((S.shellCeiling * 1.5 - 0.3 - along(p.center.z)) / 0.2)
      h.put(p, 0, 0, 0, t > 0.5 && keep(p) > 0.5 ? 1 : 0)
    }
    const nf = this.fins.length
    for (const p of this.fins) {
      const t = Math.min(stagger(S.fins, p.i, nf, 26), 1 - stagger(S.strip, p.i, nf, 40)),
        e = out(t)
      this.fin(p, S, (1 - e) * 1.5, clamp(t * 1.25))
    }
    for (const p of this.leds) {
      const t = Math.min(stagger(S.fins, p.i, nf, 26), 1 - stagger(S.strip, p.i, nf, 40)),
        e = out(t)
      this.fin(p, S, (1 - e) * 1.5, clamp(t * 1.25))
    }
    // the double door to the passage: both leaves slide into the wall, the handles stay in the opening
    const a = smoother(S.doors) * 0.955
    if (S.cutaway > 0.0005) {
      for (const p of this.near) h.put(p, 0, 0, 0, 1 - smooth(S.cutaway * 1.02))
      h.put(h.part('Wall_Behind_Stage'), 0, 0, 0, Math.min(S.walls, lerp(1, 0.67, smooth(S.cutaway))))
    }
    for (const p of this.doors) h.put(p, 0, 0, /Left/.test(p.name) ? -a : a, smooth(clamp(S.walls / 0.8)) * keep(p))
    h.leaves(S.peel)
    return true
  }
  fin(p, S, y, reveal) {
    const h = this.h,
      base = p.name.endsWith('_LED') ? this.fins[p.i] : p,
      k = this.openIndex.get(base)
    let dy = 0
    if (k !== undefined && S.open > 0) {
      const n = this.open.length,
        t = smoother(clamp(S.open * 1.5 - (k / n) * 0.5))
      dy = -t * (0.22 + 0.62 * (0.5 + 0.5 * Math.sin(k * 0.62))) * (base.wave === 'D' ? 0.75 : 1)
    }
    if (S.up0 > 0) y += S.up0 * (0.82 + 0.18 * Math.cos((base.order || 0) * 0.21))
    h.put(p, 0, y + dy, 0, reveal)
    const on = k !== undefined ? S.finLight * 0.55 : 0
    h.lift(p, Math.max(on, this.hover === base ? this.hoverAmount : 0))
  }
  level(i) {
    return 0.17 + 0.34 * i
  }
  /** the line of points along a slat, taken from its own geometry */
  line(p) {
    if (p.line) return p.line
    if (!this.lines) {
      const g = this.h.batches.ceiling.geometry,
        A = g.attributes.aId.array,
        X = g.attributes.position.array,
        by = new Map()
      for (let i = 0; i < A.length / 3; i++) {
        const k = A[i * 3]
        if (!by.has(k)) by.set(k, [])
        by.get(k).push([X[i * 3], X[i * 3 + 1], X[i * 3 + 2]])
      }
      this.lines = by
    }
    const v = this.lines
        .get(p.index)
        .slice()
        .sort((a, b) => a[2] - b[2]),
      n = 26,
      out: any[] = []
    for (let i = 0; i < n; i++) {
      const s = v.slice(
        Math.floor((i / n) * v.length),
        Math.max(Math.floor(((i + 1) / n) * v.length), Math.floor((i / n) * v.length) + 1),
      )
      let y = 9
      const m = [0, 0, 0]
      for (const q of s) {
        m[0] += q[0] / s.length
        m[2] += q[2] / s.length
        y = Math.min(y, q[1])
      }
      m[1] = y
      out.push(m)
    }
    return (p.line = out)
  }
  spot(p, t) {
    return this.line(p)[Math.floor(t * 25)].slice()
  }
  point(x, y, camera) {
    let best: any = null,
      near = 0.035
    const v = this.v || (this.v = new THREE.Vector3()),
      a = camera.aspect
    if (x < 5)
      for (const p of this.fins) {
        const s = this.h.state,
          k = p.index * 16
        for (const q of this.line(p)) {
          v.set(q[0], q[1] + s[k + 1], q[2]).project(camera)
          if (v.z > 1) continue
          const d = Math.hypot(v.x - x, (v.y - y) / a)
          if (d < near) {
            near = d
            best = p
          }
        }
      }
    this.want = best
  }
  hoverTick(dt) {
    if (this.want === undefined) return false
    const to = this.want && this.want === this.hover ? 1 : 0,
      k = 1 - Math.exp(-dt * 9),
      was = this.hoverAmount
    this.hoverAmount += (to - this.hoverAmount) * k
    if (this.hoverAmount < 0.02 && this.want !== this.hover) {
      this.hover = this.want
      this.hoverAmount = 0.02
    }
    if (Math.abs(this.hoverAmount - to) < 0.004) this.hoverAmount = to
    return this.hoverAmount !== was
  }
}
