/* VR page, camera mode, part 1: seeing. Works out where the walls, the ceiling and the floor stand around the camera, and how the camera moves.
   It gets a small grey picture for every frame of the camera, the angles of the phone's own sensor where there is one, and a few times a second the answer of the network
   (assets/ar/worker.js): how sure it is, for every point, of wall, ceiling and floor. Nothing here touches the page, so it can be tested by itself (tools/artest-see.mjs).

   The world: y points up, the camera starts at 0 0 0. floor: how far the floor is below that point, top: how far the ceiling is above it. The four walls stand at right
   angles: wall k has the direction turn + k * 90 degrees and stands at the distance walls[k].d. */

const { abs, atan2, cos, exp, floor, hypot, max, min, PI, round, sin, sqrt, tan } = Math,
  H90 = PI / 2,
  clamp = (v, a, b) => (v < a ? a : v > b ? b : v)
const mul = (a, b) => {
  const o = new Array(9)
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++) o[r * 3 + c] = a[r * 3] * b[c] + a[r * 3 + 1] * b[3 + c] + a[r * 3 + 2] * b[6 + c]
  return o
}
const flip = (a) => [a[0], a[3], a[6], a[1], a[4], a[7], a[2], a[5], a[8]],
  turn = (a, v) => [
    a[0] * v[0] + a[1] * v[1] + a[2] * v[2],
    a[3] * v[0] + a[4] * v[1] + a[5] * v[2],
    a[6] * v[0] + a[7] * v[1] + a[8] * v[2],
  ],
  back = (a, v) => [
    a[0] * v[0] + a[3] * v[1] + a[6] * v[2],
    a[1] * v[0] + a[4] * v[1] + a[7] * v[2],
    a[2] * v[0] + a[5] * v[1] + a[8] * v[2],
  ]
const spin = (w) => {
  const a = hypot(...w)
  if (a < 1e-9) return [1, 0, 0, 0, 1, 0, 0, 0, 1]
  const [x, y, z] = w.map((v) => v / a),
    c = cos(a),
    s = sin(a),
    t = 1 - c
  return [
    t * x * x + c,
    t * x * y - s * z,
    t * x * z + s * y,
    t * x * y + s * z,
    t * y * y + c,
    t * y * z - s * x,
    t * x * z - s * y,
    t * y * z + s * x,
    t * z * z + c,
  ]
}
const logs = (m) => {
  const c = clamp((m[0] + m[4] + m[8] - 1) / 2, -1, 1),
    a = Math.acos(c),
    k = a < 1e-6 ? 0.5 : a / (2 * sin(a))
  return [k * (m[7] - m[5]), k * (m[2] - m[6]), k * (m[3] - m[1])]
}
const tidy = (m) => {
  let [a, b, c, d, e, f] = m
  let l = hypot(a, b, c)
  a /= l
  b /= l
  c /= l
  const q = a * d + b * e + c * f
  d -= q * a
  e -= q * b
  f -= q * c
  l = hypot(d, e, f)
  d /= l
  e /= l
  f /= l
  return [a, b, c, d, e, f, b * f - c * e, c * d - a * f, a * e - b * d]
}
const near90 = (a) => a - H90 * round(a / H90)
/** solves A x = b for a small symmetric A */
const solve = (A, b, n) => {
  const M = A.map((r, i) => [...r, b[i]])
  for (let i = 0; i < n; i++) {
    let p = i
    for (let r = i + 1; r < n; r++) if (abs(M[r][i]) > abs(M[p][i])) p = r
    ;[M[i], M[p]] = [M[p], M[i]]
    if (abs(M[i][i]) < 1e-12) return null
    for (let r = 0; r < n; r++)
      if (r !== i) {
        const f = M[r][i] / M[i][i]
        for (let c = i; c <= n; c++) M[r][c] -= f * M[i][c]
      }
  }
  return M.map((r, i) => r[n] / r[i])
}

const PATCH = 4,
  SIDE = 2 * PATCH + 1,
  AREA = SIDE * SIDE,
  LEVELS = 3
class See {
  long: any
  eye: any
  room: any
  R!: any[]
  t: any
  sensor!: any[] | null
  floor: any
  top!: number
  turn!: number
  sure!: { turn: number; top: number }
  walls!: { d: number; sure: number; odd?: number }[]
  marks: any
  count!: number
  prev!: { g: Float32Array<ArrayBufferLike>; w: any; h: any }[] | null
  quality!: number
  answers!: number
  moved!: number
  fresh!: boolean
  odd!: number
  w: any
  h: any
  f!: number
  buf!: Float32Array<ArrayBuffer>
  answer!: { p: any; w: any; h: any; R: any; t: any }
  fits: any

