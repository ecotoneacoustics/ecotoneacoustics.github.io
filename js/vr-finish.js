/* VR page, part 1: the materials one can choose. Every finish of content/products.json becomes one row of numbers for the shader.
   Wood, felt, cloth and woodwool come from small pictures, grooves, holes, tiles and boards are drawn in the shader at their real size,
   and a carpet is worked out tuft by tuft: 512 x 512 tufts, about one and a half metres, with its own colours and heights. */
(function () {
  'use strict'
  const lin = (h) => [1, 3, 5].map(i => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4) })
  const bytes = (h) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
  // ---------------------------------------------------------------- colours
  const WOOD = { oak: [0, [.500, .300, .146], .85], walnut: [2, [.130, .066, .036], .9], ash: [0, [.610, .490, .345], .6], graphite: [0, [.047, .050, .053], .7] }
  const CLOTH = { mist: ['#B5C5C2', '#84A3A4', '#D3DAD6'], sand: ['#CFC0A2', '#B09872', '#E0D6C0'], moss: ['#8C9B7C', '#667658', '#B9BDA4'], graphite: ['#565F64', '#3A4248', '#8D9294'] }
  const FELT = { mist: ['#8FA3A6', '#B9C4C2', '#DAD9D2'], moss: ['#6F7F68', '#A9B09A', '#D6D2C0'], ochre: ['#B98435', '#D8BE8C', '#E3DCCB'], graphite: ['#3B4348', '#6C7376', '#9AA0A0'], sage: ['#8FA39C', '#D9DAD3', '#6F857E'], sand: ['#CDBD9E', '#E6DECB', '#A98F69'] }
  const WOOL = { natural: '#C9B489', white: '#E2DFD6', grey: '#969A98', moss: '#7A8767' }
  const METAL = { white: '#E4E5E3', silver: '#A9AFB2', graphite: '#3A4045' }
  const YARN = { graphite: ['#2B3036', '#4A5259', '#6E777C', '#15181B'], petrol: ['#1F4A54', '#2F6D78', '#7FA3A3', '#12262C'], sand: ['#B9A88A', '#D8CBB2', '#8F7B5E', '#EFE7D8'], moss: ['#4B5B45', '#75836A', '#A9AF93', '#2C372B'], rust: ['#7C3324', '#A85A3C', '#D9A27C', '#3A1A17'], wine: ['#651C2E', '#8E3244', '#D39A8E', '#3A101C'], stone: ['#8E9190', '#B4B7B4', '#D8D8D2', '#5E6364'], navy: ['#1B2740', '#33466B', '#8093B0', '#0E1524'] }
  // things that are not on the Products page, but belong to a room: paint, and the cover of the seats
  const EXTRA = {
    paint: { name: 'Wall colour', finishes: [['chalk', 'Chalk', '#EDEBE5'], ['linen', 'Linen', '#DDD3BF'], ['mist', 'Mist', '#B5C5C2'], ['sage', 'Sage', '#8C9C8A'], ['petrol', 'Petrol', '#3F626A'], ['clay', 'Clay', '#B07C5E'], ['graphite', 'Graphite', '#3A4146'], ['night', 'Night', '#1B1E22']] },
    leather: { name: 'Seat cover', finishes: [['tan', 'Tan', '#6B4636'], ['black', 'Black', '#25262A'], ['sand', 'Sand', '#B9A182'], ['petrol', 'Petrol', '#2C515A'], ['wine', 'Wine', '#5E2430']] },
    seats: { name: 'Seat cloth', finishes: [['graphite', 'Graphite', '#50555B'], ['petrol', 'Petrol', '#2F6470'], ['wine', 'Wine', '#7A2B3C'], ['sand', 'Sand', '#B7A283'], ['navy', 'Navy', '#33466B']] }
  }
  /** one row for the shader. c: colour, tile: which picture (-1 none), kind: which way it is drawn, keep: how strong the picture shows, a, b: two numbers of its own */
  const row = (c, tile, rough, spec, kind, keep = 0, a = 0, b = 0, cloth = 0) => ({ c, tile, rough, spec, kind, keep, a, b, cloth })
  /** which: 0, 1, 2, when a room has the material in several shades */
  function finish (product, id, which = 0) {
    const wood = (kind, a, b) => { const [t, c, k] = WOOD[id]; return row(c, t, .44, .75, kind, k, a, b) }
    switch (product) {
      case 'paint': case 'leather': { const c = lin(EXTRA[product].finishes.find(f => f[0] === id)[2]); return product === 'paint' ? row(c, -1, .85, .2, 20) : row(c, -1, .44, 1.7, 19) }
      case 'grooved-timber': return wood(22, .032, .0036)
      case 'perforated-timber': return wood(23, .016, .0032)
      case 'slatted-timber': return wood(29)
      case 'laminate-floor': { const r = wood(30, .195, 1.2); r.rough = .34; r.spec = 1.1; return r }
      case 'fabric-panel': return row(lin(CLOTH[id][which % 3]), 4, .95, .1, 28, .75, 0, 0, .3)
      case 'felt-panel': case 'felt-baffle': return row(lin(FELT[id][which % 3]), 7, .95, .1, 27, .34, 0, 0, .4)
      case 'woodwool-board': return row(lin(WOOL[id]), 5, .98, 0, 24, .8, .6, 1.2)
      case 'mineral-tile': return row([.79, .78, .745], 6, .92, .1, 25, 1, .6, .024)
      case 'metal-tile': return row(lin(METAL[id]), -1, id === 'white' ? .42 : .34, id === 'white' ? .8 : 1.7, 26, 0, .6, .0024)
      case 'perforated-gypsum': return row([.80, .785, .745], -1, .8, .2, 23, 0, .025, .006)
    }
  }
  // ---------------------------------------------------------------- carpets
  const N = 512, hash = (n) => { const s = Math.sin(n * 91.345) * 47453.5453; return s - Math.floor(s) }
  const dice = (seed) => { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
  const field = (nx, ny, seed) => { const r = dice(seed), F = new Float32Array(nx * ny).map(r); return (u, v) => { u *= nx; v *= ny; let i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); i %= nx; j %= ny; const i1 = (i + 1) % nx, j1 = (j + 1) % ny; return (F[j * nx + i] * (1 - a) + F[j * nx + i1] * a) * (1 - b) + (F[j1 * nx + i] * (1 - a) + F[j1 * nx + i1] * a) * b } }
  const fit = (step, want = 1.5) => Math.max(1, Math.round(want / step)) * step
  /** a design gives every tuft a colour (0 to 3) and a height (0 to 1). size: how large the pattern is, 1 as woven. Returns how many metres one tile covers */
  const DESIGNS = {
    linen: () => [1.5, (x, y, c, r, u) => [u < .46 ? 0 : u < .82 ? 1 : u < .96 ? 2 : 3, .5]],
    velour: () => [1.5, (x, y, c, r, u) => [u < .55 ? 0 : 1, .85]],
    strata: (size) => [1.5, (x, y, c, r, u) => { const w = Math.floor(c / Math.max(1, Math.round(size))), n = Math.max(3, Math.round(1.5 / ((.035 + .12 * hash(w * 7 + 13)) * size))), run = Math.floor((r / N + hash(w)) * n) % n, k = hash(w * 31 + run * 17 + 5); return [u < .06 ? 1 : k < .40 ? 0 : k < .66 ? 3 : k < .84 ? 1 : 2, .5] }],
    herring: (size) => { const p = .028 * size, s = p * .2572, T = fit(p * 2), m = T / Math.round(T / (2 * s)) / 2; return [T, (x, y, c, r, u) => { const q = Math.floor(x / p), d = q % 2 ? y - x : y + x, k = Math.floor(d / m) & 1; return [u < .12 ? 1 : k ? 2 : 0, k ? .62 : .42] }] },
    arcs: (size) => { const R = .058 * size, T = fit(2 * R); return [T, (x, y, c, r, u) => {
      let f = 0; const lay = Math.floor(y / (R * .5)); for (let k = -2; k < 4; k++) { const r0 = lay - k, ox = r0 & 1 ? R : 0, cx = Math.round((x - ox) / (2 * R)) * 2 * R + ox, d = Math.hypot(x - cx, y - r0 * R * .5); if (d < R) f = d / R }
      const q = f > .91 ? 2 : (f > .66 && f < .76) || (f > .40 && f < .50) ? 1 : f < .12 ? 2 : 0; return [q === 0 && u < .18 ? 3 : q, .7] }] },
    facet: (size) => { const p = .06 * size, T = fit(p); return [T, (x, y, c, r, u) => { const a = (x + y) / p, b = (x - y) / p + 99, fa = a - Math.floor(a), fb = b - Math.floor(b), low = Math.min(fa, 1 - fa, fb, 1 - fb) < .13; return low ? [3, .28] : [(Math.floor(a) + Math.floor(b)) & 1, .8] }] },
    drift: (size) => { const k = (m) => Math.max(3, Math.round(1.5 / (m * size))), A = field(k(.030), k(.0545), 4), B = field(k(.012), k(.0171), 5); return [1.5, (x, y, c, r, u) => { const f = A(x / 1.5, y / 1.5) * .6 + B(x / 1.5, y / 1.5) * .4 + .1 * (u - .5); return [f < .40 ? 3 : f < .52 ? 0 : f < .64 ? 1 : 2, Math.min(1, .2 + Math.max(0, (f - .3) * 1.7))] }] },
    grid: (size) => { const p = .05 * size, T = fit(p * 2); return [T, (x, y, c, r, u) => { const i = Math.floor(x / p), j = Math.floor(y / p), fx = x / p - i, fy = y / p - j, edge = Math.min(fx, 1 - fx, fy, 1 - fy) < .06; return edge ? [3, .3] : [u < .1 ? 2 : (i + j) & 1, .56] }] }
  }
  const patterned = { strata: 1, herring: 1, arcs: 1, facet: 1, drift: 1, grid: 1 }
  const ROOMY = { arcs: 2.5, grid: 2.2, facet: 2.3, herring: 1.7, drift: 1.6 }   // in a whole room a pattern is woven larger than on a sample
  /** writes one carpet into a layer of the picture, returns the metres it covers */
  function weave (out, at, design, way, size) {
    const [T, f] = DESIGNS[design]((size || 1) * (ROOMY[design] || 1)), C = YARN[way].map(bytes).map((c, i, a) => i === 2 && ROOMY[design] ? c.map((v, j) => Math.round(v * .62 + a[1][j] * .38)) : c), r = dice(11), d = T / N
    for (let j = 0, k = at; j < N; j++) for (let i = 0; i < N; i++, k += 4) { const [c, h] = f((i + .5) * d, (j + .5) * d, i, j, r()), q = C[c], tone = .90 + .20 * r(); out[k] = Math.min(255, q[0] * tone); out[k + 1] = Math.min(255, q[1] * tone); out[k + 2] = Math.min(255, q[2] * tone); out[k + 3] = h * 255 }
    return T
  }
  // ---------------------------------------------------------------- the shader: the one of the website, with these materials in it
  const FINISH = /* glsl */`
uniform sampler2DArray uPattern; uniform vec3 uStill; uniform vec2 uHot; uniform float uAlong; float gShade = 1., gH = 0.;
const vec3 OAK = vec3(.433, .184, .063), WALNUT = vec3(.0859, .0351, .0167);
vec2 metric(vec3 n) { return abs(n.y) > .6 ? vRest.xz : abs(n.x) > abs(n.z) ? vRest.zy : vRest.xy; }
float cut_(float x, float P, float w) { float f = max(fwidth(x), 1e-5), a = x - .5 * f, b = x + .5 * f; return (floor(b / P) * w + min(max(mod(b, P) - (P - w), 0.), w) - floor(a / P) * w - min(max(mod(a, P) - (P - w), 0.), w)) / f; }      // lines of width w every P metres, worked out for the whole width of a pixel, so they never flicker
vec3 timber(vec2 q, float keep) { vec3 t = texture(uTiles, vec3(q, sA.a)).rgb / (sA.a > 1. ? WALNUT : OAK); t = mix(vec3(dot(t, vec3(.4, .4, .2))), t, .45); gH = t.g * .0006; return sA.rgb * pow(t, vec3(keep)); }
float soft_(vec2 q, float size, float layer) { return texture(uTiles, vec3(q / size, layer)).g * 2.; }
vec3 finish(vec3 n) {
  float k = sB.w; vec2 q = metric(n);
  if (k < 19.5) return sA.rgb;
  if (k < 20.5) return abs(n.y) > .6 ? uStill : sA.rgb;
  if (k < 21.5) {                                                                       // carpet
    vec2 g = (uAlong > .5 ? q.yx : q) / sD.z; vec4 t = texture(uPattern, vec3(g, sD.y)); vec2 e = fwidth(g) * 512.; float px = max(e.x, e.y), near = smoothstep(1., .22, px); vec2 c = fract(g * 512.) - .5;
    float f = soft_(q, .25, 7.); gH = t.a * .0045 - dot(c, c) * .0022 * near; return t.rgb * mix(1., 1.16 - 1.25 * dot(c, c), near) * mix(1., f, .20) * (.74 + .40 * t.a);
  }
  if (k < 22.5) { vec3 w = timber(q / 1.2, sD.w); float l = cut_(q.x, sD.y, sD.z), hi = cut_(q.x + sD.z * .55, sD.y, sD.z * .35); gShade = 1. - .85 * l; return w * (1. - .88 * l) * (1. + .22 * hi); }      // grooves
  if (k < 23.5) { vec3 w = sA.a < 0. ? sA.rgb : timber(q / 1.2, sD.w); float lod, h = points(q, sD.y, sD.z, lod); float m = 3.63 * sD.z * sD.z / (sD.y * sD.y); h = mix(h, m, lod); gShade = 1. - h; return w * (1. - .93 * h); }        // holes
  if (k < 24.5) { float t = soft_(q, .30, 5.); gH = t * .0022; float j = max(cut_(q.x, sD.y, .004), cut_(q.y, sD.z, .004)); return sA.rgb * mix(1., t, sD.w) * (1. - .62 * j); }      // woodwool
  if (k < 25.5) {                                                                       // mineral tiles in a visible grid
    float t = soft_(q, .60, 6.); vec2 r = vec2(cut_(q.x, sD.y, sD.z), cut_(q.y, sD.y, sD.z)); float g = max(r.x, r.y), s = max(cut_(q.x + .007, sD.y, sD.z + .014), cut_(q.y + .007, sD.y, sD.z + .014)); return mix(sA.rgb * mix(1., t, sD.w) * (1. - .17 * clamp(s - g, 0., 1.)), vec3(.84, .835, .81), g);
  }
  if (k < 26.5) { float lod, h = points(q, .0052, .0013, lod); h = mix(h, .20, lod); vec2 i = abs(fract(q / sD.y) - .5) * sD.y; h *= step(max(i.x, i.y), sD.y * .5 - .014); float j = max(cut_(q.x, sD.y, sD.z), cut_(q.y, sD.y, sD.z)); gShade = 1. - .8 * h; return sA.rgb * (1. - .82 * h) * (1. - .75 * j); }        // metal tiles
  if (k < 27.5) { float t = soft_(q, .25, 7.); gH = t * .0004; return sA.rgb * mix(1., t, sD.w); }                                          // felt
  if (k < 28.5) { float t = texture(uTiles, vec3(q / .45, 4.)).g * 13.6; gH = t * .0005; return sA.rgb * mix(1., t, sD.w); }                      // cloth
  if (k < 29.5) return timber(vUv, sD.w);                                                                                                      // slats
  vec2 b = uAlong > .5 ? q.yx : q; float r = floor(b.x / sD.y); b.y += hash(r + 3.) * sD.z; float c = floor(b.y / sD.z), d = hash(r * 7.1 + c * 13.7); vec3 w = timber(vec2(b.x / 1.2 + d * 7., b.y / 1.2 + d * 3.), sD.w); float j = max(cut_(b.x, sD.y, .0016), cut_(b.y, sD.z, .0016)); gShade = 1. - .6 * j; return w * (.86 + .28 * d) * (1. - .7 * j);       // boards
}`
  /** takes the shader of the website and lets every point look its material up by itself, so a new one can spread over the old one */
  function shaders () {
    const swap = (s, a, b) => { if (s.split(a).length !== 2) throw new Error('vr shader: ' + a.slice(0, 50)); return s.split(a).join(b) }
    let v = KE.glsl.PART_VERT, f = KE.glsl.PART_FRAG
    v = swap(v, 'flat out vec4 vA, vB, vC; ', 'flat out int vM; '); v = swap(v, ' flat out vec2 vSoak;', ''); v = swap(v, v.slice(v.indexOf('  vA = texelFetch'), v.indexOf('.xy;\n', v.indexOf('  vA = texelFetch')) + 5), '  vM = m;\n')
    f = swap(f, 'flat in vec4 vA, vB, vC; ', 'flat in int vM; '); f = swap(f, ' flat in vec2 vSoak;', '\nuniform sampler2D uSurf, uSurfB; uniform vec4 uWipe; vec4 sA, sB, sC, sD;')
    f = f.replace(/\bvA\b/g, 'sA').replace(/\bvB\b/g, 'sB').replace(/\bvC\b/g, 'sC').replace(/\bvSoak\b/g, 'sD')
    f = swap(f, 'float slot(vec2 q)', FINISH + '\nfloat slot(vec2 q)')
    f = swap(f, 'void main() {\n  float edge = 0.;', `void main() {
  float edge = 0., sweep = 0.; bool fresh = false; ivec2 at = ivec2(0, vM); sA = texelFetch(uSurf, at, 0); sB = texelFetch(uSurf, at + ivec2(1, 0), 0); sC = texelFetch(uSurf, at + ivec2(2, 0), 0); sD = texelFetch(uSurf, at + ivec2(3, 0), 0);
  if (uWipe.w > 0.) { vec4 a = texelFetch(uSurfB, at, 0), b = texelFetch(uSurfB, at + ivec2(1, 0), 0), d = texelFetch(uSurfB, at + ivec2(3, 0), 0); if (a != sA || b != sB || d != sD) { float w = uWipe.w - distance(vP, uWipe.xyz) - .35 * texture(uTiles, vec3(vRest.xz * .21 + vRest.y * .13, 6.)).g - .10 * hash(dot(floor(vRest * 90.), vec3(1., 7.3, 3.1))); sweep = exp(-abs(w) * 7.); if (w > 0.) { sA = a; sB = b; sD = d; sC = texelFetch(uSurfB, at + ivec2(2, 0), 0); } } }`)
    f = swap(f, 'vec3 albedo = sA.a < 0. ?', 'vec3 albedo = sB.w > 18.5 ? finish(n) : sA.a < 0. ?')
    f = swap(f, 'if (close > 0. && sA.a > -.5) m =', 'if (sB.w > 18.5) { if (gH != 0. && close > 0.) m = bumped(n, gH, close); } else if (close > 0. && sA.a > -.5) m =')
    f = swap(f, 'if (sB.w > 9.5) { vec2 q', 'if (sB.w > 18.5) shade = gShade; else if (sB.w > 9.5) { vec2 q')
    f = swap(f, '    if (uWave.x > .002) c +=', '    if (abs(sD.x - uHot.x) < .5) c += (albedo * .9 + .035) * uHot.y; c += sweep * vec3(.16, .125, .085) * (.3 + albedo);\n    if (uWave.x > 9.) c +=')
    f = swap(f, '  if (uRaw > .5) { o =', '  if (uRaw > 1.5) { o = vec4(sD.x / 255., 0., 0., 1.); return; }\n  if (uRaw > .5) { o =')
    return [v, f]
  }
  KE.finish = { row: finish, weave, shaders, EXTRA, N, patterned, lin, glsl: FINISH }
})()
