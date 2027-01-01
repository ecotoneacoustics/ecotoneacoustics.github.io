/* Draws the material models of the inner pages: wall panel, ceiling, partition, door and so on.
   A model is one mesh. Its light was baked in Blender twice, put together and taken apart, and is mixed here while the parts move.
   No library, one WebGL context for all models of a page, and nothing is drawn while nothing moves (features/bench/bench.ts asks for every picture).
   Files: assets/models/bench/NAME.bin.gz (mesh), NAME-light.webp, NAME-floor.webp, and one picture for each material. */

import type { Dict } from '@/engine/types'

const TILE = 512,
  SLOTS = 18,
  PARTS = 128
const VERT = /* glsl */ `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
layout(location=0) in vec3 aPos; layout(location=1) in uvec2 aId; layout(location=2) in vec4 aNor; layout(location=3) in vec2 aUv; layout(location=4) in vec2 aLm;
uniform vec3 uLo, uHi; uniform vec4 uUv; uniform mat4 uView; uniform sampler2D uParts, uSurf;
out vec3 vP, vN; out vec2 vUv, vLm; flat out vec4 vTint, vLook, vHole, vMore; out float vMix; flat out float vDim, vSeen;
void main() {
  int p = int(aId.x), s = int(aId.y); vec4 m = texelFetch(uParts, ivec2(0, p), 0), t = texelFetch(uParts, ivec2(1, p), 0), d = texelFetch(uParts, ivec2(2, p), 0);
  vec3 q = mix(uLo, uHi, aPos), n = normalize(aNor.xyz); float c = cos(t.z), k = sin(t.z);
  q.xz -= t.xy; q.xz = vec2(c * q.x + k * q.z, -k * q.x + c * q.z) + t.xy; n.xz = vec2(c * n.x + k * n.z, -k * n.x + c * n.z); q += m.xyz;
  vP = q; vN = n; vUv = mix(uUv.xy, uUv.zw, aUv); vLm = aLm; vMix = m.w; vDim = d.x; vSeen = d.y;
  vTint = texelFetch(uSurf, ivec2(0, s), 0); vLook = texelFetch(uSurf, ivec2(1, s), 0); vHole = texelFetch(uSurf, ivec2(2, s), 0); vMore = texelFetch(uSurf, ivec2(3, s), 0);
  gl_Position = d.y > .001 ? uView * vec4(q, 1.) : vec4(0., 0., 2., 1.);
}`
const FRAG = /* glsl */ `#version 300 es
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DArray;
in vec3 vP, vN; in vec2 vUv, vLm; flat in vec4 vTint, vLook, vHole, vMore; in float vMix; flat in float vDim, vSeen;
uniform sampler2DArray uTiles; uniform sampler2D uLight; uniform vec3 uEye, uPage; uniform float uRange, uExposure, uPass; out vec4 color;
float box(vec3 r, vec3 d, float size, float soft) { return smoothstep(cos(min(size + soft, 3.1)), cos(max(size - soft, 0.)), dot(r, d)); }
vec3 studio(vec3 r, float rough) {                                                      // what a shiny surface sees: three soft lamps in a pale room
  float s = .06 + rough * 1.1; vec3 c = mix(vec3(.16, .155, .15), vec3(.42, .43, .45), smoothstep(-.7, .9, r.y));
  c += vec3(1., .965, .92) * 2.6 * box(r, normalize(vec3(-1., 1.25, 1.35)), .42, s) / (1. + rough * 1.6); c += vec3(.92, .96, 1.) * .8 * box(r, normalize(vec3(1.6, .5, .9)), .5, s); return c + vec3(1.) * .9 * box(r, normalize(vec3(.35, 1.7, -.9)), .4, s);
}
vec3 film(vec3 c) { c *= uExposure; float p = max(c.r, max(c.g, c.b)); if (p > .72) { float d = 1. - .72, q = 1. - d * d / (p + d - .72); c = mix(c * q / p, vec3(q), 1. - 1. / (.18 * (p - q) + 1.)); } return c; }
vec3 screen(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
float noise(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
void main() {
  if (uPass < .5 && vSeen < .999) discard; float layer = vLook.x, kind = vMore.x; vec2 uv = vUv / vLook.y, dx = dFdx(uv), dy = dFdy(uv); vec4 a = texture(uTiles, vec3(uv, layer)); vec3 base = pow(a.rgb, vec3(2.2)) * vTint.rgb, n = normalize(vN), v = normalize(uEye - vP), K = normalize(vec3(-1., 1.25, 1.35));
  if (!gl_FrontFacing) n = -n; vec3 flatN = n; float rough = vLook.z, spec = vLook.w, relief = vTint.w; vec3 px = dFdx(vP), py = dFdy(vP);
  if (relief > 0.) {                                                                    // relief of the material, from the height in its picture
    float w = max(length(dx), length(dy)) * ${TILE}., see = 1. - smoothstep(1.2, 5., w); if (see > 0.) { float hx = texture(uTiles, vec3(uv + dx, layer)).a - a.a, hy = texture(uTiles, vec3(uv + dy, layer)).a - a.a, det; vec3 rx = cross(py, n), ry = cross(n, px); det = dot(px, rx); n = normalize((abs(det) + 1e-14) * n - sign(det) * (hx * rx + hy * ry) * relief * see * vLook.y * .010); }
  }
  vec3 A = texture(uLight, vec2(vLm.x, vLm.y * .5)).rgb, B = texture(uLight, vec2(vLm.x, vLm.y * .5 + .5)).rgb, L = mix(A * A, B * B, vMix) * uRange;
  L *= (.55 + .45 * max(dot(n, K), 0.)) / (.55 + .45 * max(dot(flatN, K), 0.)); float open = 1.;
  if (kind == 1.) {                                                                     // round holes: looked into, so the near edge hides the ground
    vec2 q = vUv / vHole.x, f = (fract(q) - .5) * vHole.x; float e = max(fwidth(vUv.x), fwidth(vUv.y)), R = vHole.y, hole = 1. - smoothstep(R - e * .7, R + e * .7, length(f)); vec3 T = px * dFdy(vUv).y - py * dFdx(vUv).y, Bi; T /= max(length(T), 1e-12); Bi = cross(flatN, T); Bi /= max(length(Bi), 1e-6); vec2 slip = vec2(dot(v, T), dot(v, Bi)) / max(dot(v, flatN), .2) * vHole.z;
    float seen = 1. - smoothstep(R - e, R + e, length(f - clamp(slip, -R * 1.6, R * 1.6))), far = smoothstep(.10, .5, e / vHole.x); vec3 inside = mix(base * .30, vec3(.012), seen); base = mix(mix(base, inside, hole), base * (1. - 2.6 * R * R / (vHole.x * vHole.x)), far); open = 1. - hole * (1. - far);
  }
  float nv = clamp(dot(n, v), 0., 1.), metal = smoothstep(2., 2.8, spec); vec3 r = reflect(-v, n), c = base * L * mix(1., .34, metal); float shade = clamp(dot(L, vec3(.333)) * 1.5, 0., 1.);
  vec3 F = mix(vec3(.032 * spec + .30 * min(spec, 1.) * pow(1. - nv, 5.) * (1. - rough)), base * .82, metal); c += F * studio(r, rough) * shade * open; c += base * L * vMore.y * pow(1. - nv, 3.);
  if (kind == 3.) c = vHole.rgb;
  c = screen(film(c)); c = mix(c, uPage, vDim); color = vec4(c + (noise(gl_FragCoord.xy) - .5) / 255., 1.) * (uPass < .5 ? 1. : vSeen);
}`
const FLOOR_V = `#version 300 es
precision highp float; uniform vec4 uBox; uniform mat4 uView; out vec2 vQ; void main() { vQ = vec2(gl_VertexID & 1, gl_VertexID >> 1); gl_Position = uView * vec4(mix(uBox.x, uBox.z, vQ.x), 0., mix(uBox.y, uBox.w, vQ.y), 1.); }`
const FLOOR_F = `#version 300 es
precision highp float; in vec2 vQ; uniform sampler2D uShade; uniform float uMix, uDark; out vec4 color;
void main() { float x = clamp(vQ.x, .003, .997), k = clamp(uMix, 0., 1.) * 4., i = min(floor(k), 3.); vec2 s = vec2(texture(uShade, vec2((x + i) * .2, vQ.y)).r, texture(uShade, vec2((x + i + 1.) * .2, vQ.y)).r);      // the shadow was taken at five moments
  vec2 e = smoothstep(vec2(0.), vec2(.16), min(vQ, 1. - vQ)); float a = max(mix(s.x, s.y, k - i) - .015, 0.) * uDark * e.x * e.y; color = vec4(vec3(.055, .065, .075) * a, a); }`