  /** long: the opening angle of the longer side of the picture, in degrees. eye: how high the camera is held, in metres */
  constructor(o: { long?: number; eye?: number; room?: number } = {}) {
    this.long = o.long || 64
    this.eye = o.eye || 1.45
    this.room = o.room || 2.75
    this.reset()
  }
  reset() {
    this.R = [1, 0, 0, 0, 1, 0, 0, 0, 1]
    this.t = [0, 0, 0]
    this.sensor = null
    this.floor = this.eye
    this.top = this.room - this.eye
    this.turn = 0
    this.sure = { turn: 0, top: 0 }
    this.walls = [0, 1, 2, 3].map(() => ({ d: 8, sure: 0 }))
    this.marks = []
    this.count = 0
    this.prev = null
    this.quality = 1
    this.answers = 0
    this.moved = 0
    this.fresh = true
    this.odd = 0
  }
  size(w, h) {
    this.w = w
    this.h = h
    this.f = max(w, h) / 2 / tan((this.long * PI) / 360)
  }
  /** the direction through a point of the picture, 0 to 1 from the top left corner */
  ray(u, v, R = this.R) {
    return turn(R, [((u - 0.5) * this.w) / this.f, ((0.5 - v) * this.h) / this.f, -1])
  }
  normal(k) {
    const a = this.turn + k * H90
    return [cos(a), 0, sin(a)]
  }
  /** what one meets first in a direction: { k: 0 to 3 a wall, 4 the ceiling, 5 the floor, s: how far, in lengths of the direction } */
  hit(d, t = this.t) {
    let k = -1,
      s = 1e9
    for (let i = 0; i < 4; i++) {
      const n = this.normal(i),
        c = n[0] * d[0] + n[2] * d[2]
      if (c > 1e-4) {
        const q = max(0.05, this.walls[i].d - n[0] * t[0] - n[2] * t[2]) / c
        if (q < s) {
          s = q
          k = i
        }
      }
    }
    if (d[1] > 1e-4) {
      const q = max(0.05, this.top - t[1]) / d[1]
      if (q < s) {
        s = q
        k = 4
      }
    } else if (d[1] < -1e-4) {
      const q = max(0.05, this.floor + t[1]) / -d[1]
      if (q < s) {
        s = q
        k = 5
      }
    }
    return { k, s }
  }
  /** a point of the world in the picture, in pixels of the small grey picture, or null when it is behind the camera */
  show(X, R = this.R, t = this.t) {
    const c = back(R, [X[0] - t[0], X[1] - t[1], X[2] - t[2]])
    return c[2] > -0.05 ? null : [this.w / 2 - (c[0] / c[2]) * this.f, this.h / 2 + (c[1] / c[2]) * this.f]
  }

