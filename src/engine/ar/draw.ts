/* VR page, camera mode, part 2: drawing. Lays the chosen materials onto the walls, the ceiling and the floor of the camera picture (WebGL 2, without three.js).
   Every point of the picture asks: which surface of the room does this line of sight meet, is something standing in front of it (the answers of the network, collected
   on a sphere around the camera and sharpened along the edges of the picture), and how bright is the light just there (taken from the camera picture itself).
   The materials are those of engine/materials/finishes.ts, at their real size in metres. */

import { finish, YARNS } from '@/engine/materials/finishes'
import { publicUrl } from '@/lib/asset-url'

const F = finish,
  PW = 512,
  PH = 256,
  TILES = ['oak', 'oak_boards', 'walnut', 'carpet', 'fabric', 'woodwool', 'mineral', 'fibres']
const VERT = `#version 300 es
in vec2 p; out vec2 uv; void main() { uv = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`
const HEAD = `#version 300 es
precision highp float; precision highp sampler2DArray; in vec2 uv; out vec4 o;
uniform mat3 uR; uniform vec2 uK;                                                                 // the attitude of the camera; half the width and height of the picture for a distance of 1
const float PI = 3.14159265;
vec3 look(vec2 c) { return uR * vec3((c.x - .5) * 2. * uK.x, (.5 - c.y) * 2. * uK.y, -1.); }                 // c: a place in the camera picture, 0 0 is its top left corner
vec2 globe(vec3 d) { d = normalize(d); return vec2(atan(d.z, d.x) / (2. * PI) + .5, asin(clamp(d.y, -1., 1.)) / PI + .5); }
`
const PAN =
  HEAD +
  `
uniform sampler2D uOld, uNew; uniform float uGain;
void main() {
  float a = (uv.x - .5) * 2. * PI, b = (uv.y - .5) * PI; vec3 d = vec3(cos(b) * cos(a), sin(b), cos(b) * sin(a)), c = transpose(uR) * d; vec4 was = texture(uOld, uv); o = was; if (c.z > -.05) return;
  vec2 q = vec2(.5 - .5 * c.x / c.z / uK.x, .5 + .5 * c.y / c.z / uK.y); vec2 e = min(q, 1. - q); if (min(e.x, e.y) < 0.) return;
  float g = was.a < .5 ? 1. : uGain * smoothstep(0., .06, min(e.x, e.y)); o = vec4(mix(was.rgb, texture(uNew, q).rgb, g), 1.);
}`
// the answers are coarse: neighbours of the same colour lend each other their answer, so the edge follows the edge in the picture
const SHARP =
  HEAD +
  `
uniform sampler2D uCam, uPan;
void main() {
  vec2 c = vec2(uv.x, 1. - uv.y); vec3 me = texture(uCam, c).rgb; vec4 sum = vec4(0.); float miss = 0.;
  for (int i = 0; i < 17; i++) {
    float r = i == 0 ? 0. : sqrt(float(i) / 16.), a = float(i) * 2.39996; vec2 q = c + vec2(cos(a), sin(a)) * r * vec2(.024, .024 * uK.x / uK.y); q = clamp(q, .002, .998); vec3 x = texture(uCam, q).rgb - me; vec4 m = texture(uPan, globe(look(q)));
    float w = exp(-dot(x, x) * 90.) * exp(-r * r * 1.1) + .002; if (m.a > .5) sum += vec4(m.rgb, 1.) * w; else miss += w;
  }
  o = sum.a < miss * .15 + 1e-5 ? vec4(0.) : vec4(clamp(sum.rgb / sum.a, 0., 1.), 1.);
}`
const LIGHT =
  HEAD +
  `
uniform sampler2D uCam, uMask; uniform vec3 uOnly;
void main() { vec2 c = vec2(uv.x, 1. - uv.y); vec4 m = texture(uMask, uv); float w = m.a < .5 ? .02 : smoothstep(.55, .9, dot(m.rgb, uOnly)) + .004; o = vec4(texture(uCam, c).rgb * w, w); }`
const MAIN =
  HEAD.replace('precision highp sampler2DArray;', 'precision highp sampler2DArray;') +
  `
#define fwidth(x) (abs(dFdx(x)) + abs(dFdy(x)))
uniform sampler2D uCam, uMask, uLight[3]; uniform sampler2DArray uTiles, uPattern; uniform vec4 uPlane[6], uCrop; uniform vec3 uPlace, uGoal[3]; uniform vec2 uAxis, uBase[3]; uniform float uScale[3]; uniform vec4 uA[9], uB[9], uD[9]; uniform vec3 uOn[3]; uniform float uWall[4], uSplit, uTime, uHot, uHeat, uHotWall, uSpread[3], uPix, uBare; uniform vec3 uAim;
vec3 vRest; vec2 vUv; vec4 sA, sB, sD; const float uAlong = 0.; const vec3 uStill = vec3(.7); float gShade = 1., gH = 0.;
float hash(float n) { return fract(sin(n * 91.345) * 47453.5453); }
float points(vec2 q, float pitch, float r, out float lod) { vec2 g = vec2(pitch, pitch * .866); float row = floor(q.y / g.y); q.x += mod(row, 2.) * .5 * g.x; vec2 c = (fract(q / g) - .5) * g; float e = length(fwidth(q)); lod = smoothstep(pitch * .28, pitch * .75, e); return smoothstep(r + e * .6, r - e * .6, length(c)) * min(1., r * r / (r * r + e * e * .35)); }
FINISH
vec3 lin(vec3 c) { return mix(c / 12.92, pow((c + .055) / 1.055, vec3(2.4)), step(.04045, c)); }
vec3 scr(vec3 c) { c = clamp(c, 0., 1.); return mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c)); }
/** bars that stand out from the surface: one sees their front, their side and the ground between them. x: along the surface, t: how the line of sight runs along x for every metre of depth */
vec3 bars(float x, float t, float P, float w, float D, float px, vec3 front, vec3 ground, out float relief) {
  vec3 sum = vec3(0.); float sh = 0.; const int N = 6;
  for (int i = 0; i < N; i++) {
    float f = mod(x + (float(i) + .5 - float(N) * .5) / float(N) * px, P); if (f < w) { float e = min(f, w - f) / w; sum += front * (.93 + .10 * smoothstep(0., .12, e)); sh += 1.; continue; }
    float g = t > 0. ? P - f : f - w, deep = abs(t) < 1e-4 ? 9. : g / abs(t); if (deep < D) { float k = deep / D; sum += front * mix(.62, .16, k); sh += .3; } else { float u = (f - w) / (P - w); sum += ground * (.10 + .16 * u * (1. - u) * 4.); }
  }
  relief = sh / float(N); return sum / float(N);
}
/** the colour of a material. m: 0 to 2 the pinned look, 3 to 5 the new one, 6 to 8 the one before it. q: metres on the surface, v: the line of sight in the axes of the surface (along, up, into it) */
vec3 stuff(int m, vec2 q, vec3 v, float px, out float gloss) {
  sA = uA[m]; sB = uB[m]; sD = uD[m]; gShade = 1.; gH = 0.; gloss = 0.; float k = sB.w, r;
  if (k > 30.5 || (k > 28.5 && k < 29.5)) {
    bool blade = k > 30.5; float P = blade ? .20 : .060, w = blade ? .026 : .038, D = blade ? .24 : .022; vec3 f;
    if (blade) f = sA.rgb * mix(1., texture(uTiles, vec3(q / .25, 7.)).g * 2., .3); else { float n = floor(q.x / P); vec3 t = texture(uTiles, vec3(vec2(q.x, q.y + hash(n) * 3.) / 1.2, sA.a)).rgb / (sA.a > 1. ? WALNUT : OAK); t = mix(vec3(dot(t, vec3(.4, .4, .2))), t, .45); f = sA.rgb * pow(t, vec3(sD.w)) * (.92 + .16 * hash(n + 9.)); }
    return bars(q.x, v.x / max(.05, v.z), P, w, D, px, f, blade ? vec3(.30) : vec3(.05), r);
  }
  vRest = vec3(q, 0.); vUv = q / 1.2; vec3 c = finish(vec3(0., 0., 1.));
  if (k > 27.5 && k < 28.5) { float j = max(cut_(q.x + .6, 1.2, .006), cut_(q.y, 1.2, .006)), e = max(cut_(q.x + .612, 1.2, .030), cut_(q.y + .012, 1.2, .030)); c *= (1. - .07 * e) * (1. - .72 * j); }                                 // cloth is stretched over panels
  if (k > 26.5 && k < 27.5) { float j = max(cut_(q.x + .6, 1.2, .003), cut_(q.y, 1.2, .003)); c *= 1. - .5 * j; }
  gloss = k > 29.5 && k < 30.5 ? .10 : k > 25.5 && k < 26.5 ? .06 : 0.; return c;
}
void main() {
  vec2 c = vec2(uv.x, 1. - uv.y); float sx = c.x; c = (c - .5) * uCrop.xy + .5 + uCrop.zw; vec3 cam = texture(uCam, c).rgb; o = vec4(cam, 1.); if (uBare > .5) return;
  vec3 d = look(c); int k = -1; float s = 1e6, s2 = 1e6; for (int i = 0; i < 6; i++) { float e = dot(uPlane[i].xyz, d); if (e > 1e-4) { float q = uPlane[i].w / e; if (q < s) { s2 = s; s = q; k = i; } else if (q < s2) s2 = q; } } if (k < 0) return;
  int g = k < 4 ? 0 : k == 4 ? 1 : 2; vec3 X = d * s, W = X + uPlace; float edge = (s2 - s) / s, len = length(d), slope = dot(uPlane[k].xyz, d) / len, px = s * uPix / max(slope, .12);
  vec4 m = texture(uMask, vec2(c.x, 1. - c.y)); float own = g == 0 ? m.x : g == 1 ? m.y : m.z, any = min(1., m.x + m.y + m.z);
  if (m.a < .5) { vec2 l = vec2(c.x, 1. - c.y); vec4 z = g == 0 ? textureLod(uLight[0], l, 3.) + .1 * textureLod(uLight[0], l, 9.) : g == 1 ? textureLod(uLight[1], l, 3.) + .1 * textureLod(uLight[1], l, 9.) : textureLod(uLight[2], l, 3.) + .1 * textureLod(uLight[2], l, 9.); own = any = smoothstep(.26, .10, distance(cam, z.rgb / max(z.a, 1e-4))); }                    // not looked at yet: what has the colour of the surface beside it belongs to it
  else own = max(own, any * smoothstep(.10, .02, edge)); float a = smoothstep(.32, .54, own);
  vec2 ax = uAxis, ay = vec2(-ax.y, ax.x); vec3 v; vec2 q;                                                    // metres on the surface, counted from a corner of the room
  if (g == 0) { vec2 n = uPlane[k].xz, t = vec2(-n.y, n.x); q = vec2(dot(W.xz, t), W.y) ; v = vec3(dot(d.xz, t), d.y, dot(d.xz, n)); } else { q = vec2(dot(W.xz, ax), dot(W.xz, ay)); v = vec3(dot(d.xz, ax), dot(d.xz, ay), abs(d.y)); }
  q += uBase[g]; q *= uScale[g]; px *= uScale[g];
  bool left = uSplit > 0. && sx < uSplit; int set = left ? 0 : 3; float on = left ? uOn[0][g] : uOn[1][g]; if (g == 0) on *= uWall[k];
  // a new material spreads from the place one looks at
  float ring = 0.; if (!left && uSpread[g] < 90.) { float w = uSpread[g] - distance(W, uGoal[g]); ring = exp(-abs(w) * 9.); if (w < 0.) { set = 6; on = uOn[2][g] * (g == 0 ? uWall[k] : 1.); } }
  vec3 col = cam;
  if (on > .5 && a > .003) {
    float gloss; vec3 al = stuff(set + g, q, v, px, gloss);
    vec2 lq = vec2(c.x, 1. - c.y); vec4 l0 = g == 0 ? textureLod(uLight[0], lq, .6) : g == 1 ? textureLod(uLight[1], lq, .6) : textureLod(uLight[2], lq, .6), l1 = g == 0 ? textureLod(uLight[0], lq, 2.6) : g == 1 ? textureLod(uLight[1], lq, 2.6) : textureLod(uLight[2], lq, 2.6), l2 = g == 0 ? textureLod(uLight[0], lq, 9.) : g == 1 ? textureLod(uLight[1], lq, 9.) : textureLod(uLight[2], lq, 9.), la = textureLod(uLight[0], lq, 9.) + textureLod(uLight[1], lq, 9.) + textureLod(uLight[2], lq, 9.);
    vec4 near = l0 * 1. + l1 * .45 + l2 * .03; vec3 here = lin(near.rgb / near.a), mean = lin(l2.rgb / max(l2.a, 1e-4)), room = lin(la.rgb / max(la.a, 1e-4)); const vec3 Y = vec3(.2126, .7152, .0722); float yh = dot(here, Y), ym = max(dot(mean, Y), .004), yr = max(dot(room, Y), .004);
    float E = clamp(max(ym / .56, yr / .72), .07, 1.25); vec3 tint = room / yr; tint = mix(vec3(1.), tint / max(tint.r, max(tint.g, tint.b)) * 1.06, .45);
    float light = clamp(yh / ym, .22, 2.6); light = mix(light, 1., g == 0 ? .26 : .16); vec3 L = E * light * tint;
    float corner = 1. - .30 * exp(-edge * s * slope * 7.) - .10 * exp(-edge * s * slope * 1.6); vec3 lit = al * L * corner; lit += L * gloss * pow(1. - clamp(slope, 0., 1.), 3.) * 2.; lit += ring * (.05 + al * .5) * E;
    float fine = dot(lin(cam), Y) / max(yh, .003); lit *= clamp(mix(1., fine, .16), .82, 1.12);                                                               // a trace of what the camera sees there: small shadows, a cable, the grain of the picture
    lit = lit / (1. + max(0., max(lit.r, max(lit.g, lit.b)) - .85) * .6); col = mix(cam, scr(lit), a);
  }
  // the surface one looks at: a faint net of half metres, so one sees that it was found, and where it ends
  if (uHeat > .002 && uHot > -.5 && int(uHot + .5) == g && (g > 0 || uHotWall < -.5 || int(uHotWall + .5) == k)) {
    float far = distance(W, uAim), f = exp(-far * far * .45); vec2 e = fwidth(q) * 1.3 + .003, n = abs(fract(q / .5 + .5) - .5) * .5, l = 1. - smoothstep(vec2(0.), e, n); float net = max(l.x, l.y), rim = 1. - smoothstep(0., uPix * 5., edge * .5), wave = exp(-abs(far - uTime * 2.2) * 5.) * smoothstep(1.8, .6, uTime);
    float h = uHeat * smoothstep(.3, .7, own) * (net * (.10 + .55 * f) + wave * .22 + .035 * f) + uHeat * rim * .7 * smoothstep(.3, .7, any); col = mix(col, vec3(1.), clamp(h, 0., .85));
  }
  if (uSplit > 0.) col = mix(vec3(1.), col, smoothstep(uCrop.x * uPix * .2, uCrop.x * uPix * .9, abs(sx - uSplit)));
  o = vec4(col, 1.);
}`
class Draw {
  gl: any
  canvas: any
  on!: number[][]
  rows!: any[]
  spread!: number[]
  goal!: number[][]
  walls!: number[]
  split!: number
  hot!: number
  hotWall!: number
  heat!: number
  since!: number
  aim!: number[]
  turned!: number[]
  scale!: number[]
  p!: {
    pan: { p: any; u: Record<string, any> }
    sharp: { p: any; u: Record<string, any> }
    light: { p: any; u: Record<string, any> }
    main: { p: any; u: Record<string, any> }
  }
  cam: any
  answer: any
  pan!: { t: any; f: any; w: any; h: any }[]
  light!: { t: any; f: any; w: any; h: any }[]
  mask!: { t: any; f: any; w: any; h: any } | null
  tiles: any
  patterns: any
  yarn!: ({ key: string; T: any } | null)[]
  ready!: boolean
  vw: any
  vh: any
  crop!: number[]
  stale!: boolean
  /** a new picture has to be drawn */
  need = false