const smooth = (a: number, b: number, t: number): number => {
  const k = Math.min(1, Math.max(0, (t - a) / Math.max(b - a, 1e-6)))
  return k * k * (3 - 2 * k)
}

/** the same between two moments given as a pair */
const between = (pair: [number, number], t: number): number => smooth(pair[0], pair[1], t)

const clamp01 = (v) => Math.min(1, Math.max(0, v))

export class Bench {
  canvas: any
  files: any
  models!: Record<string, any>
  tiles!: Record<string, any>
  used!: number
  gl: any
  solid!: { p: any }
  floor!: { p: any }
  aniso: any
  array: any
  moves!: Float32Array<ArrayBuffer>
  table: any
  stale!: boolean

  /** canvas: where to draw. files: (path) => bytes */
  constructor(canvas, files) {
    this.canvas = canvas
    this.files = files
    this.models = {}
    this.tiles = {}
    this.used = 0
    const gl = (this.gl = canvas.getContext('webgl2', {
      antialias: true,
      alpha: true,
      premultipliedAlpha: true,
      powerPreference: 'high-performance',
    }))
    if (!gl) throw new Error('no WebGL2')
    const make = (v, f) => {
      const p = gl.createProgram()
      for (const [t, s] of [
        [gl.VERTEX_SHADER, v],
        [gl.FRAGMENT_SHADER, f],
      ]) {
        const o = gl.createShader(t)
        gl.shaderSource(o, s)
        gl.compileShader(o)
        gl.attachShader(p, o)
      }
      gl.linkProgram(p)
      return p
    }
    this.solid = { p: make(VERT, FRAG) }
    this.floor = { p: make(FLOOR_V, FLOOR_F) }
    this.aniso = gl.getExtension('EXT_texture_filter_anisotropic')
    this.array = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.array)
    gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 10, gl.RGBA8, TILE, TILE, SLOTS)
    for (const [k, v] of [
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
      [gl.TEXTURE_WRAP_S, gl.REPEAT],
      [gl.TEXTURE_WRAP_T, gl.REPEAT],
    ])
      gl.texParameteri(gl.TEXTURE_2D_ARRAY, k, v)
    if (this.aniso) gl.texParameterf(gl.TEXTURE_2D_ARRAY, this.aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8)
    this.moves = new Float32Array(PARTS * 12)
    this.table = this.data(3, PARTS, this.moves)
  }
  names(o) {
    // asked for late, so that the browser can prepare the program in the background
    const gl = this.gl
    if (o.u) return o.u
    if (!gl.getProgramParameter(o.p, gl.LINK_STATUS))
      throw new Error(
        gl.getProgramInfoLog(o.p) ||
          gl
            .getAttachedShaders(o.p)
            .map((s) => gl.getShaderInfoLog(s))
            .join('\n'),
      )
    o.u = {}
    for (let i = 0; i < gl.getProgramParameter(o.p, gl.ACTIVE_UNIFORMS); i++) {
      const n = gl.getActiveUniform(o.p, i).name
      o.u[n] = gl.getUniformLocation(o.p, n)
    }
    return o.u
  }
  data(w, h, a) {
    const gl = this.gl,
      t = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, t)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, w, h, 0, gl.RGBA, gl.FLOAT, a)
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST)
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE)
    return t
  }
  async picture(path) {
    return createImageBitmap(new Blob([await this.files(path)], { type: 'image/webp' }), {
      colorSpaceConversion: 'none',
      premultiplyAlpha: 'none',
    })
  }
  tile(name) {
    return (this.tiles[name] ||= (async () => {
      const slot = this.used++,
        im = await this.picture(name + '.webp'),
        gl = this.gl
      if (slot >= SLOTS) throw new Error('too many materials on one page')
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false)
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.array)
      gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, slot, TILE, TILE, 1, gl.RGBA, gl.UNSIGNED_BYTE, im)
      im.close()
      this.stale = true
      return slot
    })())
  }
  load(name) {
    return (this.models[name] ||= (async () => {
      const gl = this.gl,
        raw = await this.files(name + '.bin.gz'),
        n = new DataView(raw).getUint32(0, true),
        head = JSON.parse(new TextDecoder().decode(new Uint8Array(raw, 4, n))),
        M: Dict = { head }
      const [light, shade, ...slots] = await Promise.all([
        this.picture(name + '-light.webp'),
        head.ground ? this.picture(name + '-floor.webp') : null,
        ...head.surfaces.map((s) => this.tile(s.tile)),
      ])
      const put = (im) => {
        const t = gl.createTexture()
        gl.bindTexture(gl.TEXTURE_2D, t)
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im)
        im.close()
        for (const [k, v] of [
          [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
          [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
          [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
          [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
        ])
          gl.texParameteri(gl.TEXTURE_2D, k, v)
        return t
      }
      M.light = put(light)
      M.shade = shade && put(shade)
      const at = 4 + n,
        size = head.vertices * 20
      M.vao = gl.createVertexArray()
      gl.bindVertexArray(M.vao)
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
      gl.bufferData(gl.ARRAY_BUFFER, new Uint8Array(raw, at, size), gl.STATIC_DRAW)
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer())
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint8Array(raw, at + size), gl.STATIC_DRAW)
      for (const [i, k, t, norm, off] of [
        [0, 3, gl.UNSIGNED_SHORT, true, 0],
        [2, 4, gl.BYTE, true, 8],
        [3, 2, gl.UNSIGNED_SHORT, true, 12],
        [4, 2, gl.UNSIGNED_SHORT, true, 16],
      ]) {
        gl.enableVertexAttribArray(i)
        gl.vertexAttribPointer(i, k, t, norm, 20, off)
      }
      gl.enableVertexAttribArray(1)
      gl.vertexAttribIPointer(1, 2, gl.UNSIGNED_BYTE, 20, 6)
      gl.bindVertexArray(null)
      const d = new Float32Array(head.surfaces.length * 16)
      head.surfaces.forEach((s, i) =>
        d.set(
          [
            ...s.tint,
            s.bump || 0,
            slots[i],
            s.size,
            s.rough ?? 0.8,
            s.spec || 0,
            ...(s.kind === 3 ? s.glow : s.hole || [1, 0, 0]),
            0,
            s.kind || 0,
            s.cloth || 0,
            0,
            0,
          ],
          i * 16,
        ),
      )
      M.surf = this.data(4, head.surfaces.length, d)
      M.type = head.wide === 4 ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT
      return M
    })())
  }
  /** where every part is at a moment p (0 put together, 1 taken apart) */
  pose(head, o) {
    const out: any[] = []
    for (const q of head.parts) {
      const k = smooth(q.at[0], q.at[1], o.p),
        m = (q.move || [0, 0, 0]).map((v) => v * k)
      let mix = k,
        turn = 0
      if (!q.move) mix = smooth(0, 1, o.p)
      if (q.more) {
        const j = between(q.more[1], o.p)
        q.more[0].forEach((v, i) => {
          m[i] += v * j
        })
        mix = Math.max(mix, j)
      }
      if (q.slide) {
        const j = 1 - between(q.slide[1], o.p)
        q.slide[0].forEach((v, i) => {
          m[i] += v * j
        })
        mix = Math.max(mix, 1 - j)
      }
      if (q.hinge) {
        turn = ((q.hinge[2] * Math.PI) / 180) * between(q.hinge[3], o.p)
        mix = between(q.hinge[3], o.p)
      }
      if (q.lit) mix = between(q.lit, o.p)
      let show = q.start === undefined ? 1 : clamp01((o.p - q.start) / 0.04)
      if (q.group) {
        const c = o.change ?? 1
        if (q.group === o.group) {
          show = o.last ? clamp01(c * 2 - 1) : 1
          m[2] += (1 - c) * (1 - c) * 0.5
        } else if (q.group === o.last && c < 1) {
          show = clamp01(1 - c * 2)
          m[2] += c * c * 0.5
        } else show = 0
      }
      out.push({ m, mix, turn, show, q })
    }
    return out
  }
  /** one picture. o: { model, w, h (points of the picture), p, yaw, pitch (degrees), zoom, shift [x, y], focus (numbers of parts, or null), page [r, g, b], dark, group, exposure }. Returns where the numbered parts are on the picture */
  draw(o) {
    const M = o.model,
      H = M.head,
      gl = this.gl,
      C = this.canvas,
      pose = this.pose(H, o)
    const cw = o.fit ? o.w : Math.max(C.width, o.w),
      ch = o.fit ? o.h : Math.max(C.height, o.h)
    if (C.width !== cw || C.height !== ch) {
      C.width = cw
      C.height = ch
    }
    if (this.stale) {
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.array)
      gl.generateMipmap(gl.TEXTURE_2D_ARRAY)
      this.stale = false
    }
    const yaw = (o.yaw * Math.PI) / 180,
      pitch = (o.pitch * Math.PI) / 180,
      back = [Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)],
      right = [Math.cos(yaw), 0, -Math.sin(yaw)],
      up = [-Math.sin(yaw) * Math.sin(pitch), Math.cos(pitch), -Math.cos(yaw) * Math.sin(pitch)],
      dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
    // the camera stands as far away as the model needs: every corner of every part has to fit
    const f = 1 / Math.tan(((H.fov || 24) * Math.PI) / 360),
      aspect = o.w / o.h,
      still = H.hold ? this.pose(H, { ...o, p: H.hold }) : pose,
      pts: any[] = []
    if (H.frame)
      for (let i = 0; i < 8; i++) {
        const a = [0, 1, 2].map((k) => H.frame[(i >> k) & 1][k])
        pts.push([dot(a, right), dot(a, up), dot(a, back)])
      }
    else
      still.forEach(({ m, show, q }) => {
        if ((!show && !H.hold) || !q.box || (q.group && q.group !== o.group)) return
        for (let i = 0; i < 8; i++) {
          const a = [0, 1, 2].map((k) => q.box[(i >> k) & 1][k] + m[k])
          pts.push([dot(a, right), dot(a, up), dot(a, back)])
        }
      })
    let x = 0,
      y = 0,
      d = 1
    for (let k = 0; k < 14; k++) {
      let l = 1e9,
        r = -1e9,
        b = 1e9,
        t = -1e9
      for (const a of pts) {
        const z = Math.max(d - a[2], 0.1),
          u = ((a[0] - x) / z) * d,
          v = ((a[1] - y) / z) * d
        l = Math.min(l, u)
        r = Math.max(r, u)
        b = Math.min(b, v)
        t = Math.max(t, v)
      }
      x += (l + r) / 2
      y += (b + t) / 2
      d += (Math.max((((r - l) / 2) * f) / aspect, ((t - b) / 2) * f) / (o.zoom || 0.86) - d) * 0.9
    }
    const eye = [0, 1, 2].map((i) => right[i] * x + up[i] * y + back[i] * d),
      near = d * 0.1,
      far = d * 4,
      s = o.shift || [0, 0],
      P = [f / aspect, f],
      Z = [(far + near) / (near - far), (2 * far * near) / (near - far)],
      T = [-dot(eye, right), -dot(eye, up), -dot(eye, back)],
      V = new Float32Array(16)
    for (let i = 0; i < 3; i++) {
      V[i * 4] = P[0] * right[i] - s[0] * back[i]
      V[i * 4 + 1] = P[1] * up[i] - s[1] * back[i]
      V[i * 4 + 2] = Z[0] * back[i]
      V[i * 4 + 3] = -back[i]
    }
    V[12] = P[0] * T[0] - s[0] * T[2]
    V[13] = P[1] * T[1] - s[1] * T[2]
    V[14] = Z[0] * T[2] + Z[1]
    V[15] = -T[2]
    const D = this.moves,
      F = o.focus
    pose.forEach(({ m, mix, turn, show, q }, i) => {
      const h = q.hinge || [0, 0]
      D.set(
        [m[0], m[1], m[2], mix, h[0], h[1], turn, 0, F ? (F.includes(i) ? 0 : 0.8 * (o.dim ?? 1)) : 0, show, 0, 0],
        i * 12,
      )
    })
    gl.activeTexture(gl.TEXTURE2)
    gl.bindTexture(gl.TEXTURE_2D, this.table)
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 3, PARTS, gl.RGBA, gl.FLOAT, D)
    gl.viewport(0, C.height - o.h, o.w, o.h)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    if (M.shade && o.dark !== 0) {
      const u = this.names(this.floor)
      gl.useProgram(this.floor.p)
      gl.disable(gl.DEPTH_TEST)
      gl.activeTexture(gl.TEXTURE1)
      gl.bindTexture(gl.TEXTURE_2D, M.shade)
      gl.uniform1i(u.uShade, 1)
      gl.uniform4fv(u.uBox, H.ground)
      gl.uniformMatrix4fv(u.uView, false, V)
      gl.uniform1f(u.uMix, o.p)
      gl.uniform1f(u.uDark, o.dark ?? 1.15)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }
    const u = this.names(this.solid)
    gl.useProgram(this.solid.p)
    gl.enable(gl.DEPTH_TEST)
    gl.disable(gl.BLEND)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.array)
    gl.activeTexture(gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_2D, M.light)
    gl.activeTexture(gl.TEXTURE3)
    gl.bindTexture(gl.TEXTURE_2D, M.surf)
    gl.uniform1i(u.uTiles, 0)
    gl.uniform1i(u.uLight, 1)
    gl.uniform1i(u.uParts, 2)
    gl.uniform1i(u.uSurf, 3)
    gl.uniform3fv(u.uLo, H.lo)
    gl.uniform3fv(u.uHi, H.hi)
    gl.uniform4f(u.uUv, ...H.ulo, ...H.uhi)
    gl.uniformMatrix4fv(u.uView, false, V)
    gl.uniform3fv(u.uEye, eye)
    gl.uniform3fv(u.uPage, o.page || [0.957, 0.953, 0.937])
    gl.uniform1f(u.uRange, H.range)
    gl.uniform1f(u.uExposure, o.exposure || H.exposure || 1)
    gl.bindVertexArray(M.vao)
    gl.uniform1f(u.uPass, 0)
    gl.drawElements(gl.TRIANGLES, H.indices, M.type, 0)
    const late = pose.filter((a) => a.show > 0.001 && a.show < 0.999)
    if (late.length) {
      gl.enable(gl.BLEND)
      gl.enable(gl.CULL_FACE)
      gl.uniform1f(u.uPass, 1)
      for (const { q } of late) gl.drawElements(gl.TRIANGLES, q.draw[1], M.type, q.draw[0] * H.wide)
      gl.disable(gl.CULL_FACE)
    } // parts that are just coming or going
    gl.bindVertexArray(null)
    const spots: any[] = []
    pose.forEach(({ m, turn, show, q }, i) => {
      if (!q.label || !show || !q.box) return
      let a = q.dot || [0, 1, 2].map((k) => (k === 2 ? q.box[1][2] : (q.box[0][k] + q.box[1][k]) / 2))
      if (q.hinge) {
        const [hx, hz] = q.hinge,
          c = Math.cos(turn),
          k = Math.sin(turn),
          X = a[0] - hx,
          Zz = a[2] - hz
        a = [c * X + k * Zz + hx, a[1], -k * X + c * Zz + hz]
      }
      a = a.map((v, k) => v + m[k])
      const w = V[3] * a[0] + V[7] * a[1] + V[11] * a[2] + V[15]
      spots.push({
        i,
        x: ((V[0] * a[0] + V[4] * a[1] + V[8] * a[2] + V[12]) / w + 1) / 2,
        y: (1 - (V[1] * a[0] + V[5] * a[1] + V[9] * a[2] + V[13]) / w) / 2,
      })
    })
    return spots
  }
}