  // ---------------------------------------------------------------- the camera moves
  /** a new frame. grey: brightness 0 to 255, w x h. sensor: the attitude from the phone, camera to world, or null */
  frame(grey, w, h, sensor) {
    if (w !== this.w || h !== this.h) {
      const again = this.w
      this.size(w, h)
      if (again) {
        this.marks = []
        this.prev = null
      }
    }
    const P = this.pyramid(grey, w, h)
    this.count++
    if (this.fresh) {
      this.fresh = false
      if (sensor) this.R = [...sensor]
      const d = this.ray(0.5, 0.5)
      this.turn = atan2(d[2], d[0])
      this.walls[0] = { d: 2.8, sure: 0 }
    } // until edges are found: one wall straight ahead
    else {
      let R = this.R
      if (sensor && this.sensor) R = mul(sensor, mul(flip(this.sensor), this.R))
      this.follow(P, R, sensor)
    }
    this.sensor = sensor ? [...sensor] : null
    this.prev = P
    const n = this.marks.length
    if (n < 26 || (n < 70 && this.count % 4 === 0)) this.find(P)
    return this.quality
  }
  pyramid(g, w, h) {
    const P = [{ g: g instanceof Float32Array ? g : Float32Array.from(g), w, h }]
    for (let l = 1; l < LEVELS; l++) {
      const a = P[l - 1],
        W = a.w >> 1,
        H = a.h >> 1,
        o = new Float32Array(W * H)
      for (let y = 0; y < H; y++)
        for (let x = 0; x < W; x++) {
          const i = 2 * y * a.w + 2 * x
          o[y * W + x] = (a.g[i] + a.g[i + 1] + a.g[i + a.w] + a.g[i + a.w + 1]) / 4
        }
      P.push({ g: o, w: W, h: H })
    }
    return P
  }
  /** cuts a small piece out of one level, with its slopes */
  cut(L, x, y) {
    const T = new Float32Array(AREA * 3),
      { g, w, h } = L
    if (x < PATCH + 2 || y < PATCH + 2 || x > w - PATCH - 3 || y > h - PATCH - 3) return null
    const x0 = floor(x),
      y0 = floor(y),
      a = x - x0,
      b = y - y0,
      at = (i, j) => {
        const q = (y0 + j) * w + x0 + i
        return (g[q] * (1 - a) + g[q + 1] * a) * (1 - b) + (g[q + w] * (1 - a) + g[q + w + 1] * a) * b
      }
    let k = 0,
      m = 0
    for (let j = -PATCH; j <= PATCH; j++)
      for (let i = -PATCH; i <= PATCH; i++, k++) {
        const v = at(i, j)
        T[k] = v
        m += v
        T[AREA + k] = (at(i + 1, j) - at(i - 1, j)) / 2
        T[2 * AREA + k] = (at(i, j + 1) - at(i, j - 1)) / 2
      }
    m /= AREA
    let xx = 0,
      xy = 0,
      yy = 0,
      e = 0
    for (k = 0; k < AREA; k++) {
      T[k] -= m
      e += T[k] * T[k]
      const gx = T[AREA + k],
        gy = T[2 * AREA + k]
      xx += gx * gx
      xy += gx * gy
      yy += gy * gy
    }
    const D = xx * yy - xy * xy
    return { T, xx, xy, yy, D, e: sqrt(e) + 1e-3 }
  }
  /** finds a piece again, starting at x y. Returns [x, y, likeness] */
  seek(P, pieces, x, y) {
    let like = 0
    for (let l = LEVELS - 1; l >= 0; l--) {
      const q = pieces[l],
        { g, w, h } = P[l],
        s = 1 << l
      if (!q || q.D < 1e-3) continue
      let px = (x + 0.5) / s - 0.5,
        py = (y + 0.5) / s - 0.5
      for (let n = 0; n < 7; n++) {
        if (px < PATCH + 1 || py < PATCH + 1 || px > w - PATCH - 2 || py > h - PATCH - 2) return null
        const x0 = floor(px),
          y0 = floor(py),
          a = px - x0,
          b = py - y0
        let k = 0,
          m = 0
        const V = this.buf || (this.buf = new Float32Array(AREA))
        for (let j = -PATCH; j <= PATCH; j++) {
          let i0 = (y0 + j) * w + x0 - PATCH
          for (let i = 0; i < SIDE; i++, i0++, k++) {
            const v = (g[i0] * (1 - a) + g[i0 + 1] * a) * (1 - b) + (g[i0 + w] * (1 - a) + g[i0 + w + 1] * a) * b
            V[k] = v
            m += v
          }
        }
        m /= AREA
        let bx = 0,
          by = 0,
          e = 0,
          c = 0
        for (k = 0; k < AREA; k++) {
          const v = V[k] - m,
            r = v - q.T[k]
          bx += r * q.T[AREA + k]
          by += r * q.T[2 * AREA + k]
          e += v * v
          c += v * q.T[k]
        }
        like = c / (sqrt(e) + 1e-3) / q.e
        const dx = -(q.yy * bx - q.xy * by) / q.D,
          dy = -(q.xx * by - q.xy * bx) / q.D
        px += clamp(dx, -2, 2)
        py += clamp(dy, -2, 2)
        if (abs(dx) + abs(dy) < 0.02) break
      }
      x = (px + 0.5) * s - 0.5
      y = (py + 0.5) * s - 0.5
    }
    return [x, y, like]
  }
  /** finds the marks again and works out the place of the camera from them */
  follow(P, R, sensor) {
    const seen: any[] = []
    let asked = 0
    for (const m of this.marks) {
      const p = m.far ? this.show(m.X, R, [0, 0, 0]) : this.show(m.X, R)
      if (!p || p[0] < 6 || p[1] < 6 || p[0] > this.w - 7 || p[1] > this.h - 7) {
        m.out = (m.out || 0) + 1
        continue
      }
      asked++
      const q = this.seek(P, m.pieces, p[0], p[1])
      if (!q || q[2] < 0.72 || hypot(q[0] - p[0], q[1] - p[1]) > (sensor ? 14 : 26)) {
        m.lost++
        continue
      }
      m.lost = 0
      m.out = 0
      m.at = q
      seen.push(m)
    }
    this.marks = this.marks.filter((m) => m.lost < 4 && (m.out || 0) < 40)
    let t = [...this.t]
    const R0 = R,
      t0 = [...t],
      n = seen.length
    if (n >= 6) {
      const pull = sensor ? 9e3 : 40,
        still = sensor ? 14 : 24 // how strongly the sensor holds the angles, and how strongly the camera is taken to stand still
      for (let round_ = 0; round_ < 8; round_++) {
        const A = Array.from({ length: 6 }, () => [0, 0, 0, 0, 0, 0]),
          b = [0, 0, 0, 0, 0, 0],
          f = this.f,
          hub = round_ < 3 ? 6 : 2.2
        for (const m of seen) {
          const c = m.far ? back(R, m.X) : back(R, [m.X[0] - t[0], m.X[1] - t[1], m.X[2] - t[2]]),
            z = c[2]
          if (z > -0.05) continue
          const u = this.w / 2 - (c[0] / z) * f,
            v = this.h / 2 + (c[1] / z) * f,
            ru = m.at[0] - u,
            rv = m.at[1] - v,
            r = hypot(ru, rv),
            w = m.w * (r < hub ? 1 : hub / r) * (r > hub * 5 ? 0.05 : 1)
          // how the point runs over the picture when the camera turns (about its own axes) and when it moves (in the world)
          const du = [-f / z, 0, (f * c[0]) / (z * z)],
            dv = [0, f / z, (-f * c[1]) / (z * z)],
            ja: any[] = [],
            jb: any[] = []
          // turning by w: c' = c - w x c, moving by m: c' = c - R^T m
          const cr = [
            [0, c[2], -c[1]],
            [-c[2], 0, c[0]],
            [c[1], -c[0], 0],
          ]
          for (let i = 0; i < 3; i++) {
            ja.push(du[0] * cr[i][0] + du[1] * cr[i][1] + du[2] * cr[i][2])
            jb.push(dv[0] * cr[i][0] + dv[1] * cr[i][1] + dv[2] * cr[i][2])
          }
          for (let i = 0; i < 3; i++) {
            const e = m.far ? [0, 0, 0] : [-R[i * 3], -R[i * 3 + 1], -R[i * 3 + 2]]
            ja.push(du[0] * e[0] + du[1] * e[1] + du[2] * e[2])
            jb.push(dv[0] * e[0] + dv[1] * e[1] + dv[2] * e[2])
          }
          for (let i = 0; i < 6; i++) {
            b[i] += w * (ja[i] * ru + jb[i] * rv)
            for (let j = 0; j < 6; j++) A[i][j] += w * (ja[i] * ja[j] + jb[i] * jb[j])
          }
        }
        const e = logs(mul(flip(R), R0))
        for (let i = 0; i < 3; i++) {
          A[i][i] += pull
          b[i] += pull * e[i]
          const k = still * max(n, 24),
            l = (0.5 * k) / still
          A[3 + i][3 + i] += k + l
          b[3 + i] += k * (t0[i] - t[i]) - l * t[i]
        }
        A[4][4] += 9 * n
        b[4] -= 9 * n * t[1] // the camera is held at about the same height
        const x = solve(A, b, 6)
        if (!x) break
        R = tidy(mul(R, spin(x.slice(0, 3))))
        t = t.map((v, i) => v + clamp(x[3 + i], -0.3, 0.3))
        if (hypot(...x) < 1e-4) break
      }
    }
    if (sensor) {
      const e = logs(mul(flip(R), sensor)),
        up = [R[3], R[4], R[5]],
        y = e[0] * up[0] + e[1] * up[1] + e[2] * up[2]
      R = mul(R, spin(e.map((v, i) => 0.12 * (v - y * up[i]) + 0.05 * y * up[i]))) // what is level comes from the sensor, the direction from the picture and, slowly, from the sensor too
    }
    this.quality += ((asked < 5 ? (sensor ? 0.7 : 0.35) : n / asked) - this.quality) * 0.2
    this.R = tidy(R)
    const close = seen.filter((m) => !m.far)
    if (close.length >= 10 && this.spread(close)) this.t = this.inside(t)
    if (n >= 10) {
      for (const m of seen) if (m.at[2] < 0.84 && this.count - m.born > 6) this.renew(P, m)
    }
  }
  /** whether the marks lie far enough apart to tell a step from a turn */
  spread(L) {
    let x = 0,
      y = 0,
      xx = 0,
      yy = 0
    for (const m of L) {
      x += m.at[0]
      y += m.at[1]
      xx += m.at[0] ** 2
      yy += m.at[1] ** 2
    }
    const n = L.length
    return sqrt((xx + yy) / n - (x * x + y * y) / n / n) > 0.16 * max(this.w, this.h)
  }
  /** nobody walks through a wall */
  inside(t) {
    t = [...t]
    for (let k = 0; k < 4; k++)
      if (this.walls[k].sure > 1) {
        const n = this.normal(k),
          o = n[0] * t[0] + n[2] * t[2] - this.walls[k].d + 0.35
        if (o > 0) {
          t[0] -= n[0] * o
          t[2] -= n[2] * o
        }
      }
    t[1] = clamp(t[1], -0.7, 0.5)
    return t
  }
  renew(P, m) {
    const q = this.pieces(P, m.at[0], m.at[1])
    if (q) {
      m.pieces = q
      m.born = this.count
    }
  }
  pieces(P, x, y) {
    const o: any[] = []
    for (let l = 0; l < LEVELS; l++) {
      const s = 1 << l
      o.push(this.cut(P[l], (x + 0.5) / s - 0.5, (y + 0.5) / s - 0.5))
    }
    return o[0] ? o : null
  }
  /** looks for places with structure in two directions, one in every field of a grid that has none yet */
  find(P) {
    const { g, w, h } = P[0],
      S = 20,
      C = floor(w / S),
      Q = floor(h / S),
      taken = new Uint8Array(C * Q)
    for (const m of this.marks) {
      const p = m.at || [0, 0],
        i = floor(p[1] / S) * C + floor(p[0] / S)
      if (i >= 0 && i < taken.length) taken[i] = 1
    }
    for (let j = 0; j < Q; j++)
      for (let i = 0; i < C; i++) {
        if (taken[j * C + i]) continue
        let best = 0,
          bx = 0,
          by = 0
        for (let y = max(8, j * S); y < min(h - 9, (j + 1) * S); y += 2)
          for (let x = max(8, i * S); x < min(w - 9, (i + 1) * S); x += 2) {
            let xx = 0,
              xy = 0,
              yy = 0
            for (let b = -3; b <= 3; b += 2)
              for (let a = -3; a <= 3; a += 2) {
                const k = (y + b) * w + x + a,
                  gx = g[k + 1] - g[k - 1],
                  gy = g[k + w] - g[k - w]
                xx += gx * gx
                xy += gx * gy
                yy += gy * gy
              }
            const e = (xx + yy) / 2 - sqrt(((xx - yy) * (xx - yy)) / 4 + xy * xy)
            if (e > best) {
              best = e
              bx = x
              by = y
            }
          }
        if (best < 220) continue
        const q = this.pieces(P, bx, by)
        if (q) {
          const m = { X: null, pieces: q, lost: 0, born: this.count, at: [bx, by, 1], w: 1 }
          this.stand(m)
          this.marks.push(m)
        }
      }
  }
  /** puts a mark onto the surface it is seen on. What stands in front of the walls counts less */
  stand(m) {
    const u = (m.at[0] + 0.5) / this.w,
      v = (m.at[1] + 0.5) / this.h,
      d = this.ray(u, v),
      { k, s } = this.hit(d),
      p = this.sureAt(d, k)
    m.w = p > 0.55 ? 1 : p < 0 ? 0.5 : 0.12
    m.far = !this.known(k)
    m.X = m.far ? d.map((q) => q * 100) : d.map((q, i) => this.t[i] + q * s * (p > 0.55 || p < 0 ? 1 : 0.7))
  }
  /** whether the place of a surface has been measured */
  known(k) {
    return k === 5 ? this.answers > 0 : k === 4 ? this.sure.top > 1 : k >= 0 && this.walls[k].sure > 1
  }
  /** how sure the last answer of the network was about surface k in this direction. -1: it did not see that place */
  sureAt(d, k) {
    const a = this.answer
    if (!a) return -1
    const c = back(a.R, d)
    if (c[2] > -0.05) return -1
    const u = 0.5 - ((c[0] / c[2]) * this.f) / this.w,
      v = 0.5 + ((c[1] / c[2]) * this.f) / this.h
    if (u < 0 || v < 0 || u >= 1 || v >= 1) return -1
    const i = (floor(v * a.h) * a.w + floor(u * a.w)) * 3
    return k < 0 ? (a.p[i] + a.p[i + 1] + a.p[i + 2]) / 255 : a.p[i + (k < 4 ? 0 : k === 4 ? 1 : 2)] / 255
  }

