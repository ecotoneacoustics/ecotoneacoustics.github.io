/* The carpet that is taken up and laid, in the section "Quiet starts at your feet" of the landing page.
   One sheet covers the whole floor, 10.8 by 9.17 m, from wall to wall, with a pile on top and a woven back. What does not lie flat is wound up: every turn of the roll
   lies on the one below it, so the roll gets thinner as the sheet runs off it, and it turns exactly as fast as it moves.
   The room behind it is a picture (assets/images/carpets/room), rendered from the same place. The light on the floor is measured in
   that scene (assets/carpet/sun.webp and sky.png), so the sun through the windows falls on the carpet, on the roll and into its shadow.
     const roll = await laid(canvas, { tall })     a small WebGL2 drawing of its own, null where there is none
     roll.wear(0|1, name)  loads a design        roll.at = metres that lie flat, less than 0: rolled up and on its way out
     roll.draw()           draws once            roll.free()  gives the memory back */

import { assetUrl } from '@/lib/asset-url'

const X0 = -2.4,
  Y0 = -4.6,
  L = 10.8,
  W = 9.17,
  TURN = 0.0172,
  THICK = 0.0152,
  CORE = 0.05,
  SEG = 560 // X0, Y0: the corner of the room where the sheet begins
const VIEWS = {
  wide: { eye: [0.55, -3.6, 2.8], at: [2.75, 1, 0.18], lens: 26, ar: 0.5625, out: 0.45 },
  tall: { eye: [-2.55, -0.9, 3.25], at: [1.95, 1.5, 0.1], lens: 38, ar: 1.9, out: -0.75 },
}
// every design is a picture that is repeated without a seam. Its size in metres, along the sheet and across
const TILE = { arcs: [5.22, 3.306], herring: [4.2336, 3.3264], facet: [5.25, 3.36], grid: [5.12, 3.2] },
  PLAIN = [5.2, 3.3]
const LOOP = { arcs: 0, velour: 0, facet: 0 } // the other designs are loops
// the light, in the numbers of the rendered room
const LIGHT = `
    uniform sampler2D uSun, uSky; uniform float uBulk; uniform vec4 uRoll;                              // roll: where it stands, its radius, 1 if there is one, the length that lies flat
    const vec3 S = vec3(-.80064, -.33026, .5004), SUN = vec3(1.0408, .8391, .6055), SKY = vec3(.6206, .6863, .7475);
    const float LEN = ${L.toFixed(2)}, WIDE = ${W.toFixed(2)}; const vec2 O = vec2(${X0.toFixed(2)}, ${Y0.toFixed(2)});
    vec2 spot(vec2 p) { return vec2((p.x + 2.4) / 10.8, (4.6 - p.y) / 9.2); }
    float sunAt(vec3 p) { vec2 q = p.xy - S.xy / S.z * p.z; return texture(uSun, spot(q)).r; }
    vec3 skyAt(vec2 p) { vec3 k = texture(uSky, spot(p)).rgb; return k * k * SKY; }
    // the shadow of the roll: how far the way to the sun passes from its axis
    float shade(vec3 p) {
      if (uRoll.z < .5) return 1.;
      vec2 d = normalize(S.xz), v = vec2(uRoll.x, uBulk) - p.xz; float along = dot(v, d), off = length(v - along * d), soft = .006 + .016 * max(along, 0.);
      if (along < 0.) return 1.;
      float y = p.y - O.y + S.y * along / length(S.xz), in_ = smoothstep(-soft, soft, y) * (1. - smoothstep(WIDE - soft, WIDE + soft, y));
      return 1. - (1. - smoothstep(uBulk - soft, uBulk + soft, off)) * in_;
    }
    // what the roll hides of the room, for something that lies on the floor
    float open(vec3 p) {
      if (uRoll.z < .5) return 1.;
      float x = p.x - uRoll.x, r = uBulk, d = abs(x), v = d * d / (d * d + r * r * 1.1), e = max(max(O.y - p.y, p.y - O.y - WIDE), 0.); v = mix(v, 1., 1. - exp(-e * 2.4 / r));
      return x < 0. ? mix(1., v, .8) : v * (1. - .38 * exp(-d / (r * 2.6)) * exp(-e * 3. / r));
    }
    uniform float uTone[17];
    float tone1(float v) { float x = clamp((log2(max(v, 1e-6) * 1.46409 / .18) + 10.), 0., 15.999), f = fract(x); int i = int(x); return mix(uTone[i], uTone[i + 1], f); }
    vec3 tone(vec3 v) { return vec3(tone1(v.r), tone1(v.g), tone1(v.b)); }`