  constructor(canvas) {
    const gl = (this.gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      powerPreference: 'high-performance',
    }))
    if (!gl) throw new Error('webgl2')
    this.canvas = canvas
    this.on = [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ]
    this.rows = new Array(9).fill(null)
    this.spread = [99, 99, 99]
    this.goal = [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ]
    this.walls = [1, 1, 1, 1]
    this.split = 0
    this.hot = -1
    this.hotWall = -1
    this.heat = 0
    this.since = 9
    this.aim = [0, 0, -2]
    this.turned = [0, 0, 0]
    this.scale = [1, 1, 1]
    const fin = F.glsl.replace(/uniform sampler2DArray uPattern;[^\n]*float gShade = 1\., gH = 0\.;/, '')
    this.p = {
      pan: this.program(PAN),
      sharp: this.program(SHARP),
      light: this.program(LIGHT),
      main: this.program(MAIN.replace('FINISH', () => fin)),
    }
    const b = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, b)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    this.cam = this.texture(gl.LINEAR)
    this.answer = this.texture(gl.LINEAR)
    this.pan = [0, 1].map(() => this.target(PW, PH, gl.LINEAR))
    for (const p of this.pan) {
      gl.bindTexture(gl.TEXTURE_2D, p.t)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT)
    }
    this.light = [0, 1, 2].map(() => this.target(64, 64, gl.LINEAR_MIPMAP_LINEAR))
    this.mask = null
    const T = (this.tiles = this.texture(gl.LINEAR_MIPMAP_LINEAR, gl.TEXTURE_2D_ARRAY, gl.REPEAT))
    gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 10, gl.SRGB8_ALPHA8, 512, 512, TILES.length)
    void T
    this.patterns = this.texture(gl.LINEAR_MIPMAP_LINEAR, gl.TEXTURE_2D_ARRAY, gl.REPEAT)
    gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 10, gl.SRGB8_ALPHA8, F.N, F.N, 4)
    this.yarn = [null, null, null, null]
    const x = gl.getExtension('EXT_texture_filter_anisotropic')
    if (x)
      for (const t of [this.tiles, this.patterns]) {
        gl.bindTexture(gl.TEXTURE_2D_ARRAY, t)
        gl.texParameterf(gl.TEXTURE_2D_ARRAY, x.TEXTURE_MAX_ANISOTROPY_EXT, 8)
      }
    this.forget()
  }
  program(frag) {
    const gl = this.gl,
      p = gl.createProgram()
    for (const [t, s] of [
      [gl.VERTEX_SHADER, VERT],
      [gl.FRAGMENT_SHADER, frag],
    ]) {
      const h = gl.createShader(t)
      gl.shaderSource(h, s)
      gl.compileShader(h)
      if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error('camera shader: ' + gl.getShaderInfoLog(h))
      gl.attachShader(p, h)
    }
    gl.bindAttribLocation(p, 0, 'p')
    gl.linkProgram(p)
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('camera shader: ' + gl.getProgramInfoLog(p))
    const u: Record<string, any> = {}
    for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) - 1; i >= 0; i--) {
      const n = gl.getActiveUniform(p, i).name
      u[n.replace('[0]', '')] = gl.getUniformLocation(p, n)
    }
    return { p, u }
  }
  texture(min, kind?, wrap?) {
    const gl = this.gl,
      t = gl.createTexture()
    kind = kind || gl.TEXTURE_2D
    gl.bindTexture(kind, t)
    gl.texParameteri(kind, gl.TEXTURE_MIN_FILTER, min)
    gl.texParameteri(kind, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    for (const w of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(kind, w, wrap || gl.CLAMP_TO_EDGE)
    return t
  }
  target(w, h, min) {
    const gl = this.gl,
      t = this.texture(min),
      f = gl.createFramebuffer()
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
    gl.bindFramebuffer(gl.FRAMEBUFFER, f)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0)
    return { t, f, w, h }
  }
  /** the small pictures of wood, cloth and so on */
  async load() {
    const gl = this.gl
    await Promise.all(
      TILES.map(async (n, i) => {
        const im = new Image()
        im.src = publicUrl(`assets/textures/${n}-512.webp`)
        await im.decode()
        gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.tiles)
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
        gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, 512, 512, 1, gl.RGBA, gl.UNSIGNED_BYTE, im)
      }),
    )
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.tiles)
    gl.generateMipmap(gl.TEXTURE_2D_ARRAY)
    this.ready = true
  }
  /** the end: the graphics memory goes back */
  dispose() {
    this.gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
  forget() {
    const gl = this.gl
    for (const p of this.pan) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, p.f)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
    }
  }
  /** g: 0 walls, 1 ceiling, 2 floor. c: { p, f, size } or null. at: the point it spreads from */
  lay(g, c, at) {
    this.rows[6 + g] = this.rows[3 + g]
    this.on[2][g] = this.on[1][g]
    this.on[1][g] = c ? 1 : 0
    if (c) this.rows[3 + g] = this.row(g, c)
    this.goal[g] = at || this.aim
    this.spread[g] = at ? 0 : 99
  }
  pin() {
    for (let g = 0; g < 3; g++) {
      this.rows[g] = this.rows[3 + g]
      this.on[0][g] = this.on[1][g]
    }
  }
  row(g, c) {
    const s = c.size || 1
    if (YARNS.has(c.p)) {
      const key = `${c.p} ${c.f} ${s}`
      let i: number = this.yarn.findIndex((y) => y && y.key === key)
      if (i < 0) {
        const used = this.rows.filter((r) => r && r.kind === 21).map((r) => r.a)
        i = [0, 1, 2, 3].find((k) => !used.includes(k)) ?? (this.rows[8] ? this.rows[8].a : 3)
        const gl = this.gl,
          out = new Uint8Array(F.N * F.N * 4),
          T = F.weave(out, 0, c.p, c.f, s)
        gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.patterns)
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
        gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, F.N, F.N, 1, gl.RGBA, gl.UNSIGNED_BYTE, out)
        gl.generateMipmap(gl.TEXTURE_2D_ARRAY)
        this.yarn[i] = { key, T }
      }
      return { c: [0.95, 0.95, 0.95], tile: -1, rough: 1, spec: 0, kind: 21, keep: 0, a: i, b: this.yarn[i]!.T }
    }
    if (c.p === 'felt-baffle') return { ...F.row('felt-baffle', c.f, 0), kind: 31 }
    return F.row(c.p, c.f, 0)
  }
  /** the size of the canvas and of the camera picture. The picture fills the canvas, what is too much is cut off at the sides */
  size(w, h, vw, vh) {
    this.canvas.width = w
    this.canvas.height = h
    this.vw = vw
    this.vh = vh
    const a = w / h,
      b = vw / vh
    this.crop = a > b ? [1, b / a] : [a / b, 1]
    const l = 480 / Math.max(vw, vh),
      mw = Math.max(2, Math.round(vw * l)),
      mh = Math.max(2, Math.round(vh * l))
    if (!this.mask || this.mask!.w !== mw || this.mask!.h !== mh) {
      if (this.mask) {
        this.gl.deleteTexture(this.mask!.t)
        this.gl.deleteFramebuffer(this.mask!.f)
      }
      this.mask = this.target(mw, mh, this.gl.LINEAR)
    }
  }
  /** a place of the canvas as a place of the camera picture, both 0 to 1 */
  under(x, y) {
    return [(x - 0.5) * this.crop[0] + 0.5, (y - 0.5) * this.crop[1] + 0.5]
  }
  bind(i, t, kind?) {
    const gl = this.gl
    gl.activeTexture(gl.TEXTURE0 + i)
    gl.bindTexture(kind || gl.TEXTURE_2D, t)
  }
  into(p, f, w, h) {
    const gl = this.gl
    gl.useProgram(p.p)
    gl.bindFramebuffer(gl.FRAMEBUFFER, f)
    gl.viewport(0, 0, w, h)
  }
  common(p, R, k) {
    const gl = this.gl
    gl.uniformMatrix3fv(p.u.uR, true, R)
    gl.uniform2f(p.u.uK, k[0], k[1])
  }
  /** the answer of the network joins the ones before it. a: See.answer */
  learn(a, k, gain) {
    const gl = this.gl,
      [old, now] = this.pan,
      p = this.p.pan
    this.bind(0, old.t)
    this.bind(1, this.answer)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, a.w, a.h, 0, gl.RGB, gl.UNSIGNED_BYTE, a.p)
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4)
    this.into(p, now.f, PW, PH)
    this.common(p, a.R, k)
    gl.uniform1i(p.u.uOld, 0)
    gl.uniform1i(p.u.uNew, 1)
    gl.uniform1f(p.u.uGain, gain)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    this.pan.reverse()
  }
  /** one picture. source: the video or the photo, see: the room (engine/ar/see.ts), fresh: whether the source has a new picture */
  draw(source, see, dt, fresh) {
    const gl = this.gl,
      P = this.p,
      k = [see.w / 2 / see.f, see.h / 2 / see.f]
    this.bind(0, this.cam)
    if (fresh) {
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, source)
    }
    if (fresh || this.stale) {
      this.stale = false
      let p = P.sharp
      this.into(p, this.mask!.f, this.mask!.w, this.mask!.h)
      this.common(p, see.R, k)
      this.bind(0, this.cam)
      this.bind(1, this.pan[0].t)
      gl.uniform1i(p.u.uCam, 0)
      gl.uniform1i(p.u.uPan, 1)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      p = P.light
      for (let i = 0; i < 3; i++) {
        this.into(p, this.light[i].f, 64, 64)
        this.common(p, see.R, k)
        this.bind(0, this.cam)
        this.bind(1, this.mask!.t)
        gl.uniform1i(p.u.uCam, 0)
        gl.uniform1i(p.u.uMask, 1)
        gl.uniform3f(p.u.uOnly, +(i === 0), +(i === 1), +(i === 2))
        gl.drawArrays(gl.TRIANGLES, 0, 3)
        gl.bindTexture(gl.TEXTURE_2D, this.light[i].t)
        gl.generateMipmap(gl.TEXTURE_2D)
      }
    }
    const p = P.main,
      u = p.u,
      W = this.canvas.width,
      H = this.canvas.height
    this.into(p, null, W, H)
    this.common(p, see.R, k)
    this.bind(0, this.cam)
    this.bind(1, this.mask!.t)
    for (let i = 0; i < 3; i++) this.bind(2 + i, this.light[i].t)
    this.bind(5, this.tiles, gl.TEXTURE_2D_ARRAY)
    this.bind(6, this.patterns, gl.TEXTURE_2D_ARRAY)
    gl.uniform1i(u.uCam, 0)
    gl.uniform1i(u.uMask, 1)
    gl.uniform1iv(u.uLight, [2, 3, 4])
    gl.uniform1i(u.uTiles, 5)
    gl.uniform1i(u.uPattern, 6)
    this.since += dt
    for (let g = 0; g < 3; g++)
      if (this.spread[g] < 90) {
        this.spread[g] += dt * (1.2 + this.spread[g] * 3.2)
        if (this.spread[g] > 16) this.spread[g] = 99
      }
    const S = (i, n, d) => (this.rows[i] ? n(this.rows[i]) : d),
      A: any[] = [],
      B: any[] = [],
      D: any[] = []
    for (let i = 0; i < 9; i++) {
      A.push(...S(i, (r) => [...r.c, r.tile], [0, 0, 0, -1]))
      B.push(...S(i, (r) => [r.rough, r.spec, r.cloth || 0, r.kind], [1, 0, 0, 20]))
      D.push(...S(i, (r) => [0, r.a, r.b, r.keep], [0, 1, 1, 0]))
    }
    gl.uniform4fv(u.uPlane, see.planes().flat())
    gl.uniform4f(u.uCrop, this.crop[0], this.crop[1], 0, 0)
    gl.uniform3fv(u.uPlace, see.t)
    gl.uniform2f(u.uAxis, Math.cos(see.turn), Math.sin(see.turn))
    gl.uniform2fv(u.uBase, [0, see.floor, 0, 0, 0, 0])
    gl.uniform4fv(u.uA, A)
    gl.uniform4fv(u.uB, B)
    gl.uniform4fv(u.uD, D)
    gl.uniform3fv(u.uOn, this.on.flat())
    gl.uniform1fv(u.uWall, this.walls)
    gl.uniform3fv(u.uGoal, this.goal.flat())
    gl.uniform1fv(u.uSpread, this.spread)
    gl.uniform1fv(u.uScale, this.scale)
    gl.uniform1f(u.uSplit, this.split)
    gl.uniform1f(u.uTime, this.since)
    gl.uniform1f(u.uHot, this.hot)
    gl.uniform1f(u.uHotWall, this.hotWall)
    gl.uniform1f(u.uHeat, this.heat)
    gl.uniform3fv(u.uAim, this.aim)
    gl.uniform1f(u.uPix, (2 * k[0] * this.crop[0]) / W)
    gl.uniform1f(u.uBare, this.ready ? 0 : 1)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
}
export { Draw as ArDraw }