  // ---------------------------------------------------------------- the surfaces
  /** the answer of the network for the frame that was taken at the attitude R and the place t. p: three bytes for every point: wall, ceiling, floor */
  surfaces(p, w, h, R, t, sensor) {
    this.answers++
    const level = (R_) => {
      for (let y = 0, i = 0; y < h; y++)
        for (let x = 0; x < w; x++, i += 3) {
          const d = this.ray((x + 0.5) / w, (y + 0.5) / h, R_),
            l = d[1] / hypot(...d)
          if (l < -0.02) {
            p[i] = min(255, p[i] + p[i + 1])
            p[i + 1] = 0
          } else if (l > 0.02) {
            p[i] = min(255, p[i] + p[i + 2])
            p[i + 2] = 0
          }
        }
    } // nothing below the eye is a ceiling, nothing above it a floor
    const edges = this.edges(p, w, h)
    if (!sensor && min(edges.filter((e) => e[2] === 1).length, edges.filter((e) => e[2] === 2).length) > 9) {
      // without a sensor nobody knows what is level: the direction in which the edges of the room fit best
      let best: any = null
      const span = this.answers < 4 ? 0.52 : 0.05,
        step = span / 13
      for (let a = -13; a <= 13; a++) {
        const q = a * step,
          X = [R[0], R[1], R[2]],
          C = spin([q, 0, 0]),
          R2 = mul(R, C),
          v = this.fit(edges, R2, t),
          s = v.score - 1.1 * abs(asin(R2)) - (this.answers < 4 ? 0 : 0.5 * abs(q))
        if (!best || s > best.s) best = { s, q, v, X }
      }
      const q = best.q * (this.answers < 4 ? 1 : 0.25)
      if (abs(q) > 0.002) {
        const C = spin([q, 0, 0]),
          W = mul(mul(R, C), flip(R))
        this.R = tidy(mul(W, this.R))
        this.t = turn(W, this.t)
        R = tidy(mul(R, C))
        t = turn(W, t)
        this.again()
      }
    }
    level(R)
    this.answer = { p, w, h, R, t }
    const v = this.fit(edges, R, t)
    this.take(v, t)
    this.settle(p, w, h, R, t, sensor)
    return v
  }
  /** the places where a wall meets the ceiling or the floor, as points of the picture: [u, v, 1 floor or 2 ceiling, how clear] */
  edges(p, w, h) {
    const E: any[] = [],
      look = (i, j, x, y, dx, dy) => {
        for (const c of [2, 1]) {
          const a = p[i] - p[i + c],
            b = p[j] - p[j + c]
          if (a * b >= 0) continue
          const s = min(max(p[i], p[i + c]), max(p[j], p[j + c])) / 255
          if (s < 0.5) continue
          const f = a / (a - b)
          E.push([(x + 0.5 + dx * f) / w, (y + 0.5 + dy * f) / h, c === 2 ? 1 : 2, s, x + dx * f, y + dy * f])
        }
      }
    for (let y = 1; y < h - 2; y++)
      for (let x = 1; x < w - 2; x++) {
        const i = (y * w + x) * 3
        look(i, i + 3 * w, x, y, 0, 1)
        look(i, i + 3, x, y, 1, 0)
      }
    return E
  }
  /** lays walls through these places */
  fit(E, R, t) {
    const Q: any[][] = [[], [], []]
    for (const e of E) {
      const d = this.ray(e[0], e[1], R),
        l = hypot(...d),
        y = d[1] / l
      if (e[2] === 1 ? y > -0.035 : y < 0.035) continue
      const k = (e[2] === 1 ? this.floor + t[1] : this.top - t[1]) / abs(d[1])
      Q[e[2]].push({ x: d[0] * k, z: d[2] * k, w: e[3] * min(1, y * y * 9), px: e[4], py: e[5] })
    }
    const bins = new Float32Array(90),
      D: any[] = []
    for (const c of [1, 2]) {
      const q = Q[c]
      for (let i = 0; i < q.length; i++) {
        const a = q[i]
        let sx = 0,
          sz = 0,
          xx = 0,
          xz = 0,
          zz = 0,
          n = 0
        for (let j = 0; j < q.length; j++) {
          const b = q[j],
            r = abs(a.px - b.px) + abs(a.py - b.py)
          if (r > 9) continue
          n++
          sx += b.x
          sz += b.z
        }
        if (n < 5) continue
        sx /= n
        sz /= n
        for (let j = 0; j < q.length; j++) {
          const b = q[j]
          if (abs(a.px - b.px) + abs(a.py - b.py) > 9) continue
          xx += (b.x - sx) ** 2
          xz += (b.x - sx) * (b.z - sz)
          zz += (b.z - sz) ** 2
        }
        const an = atan2(2 * xz, xx - zz) / 2,
          m = (xx + zz) / 2,
          s = sqrt((xx - zz) ** 2 / 4 + xz * xz),
          line = m > 1e-9 ? s / m : 0
        if (line < 0.8) continue
        a.an = an
        const v = a.w * (line - 0.75) * 4,
          f = ((((an / H90) % 1) + 1) % 1) * 90
        D.push([a, c, v])
        for (let o = -4; o <= 4; o++) bins[(((floor(f) + o) % 90) + 90) % 90] += v * exp((-o * o) / 5)
      }
    }
    let top = 0,
      sum = 0
    for (let i = 0; i < 90; i++) {
      sum += bins[i]
      if (bins[i] > bins[top]) top = i
    }
    if (D.length < 6) return { score: 0, n: D.length }
    const about = ((top + 0.5) / 90) * H90
    let sc = 0,
      ss = 0,
      sv = 0
    for (const [a, , v] of D) {
      const e = near90(a.an - about)
      if (abs(e) < 0.12) {
        ss += e * v
        sv += v
      }
    }
    sc = about + (sv ? ss / sv : 0)
    // the walls themselves: for each of the four directions the distance most places agree on, from the floor and from the ceiling
    const walls: any[] = []
    for (let k = 0; k < 4; k++) {
      const an = sc + k * H90,
        nx = cos(an),
        nz = sin(an),
        side: any[] = [null, [], []]
      for (const [a, c, v] of D) {
        let e = a.an - (an + H90)
        e -= PI * round(e / PI)
        if (abs(e) > 0.2) continue
        const d = nx * a.x + nz * a.z
        if (d > 0.7) side[c].push([d, v])
      }
      const mid = (L) => {
        if (!L.length) return null
        L.sort((a, b) => a[0] - b[0])
        const all = L.reduce((s, q) => s + q[1], 0)
        let best: { s: number; d: number } | null = null
        for (let i = 0; i < L.length; i++) {
          const lo = L[i][0],
            hi = lo * 1.14
          let s = 0,
            m = 0
          for (let j = i; j < L.length && L[j][0] < hi; j++) {
            s += L[j][1]
            m += L[j][0] * L[j][1]
          }
          if (!best || s > best.s) best = { s, d: m / s }
        }
        return { ...best, all }
      }
      walls.push({ floor: mid(side[1]), top: mid(side[2]) })
    }
    return { score: min(1, (4 * bins[top]) / (sum + 1e-6)), turn: sc, walls, n: D.length }
  }
  /** keeps what was found: quickly at first, then more and more slowly, so that nothing wobbles */
  take(v, t) {
    if (!v.walls) return
    let changed = false
    const e0 = near90(v.turn - this.turn)
    if (this.sure.turn > 3 && abs(e0) > 0.16) {
      if (++this.odd < 5) return
      this.sure.turn = 0
      for (const q of this.walls) q.sure = 0
    }
    this.odd = 0 // one strange answer is not believed
    const k0 = round((v.turn - this.turn) / H90),
      g = max(0.06, 1 / (1 + this.sure.turn))
    if (abs(e0) > 0.004 || !this.sure.turn) {
      this.turn += e0 * g
      changed = true
    }
    this.sure.turn = min(20, this.sure.turn + 1)
    const W = [0, 1, 2, 3].map((k) => v.walls[(((k - k0) % 4) + 4) % 4])
    let rs = 0,
      rw = 0
    W.forEach((q) => {
      if (q.floor && q.top && q.floor.s > 0.8 && q.top.s > 0.8) {
        const s = min(q.floor.s, q.top.s)
        rs += Math.log(q.floor.d / q.top.d) * s
        rw += s
      }
    })
    if (rw > 0.8) {
      const f = exp(clamp(rs / rw, -0.9, 1.2)),
        want = clamp((this.top - t[1]) * f + t[1], 0.55, 14),
        a = max(0.08, 1 / (1 + this.sure.top))
      if (abs(want / this.top - 1) > 0.015) {
        const was = this.top
        this.top += (want - this.top) * a
        changed = true
        const q = (this.top - t[1]) / (was - t[1])
        for (const x of W) if (x.top) x.top.d *= q
      }
      this.sure.top = min(16, this.sure.top + 1)
    }
    W.forEach((q, k) => {
      const a = q.floor && q.floor.s > 0.8 ? q.floor : null,
        b = q.top && q.top.s > 0.8 ? q.top : null
      if (!a && !b) return
      const s = (a ? a.s : 0) + (b ? b.s : 0),
        d = ((a ? a.d * a.s : 0) + (b ? b.d * b.s : 0)) / s,
        n = this.normal(k),
        want = clamp(d + n[0] * t[0] + n[2] * t[2], -40, 40),
        o = this.walls[k]
      if (o.sure > 3 && abs(want - o.d) > 0.3 * max(1, d)) {
        o.odd = (o.odd || 0) + 1
        if (o.odd < 4) return
        o.sure = 0
      }
      o.odd = 0
      const gain = max(0.07, 1 / (1 + o.sure))
      if (!o.sure || abs(want - o.d) > 0.012 * d) {
        o.d += (want - o.d) * gain
        changed = true
      }
      o.sure = min(14, o.sure + min(1.5, s / 6))
    })
    if (changed) {
      for (const q of this.walls) if (!q.sure) q.d = max(q.d, 8)
      this.again()
    }
  }
  /** moves the walls and the ceiling (and, without a sensor, the horizon) until the room, seen from the camera, covers what the network called wall, ceiling and floor */
  settle(p, w, h, R, t, sensor) {
    const step = w * h > 5200 ? 3 : 2,
      C: any[] = []
    let most = 0
    for (let y = step >> 1; y < h; y += step)
      for (let x = step >> 1; x < w; x += step) {
        const i = (y * w + x) * 3,
          a = p[i],
          b = p[i + 1],
          c = p[i + 2],
          m = max(a, b, c)
        if (m < 110) continue
        const d = [(x + 0.5) / w, (y + 0.5) / h]
        C.push([
          ((d[0] - 0.5) * this.w) / this.f,
          ((0.5 - d[1]) * this.h) / this.f,
          (m - a) / 255,
          (m - b) / 255,
          (m - c) / 255,
          m / 255,
        ])
        most += m / 255
      }
    if (C.length < 60) return
    const first = !sensor && this.answers < 4,
      seen = [0, 0, 0, 0],
      start = [this.top, this.turn, 0, ...this.walls.map((q) => q.d)],
      own = start.map((v) => v),
      t1 = t[1],
      fl = this.floor + t1
    const cost = (q, count?) => {
      const [top, tn, up] = q,
        cu = cos(up),
        su = sin(up),
        ca = cos(tn),
        sa = sin(tn),
        N = [
          [ca, sa],
          [-sa, ca],
          [-ca, -sa],
          [sa, -ca],
        ],
        D = N.map((n, k) => max(0.3, q[3 + k] - n[0] * t[0] - n[1] * t[2])),
        H = max(0.3, top - t1)
      let e = 0
      for (const c of C) {
        const y0 = c[1] * cu + su,
          z0 = c[1] * su - cu,
          x = R[0] * c[0] + R[1] * y0 + R[2] * z0,
          y = R[3] * c[0] + R[4] * y0 + R[5] * z0,
          z = R[6] * c[0] + R[7] * y0 + R[8] * z0
        let f = 0,
          at = 0
        for (let k = 0; k < 4; k++) {
          const v = (N[k][0] * x + N[k][1] * z) / D[k]
          if (v > f) {
            f = v
            at = k
          }
        }
        const g = y > 0 ? (y / H > f ? 3 : 2) : -y / fl > f ? 4 : 2
        e += c[g]
        if (count && g === 2) seen[at]++
      }
      e /= most
      const room = top + this.floor
      e += 0.004 * max(0, abs(Math.log(room / 2.75)) - 0.12) + (sensor ? 0 : 0.05 * abs(asin(R) + up))
      for (let k = 0; k < 4; k++) e += 0.0016 * abs(Math.log(q[3 + k] / own[3 + k])) * min(3, this.walls[k].sure)
      if (!first)
        e +=
          0.01 * abs(Math.log(top / own[0])) * min(4, this.sure.top) +
          0.03 * abs(q[1] - own[1]) * min(4, this.sure.turn) +
          0.3 * abs(up)
      return e
    }
    const run = (q, S, rounds) => {
      let e = cost(q)
      for (let n = 0; n < rounds; n++) {
        let better = false
        for (let i = 0; i < 7; i++) {
          if (i === 2 && sensor) continue
          for (const s of [1, -1]) {
            const v = [...q]
            if (i === 0 || i > 2) v[i] = clamp(v[i] * exp(s * S[i]), i ? 0.6 : 0.5, i ? 40 : 9)
            else v[i] += s * S[i]
            const x = cost(v)
            if (x < e - 1e-5) {
              q = v
              e = x
              better = true
              break
            }
          }
          // nearer walls with a lower ceiling look almost the same: both together
          if (i === 0)
            for (const s of [1, -1]) {
              const v = [...q]
              v[0] *= exp(s * S[0])
              for (let k = 3; k < 7; k++) v[k] *= exp(s * S[0])
              const x = cost(v)
              if (x < e - 1e-5) {
                q = v
                e = x
                better = true
                break
              }
            }
        }
        if (!better) {
          S = S.map((v) => v / 2)
          if (S[0] < 0.006) break
        }
      }
      return [e, q]
    }
    let best
    if (first) {
      best = [9]
      for (const up of [0, -0.18, 0.18])
        for (const tn of [0, 0.5, 1.05]) {
          const r = run([start[0], start[1] + tn, up, ...start.slice(3)], [0.16, 0.14, 0.05, 0.3, 0.3, 0.3, 0.3], 9)
          if (r[0] < best[0]) best = r
        }
      best = run(best[1], [0.05, 0.04, 0.02, 0.1, 0.1, 0.1, 0.1], 14)
    } else best = run(start, [0.04, 0.02, 0.01, 0.06, 0.06, 0.06, 0.06], 7)
    const was = cost(start),
      [e, q] = best
    this.fits = e
    if (e > was - 0.0025) {
      cost(start, true)
    } else {
      cost(q, true)
      const g = first ? 1 : max(0.3, 1 / (1 + this.answers * 0.3))
      this.top += (q[0] - this.top) * g
      const dt = q[1] - this.turn
      this.turn += dt * g
      for (let k = 0; k < 4; k++) this.walls[k].d += (q[3 + k] - this.walls[k].d) * g
      if (!sensor && abs(q[2]) > 0.001) {
        const up = q[2] * g,
          A = spin([up, 0, 0]),
          W = mul(mul(R, A), flip(R))
        this.R = tidy(mul(W, this.R))
        this.t = turn(W, this.t)
        this.answer.R = tidy(mul(R, A))
        this.answer.t = turn(W, t)
      }
      this.again()
    }
    if (e < 0.12)
      for (let k = 0; k < 4; k++)
        if (seen[k] > C.length * 0.06 && this.walls[k].sure < 2 && this.touches(k)) this.walls[k].sure = 2
    if (e < 0.1 && this.sure.top < 2 && [0, 1, 2, 3].some((k) => this.walls[k].sure >= 2)) this.sure.top = 2
  }
  /** whether an edge of this wall with the floor or the ceiling is in the picture */
  touches(k) {
    const a = this.answer
    let n = 0
    for (let y = 2; y < a.h - 3; y += 2)
      for (let x = 2; x < a.w - 3; x += 2) {
        const i = (y * a.w + x) * 3
        if (a.p[i] < 140) continue
        for (const [j, c] of [
          [i - 6 * a.w, 1],
          [i + 6 * a.w, 2],
        ])
          if (a.p[j + c] > 140 && this.hit(this.ray((x + 0.5) / a.w, (y + 0.5) / a.h, a.R), a.t).k === k) n++
      }
    return n > 5
  }
  /** the surfaces have moved: every mark is put onto them again, where it is seen now */
  again() {
    for (const m of this.marks) if (m.at && !m.lost) this.stand(m)
  }
  /** everything the drawing needs: six planes, each as a direction, a distance from the camera and how sure it is */
  planes() {
    const t = this.t,
      o: any[] = []
    for (let k = 0; k < 4; k++) {
      const n = this.normal(k)
      o.push([n[0], 0, n[2], max(0.05, this.walls[k].d - n[0] * t[0] - n[2] * t[2])])
    }
    o.push([0, 1, 0, max(0.05, this.top - t[1])], [0, -1, 0, max(0.05, this.floor + t[1])])
    return o
  }
}
function asin(R) {
  return Math.asin(clamp(-R[5], -1, 1))
} // how far the camera looks up or down
/** the attitude from the angles of the phone (deviceorientation) and of its screen: camera to world, y up */
function attitude(alpha, beta, gamma, screen) {
  const d = PI / 180,
    a = alpha * d,
    b = beta * d,
    c = gamma * d,
    ca = cos(a),
    sa = sin(a),
    cb = cos(b),
    sb = sin(b),
    cc = cos(c),
    sc = sin(c)
  const M = [
    ca * cc - sa * sb * sc,
    -cb * sa,
    cc * sa * sb + ca * sc,
    cc * sa + ca * sb * sc,
    ca * cb,
    sa * sc - ca * cc * sb,
    -cb * sc,
    sb,
    cb * cc,
  ] // device to earth: x east, y north, z up
  const o = -screen * d,
    S = [cos(o), -sin(o), 0, sin(o), cos(o), 0, 0, 0, 1],
    E = mul(M, S)
  return [E[0], E[1], E[2], E[6], E[7], E[8], -E[3], -E[4], -E[5]] // the screen turns with the phone; then y up instead of z
}

export { See, attitude, mul, flip, turn, back, spin, logs }