const TONE = [
  0, 0.002, 0.006, 0.012, 0.024, 0.045, 0.08, 0.138, 0.227, 0.351, 0.5, 0.653, 0.784, 0.88, 0.942, 0.977, 0.995,
]
const VERT = `#version 300 es
    precision highp float; precision highp int;
    layout(location = 0) in vec4 a;                                                // along the sheet 0..1 (below 0: the flat part), across 0..1, height 0..1, which face
    uniform mat4 uCam; uniform vec4 uCrop; uniform vec4 uWind;                     // roll: turn angle in all, inner radius, free length, extra turn of a roll that lies alone
    uniform vec4 uRoll; out vec3 vP, vN; out vec4 vS; flat out int vK; out float vA;
    const float T = ${TURN}, H = ${THICK}, LEN = ${L.toFixed(2)}, WIDE = ${W.toFixed(2)}; const vec2 O = vec2(${X0.toFixed(2)}, ${Y0.toFixed(2)});
    void main() {
      float h = a.z * H, y = a.y * WIDE, s; vec3 p, n; vec2 t; float an = 0.;
      if (a.x < 0.) { s = uRoll.w * (a.x + 1.) * 1.; if (a.x < -.5) s = 0.; else s = max(uRoll.w, 0.); p = vec3(O.x + s, O.y + y, h); n = vec3(0, 0, 1); t = vec2(1, 0); }
      else {
        an = a.x * uWind.x; float R = uRoll.y, r = R - T * an / 6.2831853; s = max(uRoll.w, 0.) + (R * R - r * r) * 3.14159265 / T;
        float g = an + uWind.w; vec2 o = vec2(sin(g), -cos(g)); p = vec3(uRoll.x + (r - h) * o.x, O.y + y, R + (r - h) * o.y); n = vec3(-o.x, 0, -o.y); t = vec2(cos(g), sin(g));
      }
      int k = int(a.w + .5); vK = k; vA = an;
      vN = k == 0 ? n : k == 1 ? -n : k == 2 ? vec3(0, -1, 0) : k == 3 ? vec3(0, 1, 0) : k == 4 ? vec3(-t.x, 0, -t.y) : vec3(t.x, 0, t.y);
      vP = p; vS = vec4(s, y, a.z, uWind.x); gl_Position = uCam * vec4(p, 1); gl_Position.xy = gl_Position.xy * uCrop.xy + uCrop.zw * gl_Position.w; if (a.x < 0. && uRoll.w <= 0.) gl_Position = vec4(3, 3, 3, 1);
    }`
const FRAG = `#version 300 es
    precision highp float; precision highp int; precision highp sampler2D;
    in vec3 vP, vN; in vec4 vS; flat in int vK; in float vA; out vec4 o;
    uniform sampler2D uPile, uTuft, uBack; uniform vec3 uEye; uniform vec2 uTile; uniform float uLoose, uLoop;${LIGHT}
    void main() {
      vec3 n = normalize(vN), v = normalize(uEye - vP); vec2 m = vec2(vS.x, -vS.y) / uTile; vec3 c; float ao = 1., lift = vP.z;
      bool wound = vA > 0.; float inside = vS.w - 6.2831853;
      vec3 pile = texture(uPile, vK == 2 ? vec2(m.x, .996) : vK == 3 ? vec2(m.x, .004) : m).rgb;
      float tuft = texture(uTuft, vec2(vS.x / .349, vS.y / .374)).r - .5;
      vec3 back = texture(uBack, vS.xy / .30).rgb;
      if (vK == 0) {                                                               // the pile
        c = pile * (.86 + mix(1.9, 1.5, uLoop) * tuft); float e = min(min(vS.x, LEN - vS.x), min(vS.y, WIDE - vS.y)); c *= mix(.42, 1., smoothstep(.013, .019, e));
        if (wound) ao = vA < inside ? .07 : mix(.16, .95, uLoose) * mix(.45, 1., smoothstep(0., 1.2, vA - inside));
      } else if (vK == 1) { c = back; if (wound && vA > 6.4) ao = .06; }            // the back
      else { float q = vS.z; c = mix(back * .8, pile * (.62 + 1.2 * tuft), smoothstep(.20, .30, q)); c *= .55 + .45 * smoothstep(0., .16, q) * (1. - .5 * smoothstep(.8, 1., q)); if (wound) c *= .92; }
      float lit = max(dot(n, S), 0.), s = sunAt(vP) / S.z;
      if (vK == 0) lit = mix(lit, max((dot(n, S) + .25) / 1.25, 0.) * .5004 / .6004 * 1.0, .4);
      float far = wound ? 1. : shade(vP); vec3 k = skyAt(vP.xy);
      // the room is brightest at its windows on the left; from below comes a little light off the floor
      float side = .60 * max(n.z, 0.) + .95 * max(-n.x, 0.) + .30 * max(-n.y, 0.) + .14 * max(n.x, 0.) + .24 + .10 * n.z; if (vK == 0 && !wound) side = .94;
      if (wound) { float R = uRoll.y, low = smoothstep(-.02, 1.05, lift / R); if (vK != 0) ao *= mix(.16, 1., vK == 1 ? low : mix(low, 1., .55)); } else ao *= open(vP);
      vec3 glow = pow(1. - clamp(dot(n, v), 0., 1.), 3.) * (vK == 0 ? .16 : .05) * vec3(1);
      vec3 e = SUN * s * lit * far * (vK == 0 && wound ? uLoose * step(inside, vA) : wound && ao < .1 ? 0. : 1.) + k * side * ao; o = vec4(tone((c + glow * dot(c, vec3(.33))) * e / .8), 1);
    }`
