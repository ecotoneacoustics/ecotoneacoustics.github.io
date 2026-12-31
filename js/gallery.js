/* Materials and partners on About Us: a panelled room with one lamp over every frame. While the section is scrolled the lamps come on one after the other, at the end
   the light along the side walls. Two pictures of the same room, lit and dark, and a small third one that says which lamp gives how much of the light at every place
   (gallery-lamps.webp: nine lamps in three pictures side by side), are put together in WebGL 2. Without it the lit room stands there. It draws only while a lamp changes. */
(function () {
  'use strict'
  const room = document.querySelector('.a-wall'), pic = room && room.querySelector('.a-wall-pic'); if (!pic || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (!('WebGL2RenderingContext' in window)) return; room.classList.add('long')
  const root = document.documentElement.dataset.root || '', stay = room.querySelector('.a-wall-stay'), n = 9, upright = matchMedia('(max-aspect-ratio: 9/10)')
  // when each lamp comes on, as a part of the way through the section: row after row; the ninth are the side walls
  const AT = [.0, .09, .18, .27, .38, .47, .56, .65, .78], now = new Float32Array(n), want = new Float32Array(n)
  let cv = null, gl = null, U = {}, raf = 0, last = 0, seen = false, ready = false, tex = [], ask = 0
  const VS = '#version 300 es\nin vec2 p; out vec2 v; void main () { v = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }'
  const FS = `#version 300 es
  precision highp float; in vec2 v; out vec4 o; uniform sampler2D uLit, uDark, uLamps; uniform float s[9];
  vec3 lin (vec3 c) { return pow(c, vec3(2.2)); }
  vec3 share (float k) { vec2 q = vec2((clamp(v.x, .002, .998) + k) / 3., v.y); return texture(uLamps, q).rgb; }
  vec3 glow (float x) { return x * mix(vec3(1., .56, .26), vec3(1.), smoothstep(0., .85, x)); }       // a lamp that is still cold gives redder light
  void main () {
    vec3 a = share(0.), b = share(1.), c = share(2.); float t = max(a.r + a.g + a.b + b.r + b.g + b.b + c.r + c.g + c.b, .001);
    vec3 k = (glow(s[0]) * a.r + glow(s[1]) * a.g + glow(s[2]) * a.b + glow(s[3]) * b.r + glow(s[4]) * b.g + glow(s[5]) * b.b + glow(s[6]) * c.r + glow(s[7]) * c.g + glow(s[8]) * c.b) / t;
    vec3 d = lin(texture(uDark, v).rgb), f = lin(texture(uLit, v).rgb); o = vec4(pow(max(d + (f - d) * k, 0.), vec3(1. / 2.2)), 1.);
  }`
  function make () {
    cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); gl = cv.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' }); if (!gl) return false
    const pr = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); gl.attachShader(pr, x) } gl.linkProgram(pr)
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(pr)); return false } gl.useProgram(pr)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const p = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0)
    ;['uLit', 'uDark', 'uLamps'].forEach((k, i) => gl.uniform1i(gl.getUniformLocation(pr, k), i)); U.s = gl.getUniformLocation(pr, 's'); cv.addEventListener('webglcontextlost', () => { cv.remove(); ready = false }); return true
  }
  const load = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => i.decode().catch(() => {}).then(() => ok(i)); i.onerror = no; i.src = src })
  async function pictures () {
    const id = ++ask, tall = upright.matches, base = root + 'assets/images/about/gallery' + (tall ? '-tall' : ''), px = pic.offsetWidth * Math.min(devicePixelRatio || 1, 2), m = px > (tall ? 760 : 1450) ? '' : '-m'
    const I = await Promise.all([base + m + '.webp', base + '-dark' + m + '.webp', base + '-lamps.webp'].map(load)); if (id !== ask || !gl) return
    tex.forEach(t => gl.deleteTexture(t)); tex = I.map((i, k) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, i); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); return t })
    cv.width = I[0].width; cv.height = I[0].height; gl.viewport(0, 0, cv.width, cv.height); ready = true; draw(); if (!cv.isConnected) { pic.append(cv); room.classList.add('live') } step()
  }
  function draw () { raf = 0; if (!ready) return; const t = performance.now(), dt = Math.min(.05, (t - last) / 1000); last = t; let more = false
    for (let i = 0; i < n; i++) { const d = want[i] - now[i]; if (Math.abs(d) > .002) { now[i] += d * (1 - Math.exp(-dt * (d > 0 ? 3.4 : 5))); more = true } else now[i] = want[i] }
    gl.uniform1fv(U.s, now); gl.drawArrays(gl.TRIANGLES, 0, 3); if (more && seen) raf = requestAnimationFrame(draw) }
  function step () {
    if (!seen) return; const r = room.getBoundingClientRect(), h = innerHeight, from = h * .42, way = r.height - h * .62, p = (from - r.top) / way; let moved = false                      // the first lamp comes on when the room is a good half in the picture
    for (let i = 0; i < n; i++) { const w = p >= AT[i] ? 1 : 0; if (w !== want[i]) { want[i] = w; moved = true } } room.dataset.lamps = want.reduce((a, b) => a + b, 0)
    stay.style.setProperty('--near', Math.min(1, Math.max(0, p)).toFixed(3)); if (moved && !raf) { last = performance.now(); raf = requestAnimationFrame(draw) }
  }
  let started = false; const back = () => { room.classList.add('live') }                                                // the lit picture stays
  new IntersectionObserver(([e]) => { if (e.isIntersecting && !started) { started = true; if (make()) pictures().catch(back); else back() } }, { rootMargin: '900px' }).observe(room)
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) { last = performance.now(); step(); if (!raf) raf = requestAnimationFrame(draw) } }).observe(room)
  addEventListener('scroll', step, { passive: true }); addEventListener('resize', step); upright.addEventListener('change', () => { if (started && gl) pictures().catch(() => {}) })
})()
