/* Turns a few progress numbers (0 to 1, set by the film) into the place of every object of the hall.
   It has no memory: the same numbers always give the same picture, so scrolling back plays the film backwards. */
(function () {
  'use strict'
  const { clamp, smooth, smoother, out, stagger, lerp } = ECO
  class Construction {
    constructor (hall, seats, drawing) {
      this.h = hall; this.seats = seats; this.drawing = drawing; this.keys = []
      const m = (re) => hall.match(re), by = (f) => (a, b) => f(a) - f(b)
      this.floor = m(/^Floor/); this.stage = m(/^Stage_/)
      this.shell = m(/^(Wall_|Flank|Column|Back_Wall|Side_Panel|Side_Header|Side_Sill|Side_Return|Ledge|Door|Over_Door|Exit|Rear_Corner|Left_Dado|Dado)/).filter(p => p.name !== 'Door_Leaf_Left' && p.name !== 'Door_Leaf_Right' && !/^Door_(Handle|Closer)/.test(p.name))
      this.doors = m(/^Door_(Leaf|Handle|Closer)/)
      this.core = m(/^Wall_Right_Core/)
      this.alcove = m(/^Alcove/); this.curtain = m(/^Curtain/)
      this.bays = []; for (let i = 1; i <= 7; i++) this.bays.push(m(new RegExp(`^Bay_${i}_`)))
      this.leftBays = m(/^Left_Bay/)
      // loudspeakers: on the walls from the front to the back, then the hanging ones and those on the stage
      this.wallSpeakers = m(/^Speaker_(Left|Right)_/); this.arrays = m(/^Speaker_Array/); this.stageSpeakers = m(/^Speaker_(Floor|Monitor)/)
      this.tiers = []; for (let r = 13; r > 0; r--) this.tiers.push(m(new RegExp(`^Tier_(Edge_)?${String(r).padStart(2, '0')}$`)))
      this.steps = m(/^Stair_.*_Step_/); this.stairTrim = m(/^Stair_.*_(Edges|LED|Edge_Line|Handrail|Rail_Posts)$/)
      this.ring = m(/^(Ring_|Upper_Ceiling|Ceiling_Void)/); this.downlights = m(/^Downlight/)
      this.fins = []; const order = 'CABD'
      for (const w of order) { const f = m(new RegExp(`^Wave_${w}_Fin`)).sort(by(p => +p.name.slice(-2))); f.push(hall.part(`Wave_${w}_Edge_Fin`)); f.forEach((p, i) => { p.wave = w; p.order = i }); this.fins.push(...f) }
      this.fins.forEach((p, i) => { p.i = i }); this.leds = m(/^Wave_._LED/); this.leds.forEach(p => { p.i = this.fins.findIndex(f => f.name === p.name.replace('LED', 'Edge_Fin')) })
      this.q = new THREE.Quaternion(); this.qe = new THREE.Euler()
      // ceiling chapter: these fins open up
      this.open = this.fins.filter(p => (p.wave === 'B') || (p.wave === 'D' && p.order < 9)); this.openIndex = new Map(this.open.map((p, i) => [p, i]))
      this.hover = null; this.hoverAmount = 0
      // what stands between the visitor and the hall when it is seen from outside, as a model
      this.near = m(/^(Wall_Back|Wall_Left|Back_Wall_Panel|Left_|Flank|Column|Ceiling_Void|Ring_|Upper_Ceiling|Downlight|Speaker_Left)/)
    }
    update (S) {
      const h = this.h, key = [S.strip, S.floor, S.stage, S.walls, S.panels, S.tiers, S.seats, S.shellCeiling, S.fins, S.doors, S.open, S.finLight, S.bay, S.peel, S.up0, S.cutaway, this.hover ? this.hover.index : -1, this.hoverAmount].map(v => v.toFixed(4)).join()
      if (key === this.keys[h.set]) return false
      this.keys[h.set] = key
      // the finish can be taken away again, from the stage to the last row: 1 = this part is still there
      const keep = (p) => S.strip <= 0 ? 1 : 1 - smooth(clamp((S.strip * 1.34 - along(p.center.z)) / .34))
      for (const p of this.floor) { h.put(p, 0, 0, 0, clamp(S.floor)); h.bareFloor(p, 1 - smooth(S.tiers * 1.6)) }
      this.stage.forEach((p) => { const t = smoother(S.stage); h.put(p, 0, -.78 * (1 - t), 0, S.stage > .001 ? 1 : 0) })
      for (const p of this.shell) { const d = p.center.z < -8 ? 0 : .12; h.put(p, 0, 0, 0, smooth(clamp((S.walls - d) / (.82 - d))) * keep(p)) }
      for (const p of this.core) h.put(p, 0, 0, 0, S.doors > .001 ? 0 : smooth(S.walls) * keep(p))
      for (const p of this.curtain) h.put(p, 0, 0, 0, smooth(clamp((S.walls - .05) / .7)) * keep(p))
      for (const p of this.alcove) h.put(p, 0, 0, 0, smooth(clamp((S.walls - .3) / .6)) * keep(p))
      // the acoustic wall: backing, then ribs, pilasters and perforated boards slide in from the room, bay after bay
      this.bays.forEach((bay, i) => {
        const p0 = Math.min(stagger(S.panels, i, 7, 3.4), 1 - stagger(S.strip, i, 7, 3.4))
        for (const p of bay) {
          const n = p.name, late = /Backing|Reveal/.test(n) ? 0 : /Fluted/.test(n) ? .14 : /Plain/.test(n) ? .26 : /Perforated/.test(n) ? .40 : .55, t = clamp((p0 - late) / .45), e = out(t)
          // the story of the wall: one board is cut off above eye level, then the soft core behind it, so all layers can be seen
          if (/Hollow/.test(n)) h.put(p, 0, 0, 0, S.bay > .002 ? 1 : 0)
          else if (/Core/.test(n)) h.put(p, -.47 * smoother(clamp(S.bay * 1.25 - .25)), 0, 0, S.bay > .002 ? lerp(1, .308, smooth((S.bay - .1) / .6)) : 0)
          else if (i === 1 && S.bay > 0 && /Perforated/.test(n)) h.put(p, -.96 * smoother(S.bay), 0, 0, lerp(1, .252, smooth(S.bay * 1.6)))
          else if (/LED|Spot|Backing|Reveal/.test(n)) h.put(p, 0, 0, 0, smooth(clamp((p0 - late) / .4))); else h.put(p, -1.5 * (1 - e), .35 * (1 - e), 0, t > 0 ? clamp(.12 + t * 1.4) : 0)
        }
      })
      this.leftBays.forEach((p) => h.put(p, 0, 0, 0, smooth(S.panels) * keep(p)))
      for (const p of this.wallSpeakers) { const t = clamp((S.panels - .62 - .22 * along(p.center.z)) / .16), side = /Left/.test(p.name) ? .5 : -.5; h.put(p, side * (1 - out(t)), 0, 0, t > .02 && keep(p) > .5 ? 1 : 0) }
      for (const p of this.arrays) { const t = clamp((S.fins - .55) / .45); h.put(p, 0, 1.6 * (1 - out(t)), 0, t > .02 && keep(p) > .5 ? 1 : 0) }
      // on the stage and beside it they belong to the hall itself: they come up with the stage and stay when the finish is taken away (their shadows are part of its light)
      for (const p of this.stageSpeakers) { const t = /Monitor/.test(p.name) ? smoother(S.stage) : clamp((S.tiers - .1) / .5); h.put(p, 0, /Monitor/.test(p.name) ? -.78 * (1 - t) : .5 * (1 - out(t)), 0, t > .002 ? 1 : 0) }
      // tiers and steps rise out of the floor, front row first; a tier is never higher than one step above the tier before it
      this.tiers.forEach((set, i) => { const t = smooth(stagger(S.tiers, i, 13, 5)); for (const p of set) { h.put(p, 0, -(this.level(i) + .25) * (1 - t), 0, t > 0 ? 1 : 0); h.seated(p, smooth(clamp((S.seats * 1.16 - i / 13 * .84) / .22))) } })
      this.steps.forEach(p => { const n = +p.name.slice(-2) - 1, t = smooth(stagger(S.tiers, n / 2, 13, 5)); h.put(p, 0, -(.17 * (n + 1) + .2) * (1 - t), 0, t > 0 ? 1 : 0); h.seated(p, 1) })
      for (const p of this.stairTrim) { const t = clamp((S.tiers - .82) / .18); h.put(p, 0, /Rail|rail/.test(p.name) ? -.9 * (1 - out(t)) : -.02 * (1 - t), 0, t > .02 ? 1 : 0) }
      // ceiling
      for (const p of this.ring) h.put(p, 0, 0, 0, smooth(S.shellCeiling) * keep(p))
      for (const p of this.downlights) { const t = clamp((S.shellCeiling * 1.5 - .3 - along(p.center.z)) / .2); h.put(p, 0, 0, 0, t > .5 && keep(p) > .5 ? 1 : 0) }
      const nf = this.fins.length
      for (const p of this.fins) { const t = Math.min(stagger(S.fins, p.i, nf, 26), 1 - stagger(S.strip, p.i, nf, 40)), e = out(t); this.fin(p, S, (1 - e) * 1.5, clamp(t * 1.25)) }
      for (const p of this.leds) { const t = Math.min(stagger(S.fins, p.i, nf, 26), 1 - stagger(S.strip, p.i, nf, 40)), e = out(t); this.fin(p, S, (1 - e) * 1.5, clamp(t * 1.25)) }
      // the double door to the passage: both leaves slide into the wall, the handles stay in the opening
      const a = smoother(S.doors) * .955; if (S.cutaway > .0005) { for (const p of this.near) h.put(p, 0, 0, 0, 1 - smooth(S.cutaway * 1.02)); h.put(h.part('Wall_Behind_Stage'), 0, 0, 0, Math.min(S.walls, lerp(1, .67, smooth(S.cutaway)))) }
      for (const p of this.doors) h.put(p, 0, 0, /Left/.test(p.name) ? -a : a, smooth(clamp(S.walls / .8)) * keep(p))
      h.leaves(S.peel)
      return true
    }
    fin (p, S, y, reveal) {
      const h = this.h, base = p.name.endsWith('_LED') ? this.fins[p.i] : p, k = this.openIndex.get(base); let dy = 0
      if (k !== undefined && S.open > 0) { const n = this.open.length, t = smoother(clamp((S.open * 1.5 - (k / n) * .5))); dy = -t * (.22 + .62 * (.5 + .5 * Math.sin(k * .62)) ) * (base.wave === 'D' ? .75 : 1) }
      if (S.up0 > 0) y += S.up0 * (.82 + .18 * Math.cos((base.order || 0) * .21))
      h.put(p, 0, y + dy, 0, reveal); const on = k !== undefined ? S.finLight * .55 : 0; h.lift(p, Math.max(on, this.hover === base ? this.hoverAmount : 0))
    }
    level (i) { return .17 + .34 * i }
  }
  const along = (z) => clamp((13.6 + z) / 22.6)
  ECO.Construction = Construction
})()
/* Pointing at the ceiling: the slat under the pointer lights up. */
;(function () {
  'use strict'
  const P = ECO.Construction.prototype
  /** the line of points along a slat, taken from its own geometry */
  P.line = function (p) {
    if (p.line) return p.line
    if (!this.lines) {
      const g = this.h.batches.ceiling.geometry, A = g.attributes.aId.array, X = g.attributes.position.array, by = new Map()
      for (let i = 0; i < A.length / 3; i++) { const k = A[i * 3]; if (!by.has(k)) by.set(k, []); by.get(k).push([X[i * 3], X[i * 3 + 1], X[i * 3 + 2]]) }
      this.lines = by
    }
    const v = this.lines.get(p.index).slice().sort((a, b) => a[2] - b[2]), n = 26, out = []
    for (let i = 0; i < n; i++) { const s = v.slice(Math.floor(i / n * v.length), Math.max(Math.floor((i + 1) / n * v.length), Math.floor(i / n * v.length) + 1)); let y = 9; const m = [0, 0, 0]; for (const q of s) { m[0] += q[0] / s.length; m[2] += q[2] / s.length; y = Math.min(y, q[1]) } m[1] = y; out.push(m) }
    return (p.line = out)
  }
  P.spot = function (p, t) { return this.line(p)[Math.floor(t * 25)].slice() }
  P.point = function (x, y, camera) {
    let best = null, near = .035; const v = this.v || (this.v = new THREE.Vector3()), a = camera.aspect
    if (x < 5) for (const p of this.fins) { const s = this.h.state, k = p.index * 16; for (const q of this.line(p)) { v.set(q[0], q[1] + s[k + 1], q[2]).project(camera); if (v.z > 1) continue; const d = Math.hypot(v.x - x, (v.y - y) / a); if (d < near) { near = d; best = p } } }
    this.want = best
  }
  P.hoverTick = function (dt) {
    if (this.want === undefined) return false
    const to = this.want && this.want === this.hover ? 1 : 0, k = 1 - Math.exp(-dt * 9), was = this.hoverAmount
    this.hoverAmount += (to - this.hoverAmount) * k
    if (this.hoverAmount < .02 && this.want !== this.hover) { this.hover = this.want; this.hoverAmount = .02 }
    if (Math.abs(this.hoverAmount - to) < .004) this.hoverAmount = to
    return this.hoverAmount !== was
  }
})()