const FVERT = `#version 300 es
    precision highp float; layout(location = 0) in vec2 a; uniform mat4 uCam; uniform vec4 uCrop; out vec3 vP;
    void main() { vP = vec3(a, 0); gl_Position = uCam * vec4(vP, 1); gl_Position.xy = gl_Position.xy * uCrop.xy + uCrop.zw * gl_Position.w; }`
// the bare floor is part of the picture: only what the carpet takes from its light is drawn
const FFRAG = `#version 300 es
    precision highp float; precision highp sampler2D; in vec3 vP; out vec4 o;${LIGHT}
    void main() {
      float sun = sunAt(vP), d = 1.; vec3 k = skyAt(vP.xy); vec3 a = vec3(.275, .263, .243) / .8;
      if (uRoll.w > .01) { vec2 w = vP.xy - O, q = max(max(-w, w - vec2(min(uRoll.w, LEN), WIDE)), 0.); float e = length(q); d = 1. - .55 * exp(-e / .010) - .12 * exp(-e / .05); }
      vec3 was = tone(a * (SUN * sun + k)), is = tone(a * (SUN * sun * shade(vP) * mix(d, 1., .5) + k * open(vP) * d)); vec3 m = is / max(was, .004); float keep = min(m.r, min(m.g, m.b)); keep = min(keep, 1.);
      o = vec4(max(is - was * keep, 0.), 1. - keep);
    }`

const sheet = () => {
  // faces: 0 pile, 1 back, 2 near edge, 3 far edge, 4 first end, 5 last end
  const v: any[] = [],
    f: any[] = [],
    xs = [-1, -0.25]
  for (let i = 0; i <= SEG; i++) xs.push(i / SEG)
  const strip = (pts) => {
    const n = v.length / 4
    for (const x of xs) for (const [y, z, k] of pts) v.push(x, y, z, k)
    for (let i = 0; i < xs.length - 1; i++) {
      if (i === 1) continue
      const a = n + i * 2
      f.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
    }
  }
  strip([
    [0, 1, 0],
    [1, 1, 0],
  ])
  strip([
    [0, 0, 1],
    [1, 0, 1],
  ])
  strip([
    [0, 0, 2],
    [0, 1, 2],
  ])
  strip([
    [1, 0, 3],
    [1, 1, 3],
  ])
  for (const [x, k] of [
    [-1, 4],
    [1, 5],
    [0, 4],
  ]) {
    const n = v.length / 4
    v.push(x, 0, 0, k, x, 1, 0, k, x, 0, 1, k, x, 1, 1, k)
    f.push(n, n + 1, n + 2, n + 1, n + 3, n + 2)
  }
  return { v: new Float32Array(v), f: new Uint16Array(f) }
}
const sub = (a, b) => a.map((x, i) => x - b[i]),
  dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  unit = (a) => {
    const l = Math.hypot(...a)
    return a.map((x) => x / l)
  },
  soft = (x) => {
    x = Math.min(1, Math.max(0, x))
    return x * x * (3 - 2 * x)
  }

