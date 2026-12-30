/* The carpet that is taken up and laid, in the section "Quiet starts at your feet" of the landing page.
   One sheet of 5.2 by 3.3 m with a pile on top and a woven back. What does not lie flat is wound up: every turn of the roll
   lies on the one below it, so the roll gets thinner as the sheet runs off it, and it turns exactly as fast as it moves.
   The room behind it is a picture (assets/images/carpets/room), rendered from the same place. The light on the floor is measured in
   that scene (assets/carpet/sun.webp and sky.png), so the sun through the windows falls on the carpet, on the roll and into its shadow.
     const roll = await ECO.laid(canvas, { root, tall })     a small WebGL2 drawing of its own, null where there is none
     roll.wear(0|1, name)  loads a design        roll.at = metres that lie flat, less than 0: rolled up and on its way out
     roll.draw()           draws once            roll.free()  gives the memory back */
(function () {
  'use strict'
  const ECO = window.ECO = window.ECO || {}
  const L = 5.2, W = 3.3, TURN = .0172, THICK = .0152, CORE = .05, SEG = 440
  const VIEWS = { wide: { eye: [.55, -3.6, 2.8], at: [2.75, 1, .18], lens: 26, ar: .5625, out: -1.75 }, tall: { eye: [-3, -.9, 3.25], at: [1.5, 1.5, .1], lens: 38, ar: 1.9, out: -2.9 } }
  const LOOP = { arcs: 0, velour: 0, facet: 0 }                                    // the other designs are loops
  // the light, in the numbers of the rendered room
  const LIGHT = `
    uniform sampler2D uSun, uSky; uniform float uBulk; uniform vec4 uRoll;                              // roll: where it stands, its radius, 1 if there is one, the length that lies flat
    const vec3 S = vec3(-.80064, -.33026, .5004), SUN = vec3(1.0397, .8386, .6055), SKY = vec3(.6252, .6887, .7489);
    const float LEN = ${L.toFixed(2)}, WIDE = ${W.toFixed(2)};
    vec2 spot(vec2 p) { return vec2((p.x + 2.4) / 10.8, (4.6 - p.y) / 9.2); }
    float sunAt(vec3 p) { vec2 q = p.xy - S.xy / S.z * p.z; return texture(uSun, spot(q)).r; }
    vec3 skyAt(vec2 p) { vec3 k = texture(uSky, spot(p)).rgb; return k * k * SKY; }
    // the shadow of the roll: how far the way to the sun passes from its axis
    float shade(vec3 p) {
      if (uRoll.z < .5) return 1.;
      vec2 d = normalize(S.xz), v = vec2(uRoll.x, uBulk) - p.xz; float along = dot(v, d), off = length(v - along * d), soft = .006 + .016 * max(along, 0.);
      if (along < 0.) return 1.;
      float y = p.y + S.y * along / length(S.xz), in_ = smoothstep(-soft, soft, y) * (1. - smoothstep(WIDE - soft, WIDE + soft, y));
      return 1. - (1. - smoothstep(uBulk - soft, uBulk + soft, off)) * in_;
    }
    // what the roll hides of the room, for something that lies on the floor
    float open(vec3 p) {
      if (uRoll.z < .5) return 1.;
      float x = p.x - uRoll.x, r = uBulk, d = abs(x), v = d * d / (d * d + r * r * 1.1), e = max(max(-p.y, p.y - WIDE), 0.); v = mix(v, 1., 1. - exp(-e * 2.4 / r));
      return x < 0. ? mix(1., v, .8) : v * (1. - .38 * exp(-d / (r * 2.6)) * exp(-e * 3. / r));
    }
    uniform float uTone[17];
    float tone1(float v) { float x = clamp((log2(max(v, 1e-6) * 1.46409 / .18) + 10.), 0., 15.999), f = fract(x); int i = int(x); return mix(uTone[i], uTone[i + 1], f); }
    vec3 tone(vec3 v) { return vec3(tone1(v.r), tone1(v.g), tone1(v.b)); }`
  const TONE = [0, .002, .006, .012, .024, .045, .08, .138, .227, .351, .5, .653, .784, .88, .942, .977, .995]
  const VERT = `#version 300 es
    precision highp float; precision highp int;
    layout(location = 0) in vec4 a;                                                // along the sheet 0..1 (below 0: the flat part), across 0..1, height 0..1, which face
    uniform mat4 uCam; uniform vec4 uCrop; uniform vec4 uWind;                     // roll: turn angle in all, inner radius, free length, extra turn of a roll that lies alone
    uniform vec4 uRoll; out vec3 vP, vN; out vec4 vS; flat out int vK; out float vA;
    const float T = ${TURN}, H = ${THICK}, LEN = ${L.toFixed(2)}, WIDE = ${W.toFixed(2)};
    void main() {
      float h = a.z * H, y = a.y * WIDE, s; vec3 p, n; vec2 t; float an = 0.;
      if (a.x < 0.) { s = uRoll.w * (a.x + 1.) * 1.; if (a.x < -.5) s = 0.; else s = max(uRoll.w, 0.); p = vec3(s, y, h); n = vec3(0, 0, 1); t = vec2(1, 0); }
      else {
        an = a.x * uWind.x; float R = uRoll.y, r = R - T * an / 6.2831853; s = max(uRoll.w, 0.) + (R * R - r * r) * 3.14159265 / T;
        float g = an + uWind.w; vec2 o = vec2(sin(g), -cos(g)); p = vec3(uRoll.x + (r - h) * o.x, y, R + (r - h) * o.y); n = vec3(-o.x, 0, -o.y); t = vec2(cos(g), sin(g));
      }
      int k = int(a.w + .5); vK = k; vA = an;
      vN = k == 0 ? n : k == 1 ? -n : k == 2 ? vec3(0, -1, 0) : k == 3 ? vec3(0, 1, 0) : k == 4 ? vec3(-t.x, 0, -t.y) : vec3(t.x, 0, t.y);
      vP = p; vS = vec4(s, y, a.z, uWind.x); gl_Position = uCam * vec4(p, 1); gl_Position.xy = gl_Position.xy * uCrop.xy + uCrop.zw * gl_Position.w; if (a.x < 0. && uRoll.w <= 0.) gl_Position = vec4(3, 3, 3, 1);
    }`
  const FRAG = `#version 300 es
    precision highp float; precision highp int; precision highp sampler2D;
    in vec3 vP, vN; in vec4 vS; flat in int vK; in float vA; out vec4 o;
    uniform sampler2D uPile, uTuft, uBack, uNap; uniform vec3 uEye; uniform float uLoose, uLoop;${LIGHT}
    void main() {
      vec3 n = normalize(vN), v = normalize(uEye - vP); vec2 m = vec2(vS.x / LEN, 1. - vS.y / WIDE); vec3 c; float ao = 1., lift = vP.z;
      bool wound = vA > 0.; float inside = vS.w - 6.2831853;
      vec3 pile = texture(uPile, vK == 2 ? vec2(m.x, .996) : vK == 3 ? vec2(m.x, .004) : m).rgb;
      float tuft = texture(uTuft, vec2(vS.x / .349, vS.y / .374)).r - .5;
      vec3 back = texture(uBack, vS.xy / .30).rgb;
      if (vK == 0) {                                                               // the pile
        c = pile * (.86 + mix(1.9, 1.5, uLoop) * tuft); float e = min(min(vS.x, LEN - vS.x), min(vS.y, WIDE - vS.y)); c *= mix(.42, 1., smoothstep(.013, .019, e));
        float nap = texture(uNap, vec2(m.x, vS.y / WIDE)).r - .50196; c *= max(1. + nap * mix(2.5, 1.35, uLoop), .5);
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
      if (uRoll.w > .01) { vec2 q = max(max(-vP.xy, vP.xy - vec2(min(uRoll.w, LEN), WIDE)), 0.); float e = length(q); d = 1. - .55 * exp(-e / .010) - .12 * exp(-e / .05); }
      vec3 was = tone(a * (SUN * sun + k)), is = tone(a * (SUN * sun * shade(vP) * mix(d, 1., .5) + k * open(vP) * d)); vec3 m = is / max(was, .004); float keep = min(m.r, min(m.g, m.b)); keep = min(keep, 1.);
      o = vec4(max(is - was * keep, 0.), 1. - keep);
    }`

  const sheet = () => {                                                            // faces: 0 pile, 1 back, 2 near edge, 3 far edge, 4 first end, 5 last end
    const v = [], f = [], xs = [-1, -.25]; for (let i = 0; i <= SEG; i++) xs.push(i / SEG)
    const strip = (pts) => { const n = v.length / 4; for (const x of xs) for (const [y, z, k] of pts) v.push(x, y, z, k); for (let i = 0; i < xs.length - 1; i++) { if (i === 1) continue; const a = n + i * 2; f.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) } }
    strip([[0, 1, 0], [1, 1, 0]]); strip([[0, 0, 1], [1, 0, 1]]); strip([[0, 0, 2], [0, 1, 2]]); strip([[1, 0, 3], [1, 1, 3]])
    for (const [x, k] of [[-1, 4], [1, 5], [0, 4]]) { const n = v.length / 4; v.push(x, 0, 0, k, x, 1, 0, k, x, 0, 1, k, x, 1, 1, k); f.push(n, n + 1, n + 2, n + 1, n + 3, n + 2) }
    return { v: new Float32Array(v), f: new Uint16Array(f) }
  }
  const sub = (a, b) => a.map((x, i) => x - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (a) => { const l = Math.hypot(...a); return a.map(x => x / l) }, soft = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x) }

  ECO.laid = async (canvas, { root = '', tall = false } = {}) => {
    const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true, powerPreference: 'low-power' }); if (!gl) return null
    const view = VIEWS[tall ? 'tall' : 'wide'], offline = location.protocol === 'file:', V = '?v=' + document.documentElement.dataset.version; let gone = false
    // ---- files. A page opened by double click takes them from assets/offline.js, like the other 3D files
    const picture = async (name) => {
      const path = 'assets/carpet/' + name, m = new Image(); m.decoding = 'async'
      if (offline) { if (!window.ECO_FILES) await new Promise((ok, no) => document.head.appendChild(Object.assign(document.createElement('script'), { src: root + 'assets/offline.js', onload: ok, onerror: no }))); m.src = `data:image/${name.endsWith('png') ? 'png' : 'webp'};base64,` + window.ECO_FILES[path] } else m.src = root + path + V
      await m.decode(); return m
    }
    const more = gl.getExtension('EXT_texture_filter_anisotropic'), sharp = more ? Math.min(8, gl.getParameter(more.MAX_TEXTURE_MAX_ANISOTROPY_EXT)) : 1
    const texture = (unit_, src, { srgb = false, one = false, repeat = false, mip = true } = {}) => {
      const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit_); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE)
      if (one) gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, src); else gl.texImage2D(gl.TEXTURE_2D, 0, srgb ? gl.SRGB8_ALPHA8 : gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, src)
      const e = repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, e); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, e); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR)
      if (mip) { gl.generateMipmap(gl.TEXTURE_2D); if (more) gl.texParameterf(gl.TEXTURE_2D, more.TEXTURE_MAX_ANISOTROPY_EXT, sharp) } return t
    }
    const program = (vs, fs, units) => {
      const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); p[t] = h } gl.linkProgram(p)
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { if (!gl.isContextLost()) console.error('carpet', gl.getShaderInfoLog(p[gl.VERTEX_SHADER]), gl.getShaderInfoLog(p[gl.FRAGMENT_SHADER])); return null }
      const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n.replace('[0]', '')] = gl.getUniformLocation(p, n) } gl.useProgram(p); for (const k in units) if (u[k]) gl.uniform1i(u[k], units[k]); gl.uniform1fv(u.uTone, TONE); return { p, u }
    }
    const [sun, sky, back, cut, loop] = await Promise.all(['sun.webp', 'sky.png', 'back.webp', 'cut.webp', 'loop.webp'].map(picture)); if (gone) return null
    const units = { uSun: 0, uSky: 1, uBack: 2, uTuft: 3, uPile: 4, uNap: 5 }, body = program(VERT, FRAG, units), ground = program(FVERT, FFRAG, units); if (!body || !ground) return null
    texture(0, sun, { one: true, mip: false }); texture(1, sky, { mip: false }); texture(2, back, { srgb: true, repeat: true }); const tufts = [texture(3, cut, { one: true, repeat: true }), texture(3, loop, { one: true, repeat: true })]
    // ---- the pile that has been stroked: which way it leans, one number for every 12 mm
    const NX = 432, NY = 274, lean = new Float32Array(NX * NY), bytes = new Uint8Array(NX * NY).fill(128), hash = new Float32Array(256).map((_, i) => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x) })
    const nap = gl.createTexture(); gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, nap); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, NX, NY, 0, gl.RED, gl.UNSIGNED_BYTE, bytes); for (const [k, x] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, x)
    // ---- the shapes
    const S = sheet(), box = (data, target) => { const b = gl.createBuffer(); gl.bindBuffer(target, b); gl.bufferData(target, data, gl.STATIC_DRAW); return b }
    const va = gl.createVertexArray(); gl.bindVertexArray(va); box(S.v, gl.ARRAY_BUFFER); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); box(S.f, gl.ELEMENT_ARRAY_BUFFER)
    const vb = gl.createVertexArray(); gl.bindVertexArray(vb); box(new Float32Array([-6, -4.6, 8.4, -4.6, -6, 4.6, 8.4, 4.6]), gl.ARRAY_BUFFER); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null)
    // ---- the camera of the picture
    const f = unit(sub(view.at, view.eye)), r = unit(cross(f, [0, 0, 1])), up = cross(r, f), k = 2 * view.lens / 36, near = .4, far = 30, A = (far + near) / (near - far), B = 2 * far * near / (near - far), e = view.eye
    const row = (a, m) => [a[0] * m, a[1] * m, a[2] * m, -dot(a, e) * m], X = row(r, k), Y = row(up, k / view.ar), Z = row(f, 1), cam = new Float32Array(16); for (let i = 0; i < 4; i++) { cam[i * 4] = X[i]; cam[i * 4 + 1] = Y[i]; cam[i * 4 + 2] = -A * Z[i] + (i === 3 ? B : 0); cam[i * 4 + 3] = Z[i] }
    for (const g of [body, ground]) { gl.useProgram(g.p); gl.uniformMatrix4fv(g.u.uCam, false, cam) } gl.useProgram(body.p); gl.uniform3fv(body.u.uEye, e)

    const wear = [null, null], names = [null, null]; let crop = [1, 1, 0, 0], cw = 1, ch = 1
    const me = {
      gl, view, LEN: L, at: L, which: 0, loose: 0,
      /** the picture fills the stage like object-fit: cover, and is zoomed around a point of it */
      frame (w, h, dpr, zoom, ox, oy) {
        const pw = Math.round(w * dpr), ph = Math.round(h * dpr); if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph }
        const s = Math.max(w, h / view.ar), a = s / w * zoom, b = s * view.ar / h * zoom; crop = [a, b, (2 * ox - 1) * (1 - zoom), (1 - 2 * oy) * (1 - zoom)]; cw = w; ch = h
      },
      async wear (i, name) {
        if (names[i] === name && wear[i]) return true; const m = await picture(name + '.webp'); if (gone) return false; if (wear[i]) gl.deleteTexture(wear[i]); wear[i] = texture(4, m, { srgb: true }); names[i] = name; return true
      },
      name: (i) => names[i],
      /** where a point of the stage meets the carpet, in metres */
      hit (x, y) {
        const a = ((x / cw * 2 - 1) - crop[2]) / crop[0] / k, b = ((1 - y / ch * 2) - crop[3]) / crop[1] / (k / view.ar), d = [0, 1, 2].map(i => f[i] + r[i] * a + up[i] * b), t = (THICK - e[2]) / d[2]; if (!(t > 0)) return null
        const p = [e[0] + d[0] * t, e[1] + d[1] * t]; return p
      },
      /** a hand strokes the pile from p to q */
      stroke (p, q) {
        const dx = q[0] - p[0], dy = q[1] - p[1], d = Math.hypot(dx, dy); if (d < .004) return false; const ux = dx / d, uy = dy / d, R = .15, way = Math.max(-1, Math.min(1, (ux * .85 + uy * .55) * 1.5)), x0 = Math.max(0, Math.floor((Math.min(p[0], q[0]) - R) / L * NX)), x1 = Math.min(NX - 1, Math.ceil((Math.max(p[0], q[0]) + R) / L * NX)), y0 = Math.max(0, Math.floor((Math.min(p[1], q[1]) - R) / W * NY)), y1 = Math.min(NY - 1, Math.ceil((Math.max(p[1], q[1]) + R) / W * NY))
        for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) {
          const x = (i + .5) / NX * L - p[0], y = (j + .5) / NY * W - p[1], t = Math.max(0, Math.min(d, x * ux + y * uy)), gx = x - ux * t, gy = y - uy * t, o = Math.hypot(gx, gy); if (o >= R) continue
          const c = -x * uy + y * ux, h = hash[Math.floor((c + 1) * 130) & 255], w = Math.pow(1 - o / R, .7) * (.45 + .55 * h), n = j * NX + i; lean[n] += (way * 1.0 - lean[n]) * Math.min(1, w)
        }
        return true
      },
      /** the pile stands up again. Returns false once it does */
      rise (amount) { let any = 0; for (let i = 0; i < lean.length; i++) { const v = lean[i]; if (v) { const w = Math.abs(v) - amount; lean[i] = w <= 0 ? 0 : v < 0 ? -w : w; any = 1 } } return !!any },
      smooth () { lean.fill(0) },
      draw () {
        if (gone || gl.isContextLost()) return
        const at = me.at, flat = Math.max(0, Math.min(L, at)), left = L - flat, open = 1 - soft(left / .62), core = CORE + .95 * Math.pow(open, 1.6), R = Math.sqrt(core * core + TURN * left / Math.PI), turn = 2 * Math.PI / TURN * (R - core), alone = at < 0 ? -at / R : 0, there = left > .02 ? 1 : 0
        for (let i = 0; i < lean.length; i++) bytes[i] = 128 + lean[i] * 100; gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, nap); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, NX, NY, gl.RED, gl.UNSIGNED_BYTE, bytes)
        gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
        const shadow = open < .02 ? R : Math.min(R, .5 * core * (1 - Math.cos(Math.min(Math.PI, turn))) + .01), x = Math.min(at, L), set = (g) => { gl.useProgram(g.p); gl.uniform4fv(g.u.uCrop, crop) }
        set(ground); gl.uniform4f(ground.u.uRoll, x, shadow, there, flat); gl.uniform1f(ground.u.uBulk, shadow); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.bindVertexArray(vb); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
        if (!wear[me.which]) return
        set(body); gl.uniform4f(body.u.uRoll, x, R, there, flat); gl.uniform1f(body.u.uBulk, shadow); gl.uniform4f(body.u.uWind, turn, core, left, alone); gl.uniform1f(body.u.uLoose, open); const lp = LOOP[names[me.which].split('-')[0]] === undefined ? 1 : 0; gl.uniform1f(body.u.uLoop, lp)
        gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, tufts[lp]); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, wear[me.which]); gl.enable(gl.DEPTH_TEST); gl.bindVertexArray(va); gl.drawElements(gl.TRIANGLES, S.f.length, gl.UNSIGNED_SHORT, 0); gl.bindVertexArray(null)
      },
      free () { gone = true; const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext() }
    }
    return me
  }
})()
