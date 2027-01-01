/* Materials and partners on About Us: a panelled room with one lamp over every frame. When the section comes into view the lamps come on by themselves, one shortly
   after the other, at the end the light along the side walls; when it leaves the view they go out again. Two pictures of the same room, lit and dark, and a small third
   one that says which lamp gives how much of the light at every place (gallery-lamps.webp: nine lamps in three pictures side by side), are put together in WebGL 2.
   Without it the lit room fades up and down as a whole. It draws only while a lamp changes. */

import { $ } from '@/lib/dom'
import { publicUrl } from '@/lib/asset-url'
import type { Scope } from '@/lib/scope'

const n = 9
// when each lamp comes on, in seconds after the room has come into view: row after row; the ninth are the side walls. All go out in OFF seconds from the outside in
const ON = [0.15, 0.33, 0.51, 0.69, 0.9, 1.08, 1.26, 1.44, 1.75],
  OFF = [0.24, 0.16, 0.08, 0, 0.24, 0.16, 0.08, 0, 0.1],
  IN = 0.42,
  OUT = 0.24
const VS =
  '#version 300 es\nin vec2 p; out vec2 v; void main () { v = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }'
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

export function mountGalleryWall(scope: Scope): void {
  const room = $('.a-wall'),
    pic = room && $('.a-wall-pic', room)
  if (!pic || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  room.classList.add('lamps')
  const stay = $('.a-wall-stay', room),
    upright = matchMedia('(max-aspect-ratio: 9/10)')
  const now = new Float32Array(n),
    want = new Float32Array(n),
    U: Record<string, any> = {}
  let cv: HTMLCanvasElement | null = null,
    gl: any = null,
    raf = 0,
    last = 0,
    seen = false,
    lit = false,
    since = 0,
    ready = false,
    tex: any[] = [],
    ask = 0
  function make() {
    cv = document.createElement('canvas')
    cv.setAttribute('aria-hidden', 'true')
    gl = cv.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' })
    if (!gl) return false
    const pr = gl.createProgram()
    for (const [t, s] of [
      [gl.VERTEX_SHADER, VS],
      [gl.FRAGMENT_SHADER, FS],
    ]) {
      const x = gl.createShader(t)
      gl.shaderSource(x, s)
      gl.compileShader(x)
      gl.attachShader(pr, x)
    }
    gl.linkProgram(pr)
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(pr))
      return false
    }
    gl.useProgram(pr)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const p = gl.getAttribLocation(pr, 'p')
    gl.enableVertexAttribArray(p)
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0)
    ;['uLit', 'uDark', 'uLamps'].forEach((k, i) => gl.uniform1i(gl.getUniformLocation(pr, k), i))
    U.s = gl.getUniformLocation(pr, 's')
    scope.on(cv, 'webglcontextlost', () => {
      cv!.remove()
      ready = false
    })
    return true
  }
  const load = (src) =>
    new Promise((ok, no) => {
      const i = new Image()
      i.onload = () =>
        i
          .decode()
          .catch(() => {})
          .then(() => ok(i))
      i.onerror = no
      i.src = src
    })
  async function pictures() {
    const id = ++ask,
      tall = upright.matches,
      base = publicUrl('assets/images/about/gallery' + (tall ? '-tall' : '')),
      px = pic!.offsetWidth * Math.min(devicePixelRatio || 1, 2),
      m = px > (tall ? 760 : 1450) ? '' : '-m'
    const I: HTMLImageElement[] = await scope.hold<any>(
      Promise.all([base + m + '.webp', base + '-dark' + m + '.webp', base + '-lamps.webp'].map(load)),
    )
    if (id !== ask || !gl) return
    tex.forEach((t) => gl.deleteTexture(t))
    tex = I.map((i, k) => {
      const t = gl.createTexture()
      gl.activeTexture(gl.TEXTURE0 + k)
      gl.bindTexture(gl.TEXTURE_2D, t)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, i)
      for (const [a, b] of [
        [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
        [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
        [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
        [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
      ])
        gl.texParameteri(gl.TEXTURE_2D, a, b)
      return t
    })
    cv!.width = I[0].width
    cv!.height = I[0].height
    gl.viewport(0, 0, cv!.width, cv!.height)
    ready = true
    draw()
    if (!cv!.isConnected) {
      pic!.append(cv)
      room!.classList.add('live')
    }
    turn()
  }
  function draw() {
    raf = 0
    if (!ready) return
    const t = performance.now(),
      dt = Math.min(0.05, (t - last) / 1000),
      age = (t - since) / 1000
    last = t
    let more = false
    for (let i = 0; i < n; i++) {
      if (age < (lit ? ON : OFF)[i]) {
        if (want[i] !== (lit ? 1 : 0)) more = true
      } else want[i] = lit ? 1 : 0
      const d = want[i] - now[i]
      if (Math.abs(d) > 0.002) {
        now[i] += d * (1 - Math.exp(-dt * (d > 0 ? 2.6 : 4.2)))
        more = true
      } else now[i] = want[i]
    }
    gl.uniform1fv(U.s, now)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    room!.dataset.lamps = want.reduce((a, b) => a + b, 0)
    if (more && seen) raf = scope.frame(draw)
  }
  // on when IN of the screen is filled by the room, off when less than OUT is left of it: two values, so that the light does not flicker at the edge
  function turn(part?) {
    if (part !== undefined) {
      const on = lit ? part > OUT : part >= IN
      if (on !== lit) {
        lit = on
        since = performance.now()
        room!.classList.toggle('lit', lit)
      }
    }
    if (seen && ready && !raf) {
      last = performance.now()
      raf = scope.frame(draw)
    }
    if (!seen && ready) {
      now.fill(0)
      want.fill(0)
      gl.uniform1fv(U.s, now)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      room!.dataset.lamps = 0
    }
  }
  let started = false
  const back = () => {
    room.classList.add('plain')
  } // one picture, brighter and darker as a whole
  scope
    .watch(
      new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting && !started) {
            started = true
            if (make()) pictures().catch(back)
            else back()
          }
        },
        { rootMargin: '900px' },
      ),
    )
    .observe(room)
  scope
    .watch(
      new IntersectionObserver(
        (E) => {
          const e = E[E.length - 1]
          seen = e.isIntersecting
          turn(e.intersectionRect.height / Math.min(innerHeight, e.boundingClientRect.height || innerHeight))
        },
        { threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
      ),
    )
    .observe(stay)
  scope.on(upright, 'change', () => {
    if (started && gl) pictures().catch(() => {})
  })

  scope.end(() => {
    cancelAnimationFrame(raf)
    cv?.remove()
    room.classList.remove('lamps', 'live', 'lit', 'plain')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
  })
}