export const laid = async (canvas, { tall = false } = {}) => {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: true,
    powerPreference: 'low-power',
  })
  if (!gl) return null
  const view = VIEWS[tall ? 'tall' : 'wide']
  let gone = false
  // ---- files
  const picture = async (name) => {
    const m = new Image()
    m.decoding = 'async'
    m.src = assetUrl('assets/carpet/' + name)
    await m.decode()
    return m
  }
  const more = gl.getExtension('EXT_texture_filter_anisotropic'),
    sharp = more ? Math.min(8, gl.getParameter(more.MAX_TEXTURE_MAX_ANISOTROPY_EXT)) : 1
  const texture = (unit_, src, { srgb = false, one = false, repeat = false, mip = true } = {}) => {
    const t = gl.createTexture()
    gl.activeTexture(gl.TEXTURE0 + unit_)
    gl.bindTexture(gl.TEXTURE_2D, t)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1)
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE)
    if (one) gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, src)
    else gl.texImage2D(gl.TEXTURE_2D, 0, srgb ? gl.SRGB8_ALPHA8 : gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, src)
    const e = repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, e)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, e)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR)
    if (mip) {
      gl.generateMipmap(gl.TEXTURE_2D)
      if (more) gl.texParameterf(gl.TEXTURE_2D, more.TEXTURE_MAX_ANISOTROPY_EXT, sharp)
    }
    return t
  }
  const program = (vs, fs, units) => {
    const p = gl.createProgram()
    for (const [t, s] of [
      [gl.VERTEX_SHADER, vs],
      [gl.FRAGMENT_SHADER, fs],
    ]) {
      const h = gl.createShader(t)
      gl.shaderSource(h, s)
      gl.compileShader(h)
      gl.attachShader(p, h)
      p[t] = h
    }
    gl.linkProgram(p)
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      if (!gl.isContextLost())
        console.error('carpet', gl.getShaderInfoLog(p[gl.VERTEX_SHADER]), gl.getShaderInfoLog(p[gl.FRAGMENT_SHADER]))
      return null
    }
    const u: Record<string, any> = {}
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
      const n = gl.getActiveUniform(p, i).name
      u[n.replace('[0]', '')] = gl.getUniformLocation(p, n)
    }
    gl.useProgram(p)
    for (const k in units) if (u[k]) gl.uniform1i(u[k], units[k])
    gl.uniform1fv(u.uTone, TONE)
    return { p, u }
  }
  const [sun, sky, back, cut, loop] = await Promise.all(
    ['sun.webp', 'sky.png', 'back.webp', 'cut.webp', 'loop.webp'].map(picture),
  )
  if (gone) return null
  const units = { uSun: 0, uSky: 1, uBack: 2, uTuft: 3, uPile: 4 },
    body = program(VERT, FRAG, units),
    ground = program(FVERT, FFRAG, units)
  if (!body || !ground) return null
  texture(0, sun, { one: true, mip: false })
  texture(1, sky, { mip: false })
  texture(2, back, { srgb: true, repeat: true })
  const tufts = [texture(3, cut, { one: true, repeat: true }), texture(3, loop, { one: true, repeat: true })]
  // ---- the shapes
  const S = sheet(),
    box = (data, target) => {
      const b = gl.createBuffer()
      gl.bindBuffer(target, b)
      gl.bufferData(target, data, gl.STATIC_DRAW)
      return b
    }
  const va = gl.createVertexArray()
  gl.bindVertexArray(va)
  box(S.v, gl.ARRAY_BUFFER)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0)
  box(S.f, gl.ELEMENT_ARRAY_BUFFER)
  const vb = gl.createVertexArray()
  gl.bindVertexArray(vb)
  box(new Float32Array([-6, -4.6, 8.4, -4.6, -6, 4.6, 8.4, 4.6]), gl.ARRAY_BUFFER)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  gl.bindVertexArray(null)
  // ---- the camera of the picture
  const f = unit(sub(view.at, view.eye)),
    r = unit(cross(f, [0, 0, 1])),
    up = cross(r, f),
    k = (2 * view.lens) / 36,
    near = 0.4,
    far = 30,
    A = (far + near) / (near - far),
    B = (2 * far * near) / (near - far),
    e = view.eye
  const row = (a, m) => [a[0] * m, a[1] * m, a[2] * m, -dot(a, e) * m],
    X = row(r, k),
    Y = row(up, k / view.ar),
    Z = row(f, 1),
    cam = new Float32Array(16)
  for (let i = 0; i < 4; i++) {
    cam[i * 4] = X[i]
    cam[i * 4 + 1] = Y[i]
    cam[i * 4 + 2] = -A * Z[i] + (i === 3 ? B : 0)
    cam[i * 4 + 3] = Z[i]
  }
  for (const g of [body, ground]) {
    gl.useProgram(g.p)
    gl.uniformMatrix4fv(g.u.uCam, false, cam)
  }
  gl.useProgram(body.p)
  gl.uniform3fv(body.u.uEye, e)

  const wear = [null, null],
    names: (string | null)[] = [null, null]
  let crop = [1, 1, 0, 0]
  const me = {
    gl,
    view,
    LEN: L,
    at: L,
    which: 0,
    loose: 0,
    /** the picture fills the stage like object-fit: cover, and is zoomed around a point of it */
    frame(w, h, dpr, zoom, ox, oy) {
      const pw = Math.round(w * dpr),
        ph = Math.round(h * dpr)
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw
        canvas.height = ph
      }
      const s = Math.max(w, h / view.ar),
        a = (s / w) * zoom,
        b = ((s * view.ar) / h) * zoom
      crop = [a, b, (2 * ox - 1) * (1 - zoom), (1 - 2 * oy) * (1 - zoom)]
    },
    async wear(i, name) {
      if (names[i] === name && wear[i]) return true
      const m = await picture(name + '-2.webp')
      if (gone) return false
      if (wear[i]) gl.deleteTexture(wear[i])
      wear[i] = texture(4, m, { srgb: true, repeat: true })
      names[i] = name
      return true
    },
    name: (i) => names[i],
    draw() {
      if (gone || gl.isContextLost()) return
      const at = me.at,
        flat = Math.max(0, Math.min(L, at)),
        left = L - flat,
        open = 1 - soft(left / 0.62),
        core = CORE + 0.95 * Math.pow(open, 1.6),
        R = Math.sqrt(core * core + (TURN * left) / Math.PI),
        turn = ((2 * Math.PI) / TURN) * (R - core),
        alone = at < 0 ? -at / R : 0,
        there = left > 0.02 ? 1 : 0
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      const shadow = open < 0.02 ? R : Math.min(R, 0.5 * core * (1 - Math.cos(Math.min(Math.PI, turn))) + 0.01),
        x = X0 + Math.min(at, L),
        set = (g) => {
          gl.useProgram(g.p)
          gl.uniform4fv(g.u.uCrop, crop)
        }
      if (left > 0.001) {
        set(ground)
        gl.uniform4f(ground.u.uRoll, x, shadow, there, flat)
        gl.uniform1f(ground.u.uBulk, shadow)
        gl.disable(gl.DEPTH_TEST)
        gl.disable(gl.BLEND)
        gl.bindVertexArray(vb)
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      } // all of the floor is covered: nothing of it to draw
      if (!wear[me.which]) return
      set(body)
      gl.uniform4f(body.u.uRoll, x, R, there, flat)
      gl.uniform1f(body.u.uBulk, shadow)
      gl.uniform4f(body.u.uWind, turn, core, left, alone)
      gl.uniform1f(body.u.uLoose, open)
      const kind = names[me.which]!.split('-')[0]
      gl.uniform2fv(body.u.uTile, TILE[kind] || PLAIN)
      const lp = LOOP[kind] === undefined ? 1 : 0
      gl.uniform1f(body.u.uLoop, lp)
      gl.activeTexture(gl.TEXTURE3)
      gl.bindTexture(gl.TEXTURE_2D, tufts[lp])
      gl.activeTexture(gl.TEXTURE4)
      gl.bindTexture(gl.TEXTURE_2D, wear[me.which])
      gl.enable(gl.DEPTH_TEST)
      gl.bindVertexArray(va)
      gl.drawElements(gl.TRIANGLES, S.f.length, gl.UNSIGNED_SHORT, 0)
      gl.bindVertexArray(null)
    },
    free() {
      gone = true
      const x = gl.getExtension('WEBGL_lose_context')
      if (x) x.loseContext()
    },
  }
  return me
}
