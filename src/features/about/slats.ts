/* The first screen of About Us: a wall of upright slats with three faces, as they stand in front of a big window or on a stage. Every face carries a strip of a
   picture; when all slats have turned, another room stands there. At the start the wall shows its bare oak. Own small WebGL 2 drawing: one prism, drawn once per slat.
   The upper ends of the slats follow a curve, so that the heading stands in the hollow. The same curve is in styles/pages/about.css (.slats img) for browsers without WebGL 2.
   It draws only while something moves. */

import { $ } from '@/lib/dom'
import { sharpness, exactSize } from '@/engine/core/device'
import { publicUrl } from '@/lib/asset-url'
import type { Scope } from '@/lib/scope'

export interface Shot {
  /** name of the photo in assets/images/projects */
  n: string
  title: string
  slug: string
  /** the part of the photo that always stays visible, 0 to 1 */
  at: number[]
}

const VS = `#version 300 es
  layout(location=0) in vec4 a;                                       // place on the slat: x -.5 to .5 across the face, y 0 to 1, z which face, w 1 for the lid
  uniform vec2 uSize; uniform float uN, uTop[64], uTurn[64];
  out vec2 vAt; out float vFace, vAcross, vI; out vec3 vN; out vec2 vWall;
  void main () {                                                       // w = 1: the dark wall behind the slats
    float w = uSize.x / uN, i = float(gl_InstanceID), t = uTurn[gl_InstanceID] + a.z * 2.0943951, r = w * .288675;
    float x = a.x * w * .986; vec3 p = vec3(x, 0., r); float c = cos(t), s = sin(t); p = vec3(c * p.x + s * p.z, 0., -s * p.x + c * p.z); vN = vec3(s, 0., c); if (a.w > .5) { p = vec3(a.x * w * 1.03, 0., -.6 * w); vN = vec3(0., 0., 1.); }
    float h = uTop[gl_InstanceID] * uSize.y; if (a.w > .5) h = min(h, uTop[max(gl_InstanceID - 1, 0)] * uSize.y) - 1.; vec2 at = vec2((i + .5) * w + p.x, a.y * h);
    float D = uSize.x * 1.5, k = D / (D - (p.z - r)); vec2 mid = vec2(uSize.x * .5, uSize.y * .36);       // a mild perspective, seen from the middle of the wall
    vec2 q = mid + (at - mid) * k; gl_Position = vec4(q / uSize * 2. - 1., -(p.z - r) / (w * 2.) * .5, 1.);
    vAt = vec2((i + .5 + a.x) / uN, a.y * uTop[gl_InstanceID]); vFace = a.z + a.w * 9.; vAcross = a.x; vI = i; vWall = at / uSize;
  }`
const FS = `#version 300 es
  precision highp float; in vec2 vAt; in float vFace, vAcross, vI; in vec3 vN; in vec2 vWall; out vec4 o;
  uniform sampler2D uA, uB, uOak; uniform vec4 uFitA, uFitB; uniform float uMax, uN; uniform vec2 uSize;
  vec3 lin (vec3 c) { return c * c; }
  void main () {
    if (vFace > 8.) { o = vec4(.055, .06, .066, 1.); return; }
    vec2 g = vec2(vAt.x, 1. - vAt.y / uMax); vec3 c;
    if (vFace < .5) c = lin(texture(uA, uFitA.xy + g * uFitA.zw).rgb); else if (vFace < 1.5) c = lin(texture(uB, uFitB.xy + g * uFitB.zw).rgb);
    else c = lin(texture(uOak, vec2((vAcross + .5) * .23 + fract(vI * .381) * .75, vAt.y * uSize.y / uSize.x * uN * .11 + fract(vI * .617))).rgb) * 1.05;
    vec3 L = normalize(vec3(-.42, 0., 1.)); float d = max(dot(vN, L), 0.) / .922, back = max(dot(vN, normalize(vec3(.8, 0., .5))), 0.);
    float e = .5 - abs(vAcross), edge = smoothstep(0., .035, e);                                     // the edges are a little rounded: darker at the very rim
    c *= (.17 + .83 * d + .07 * back * (1. - d)) * (.8 + .2 * edge); c += pow(max(dot(vN, normalize(vec3(-.21, 0., 1.))), 0.), 60.) * .012 * (1. - vN.z) * 20.;
    o = vec4(sqrt(c), 1.);
  }`

export function mountSlats(scope: Scope, shots: Shot[]): void {
  const box = $('.slats')
  if (!box) return
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches,
    img = $('img', box),
    bar = $('.slats-bar'),
    LIST = shots
  const cv = document.createElement('canvas'),
    gl = cv.getContext('webgl2', {
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
      powerPreference: 'low-power',
    })
  const bare = () => {
    box.classList.add('plain')
  }
  if (!gl) {
    bare()
    label(0)
    return
  }
  const sh = (t, s) => {
    const x = gl.createShader(t)!
    gl.shaderSource(x, s)
    gl.compileShader(x)
    if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x) ?? '')
    return x
  }
  const U: Record<string, any> = {}
  let pr
  try {
    pr = gl.createProgram()
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS))
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS))
    gl.linkProgram(pr)
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr) ?? '')
  } catch (e) {
    console.error(e)
    bare()
    label(0)
    return
  }
  gl.useProgram(pr)
  for (const n of ['uSize', 'uN', 'uTop', 'uTurn', 'uA', 'uB', 'uOak', 'uFitA', 'uFitB', 'uMax'])
    U[n] = gl.getUniformLocation(pr, n)
  const V: any[] = []
  for (let f = 0; f < 3; f++)
    for (const [x, y] of [
      [-0.5, 0],
      [0.5, 0],
      [0.5, 1],
      [-0.5, 0],
      [0.5, 1],
      [-0.5, 1],
    ])
      V.push(x, y, f, 0)
  for (const [x, y] of [
    [-0.5, 0],
    [0.5, 0],
    [0.5, 1],
    [-0.5, 0],
    [0.5, 1],
    [-0.5, 1],
  ])
    V.push(x, y, 0, 1)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(V), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0)
  gl.enable(gl.DEPTH_TEST)
  gl.enable(gl.CULL_FACE)
  const aniso = gl.getExtension('EXT_texture_filter_anisotropic')
  const T: Record<string, any> = {},
    want = (url, wrap?) =>
      T[url] ||
      (T[url] = new Promise((ok, no) => {
        const i = new Image()
        i.decoding = 'async'
        i.onload = () =>
          i
            .decode()
            .catch(() => {})
            .then(() => {
              const t = gl.createTexture()
              gl.bindTexture(gl.TEXTURE_2D, t)
              gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, i)
              gl.generateMipmap(gl.TEXTURE_2D)
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
              for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
                gl.texParameteri(gl.TEXTURE_2D, k, wrap ? gl.REPEAT : gl.CLAMP_TO_EDGE)
              if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4)
              ok({ t, r: i.width / i.height })
            })
        i.onerror = no
        i.src = url
      }))
  const top = new Float32Array(64),
    high = new Float32Array(64),
    turn = new Float32Array(64),
    lean = new Float32Array(64)
  let W = 1,
    H = 1,
    N = 20,
    most = 1,
    oak: any = null,
    A: any = null,
    B: any = null,
    now = 0,
    busy = false,
    start = 0,
    dir = 1,
    wood = true,
    raf = 0,
    seen = true,
    rise = 0,
    px = -9,
    clock = 0,
    last = 0
  const smooth = (a, b, x) => {
      x = Math.min(1, Math.max(0, (x - a) / (b - a)))
      return x * x * (3 - 2 * x)
    },
    ease = (x) => (x < 0.5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2)
  const shotUrl = (s) =>
    publicUrl(`assets/images/projects/${s.n}${W * Math.min(devicePixelRatio, 2) > 1250 ? '' : '-m'}.webp`)
  function size() {
    const d = sharpness(...exactSize(box))
    ;[W, H] = exactSize(box)
    cv.width = Math.round(W * d)
    cv.height = Math.round(H * d)
    gl!.viewport(0, 0, cv.width, cv.height)
    const tall = W < H * 0.95,
      s = getComputedStyle(box),
      lo = parseFloat(s.getPropertyValue('--low')) || 0.42,
      hi = parseFloat(s.getPropertyValue('--high')) || 0.88
    N = Math.max(8, Math.min(30, Math.round(W / (tall ? 42 : 58))))
    most = 0
    for (let i = 0; i < N; i++) {
      const u = (i + 0.5) / N
      top[i] = lo + (hi - lo) * smooth(tall ? 0.1 : 0.34, tall ? 1 : 0.86, u)
      most = Math.max(most, top[i])
    }
  }
  const fit = (s, r) => {
    const q = W / (H * most) / r
    const w = Math.min(1, q),
      h = Math.min(1, 1 / q)
    return [(1 - w) * s.at[0], (1 - h) * s.at[1], w, h]
  }
  function draw() {
    raf = 0
    const t = performance.now(),
      dt = Math.min(0.05, (t - last) / 1000 || 0.016)
    last = t
    let more = false
    for (let i = 0; i < N; i++) {
      let a = wood ? -4.1887902 : 0
      if (busy) {
        const u = (i + 0.5) / N,
          p = ease(Math.min(1, Math.max(0, ((t - start) / 1000 - (dir > 0 ? u : 1 - u) * 0.95) / 1.35)))
        a = wood ? -4.1887902 * (1 - p) : dir > 0 ? -2.0943951 * p : -2.0943951 * p
      }
      const x = ((i + 0.5) / N) * W - px,
        to = px < 0 || busy ? 0 : -Math.exp((-x * x) / (W * W * 0.0042)) * 0.3 * Math.tanh(x / (W * 0.03))
      lean[i] += (to - lean[i]) * Math.min(1, dt * 7)
      if (Math.abs(to - lean[i]) > 0.0008) more = true
      turn[i] = a + lean[i]
      const g = rise
        ? 1 - Math.pow(1 - Math.min(1, Math.max(0, ((t - rise) / 1000 - ((i + 0.5) / N) * 0.6) / 1)), 4)
        : 1
      high[i] = top[i] * g
      if (g < 1) more = true // at the start they grow up from the floor
    }
    if (busy && (t - start) / 1000 > 2.32) {
      busy = false
      wood = false
      if (B) {
        A = B
        B = null
      }
      for (let i = 0; i < N; i++) turn[i] = lean[i]
      more = true
      box!.dispatchEvent(new Event('stood'))
    }
    gl!.clearColor(0, 0, 0, 0)
    gl!.clear(gl!.COLOR_BUFFER_BIT | gl!.DEPTH_BUFFER_BIT)
    if (!A || !oak) return
    gl!.uniform2f(U.uSize, W, H)
    gl!.uniform1f(U.uN, N)
    gl!.uniform1f(U.uMax, most)
    gl!.uniform1fv(U.uTop, high)
    gl!.uniform1fv(U.uTurn, turn)
    const set = (n, u, x) => {
        gl!.activeTexture(gl!.TEXTURE0 + n)
        gl!.bindTexture(gl!.TEXTURE_2D, x.t)
        gl!.uniform1i(u, n)
      },
      b = B || A
    set(0, U.uA, A)
    set(1, U.uB, b)
    set(2, U.uOak, oak)
    gl!.uniform4fv(U.uFitA, fit(A.s, A.r))
    gl!.uniform4fv(U.uFitB, fit(b.s, b.r))
    gl!.drawArraysInstanced(gl!.TRIANGLES, 0, V.length / 4, N)
    if (more || busy) wake()
  }
  const wake = () => {
    if (!raf && seen) raf = scope.frame(draw)
  }
  function label(i) {
    if (!bar) return
    const a = $('a', bar),
      s = LIST[i]
    a!.textContent = s.title
    a!.href = publicUrl(`projects/${s.slug}/`)
    $('small', bar).textContent = `${i + 1} of ${LIST.length}`
  }
  async function to(i, d) {
    if (busy || wood) return
    i = (i + LIST.length) % LIST.length
    const s = LIST[i]
    busy = true
    start = 1e12
    try {
      const x = await want(shotUrl(s))
      B = { ...x, s }
      now = i
      dir = d
      start = calm ? -1e9 : performance.now()
      label(i)
      wake()
    } catch (e) {
      busy = false
    }
    again()
  }
  const again = () => {
    clearTimeout(clock)
    if (!calm)
      clock = scope.delay(() => {
        if (seen && !document.hidden && !(bar && bar.matches(':hover, :focus-within'))) to(now + 1, 1)
        else again()
      }, 7000)
  }
  if (bar) {
    scope.on($('.slats-next', bar), 'click', () => to(now + 1, 1))
    scope.on($('.slats-back', bar), 'click', () => to(now - 1, -1))
  }
  scope.size(box, () => {
    size()
    wake()
  })
  scope
    .watch(
      new IntersectionObserver(([e]) => {
        seen = e.isIntersecting
        if (seen) wake()
      }),
    )
    .observe(box)
  if (!calm && matchMedia('(hover: hover)').matches) {
    const p = box.parentElement
    scope.on(
      p,
      'pointermove',
      (e) => {
        px = e.clientX - box.getBoundingClientRect().left
        wake()
      },
      { passive: true },
    )
    scope.on(p, 'pointerleave', () => {
      px = -9
      wake()
    })
  }
  scope.on(cv, 'webglcontextlost', (e) => {
    e.preventDefault()
    cv.remove()
    bare()
    clearTimeout(clock)
  })
  cv.setAttribute('role', 'img')
  cv.setAttribute('aria-label', img!.alt)
  size()
  label(0)
  // while the logo is still forming nothing happens here: the slats come up when the screen opens (features/opening/opening.ts)
  const html = document.documentElement,
    shown = html.classList.contains('forming')
      ? new Promise<void>((ok) => {
          const m = scope.watch(
            new MutationObserver(() => {
              if (html.classList.contains('formed') || !html.classList.contains('forming')) {
                m.disconnect()
                scope.delay(ok, 420)
              }
            }),
          )
          m.observe(html, { attributes: true, attributeFilter: ['class'] })
        })
      : Promise.resolve()
  Promise.all([want(publicUrl('assets/images/about/slat-oak.webp'), true), want(shotUrl(LIST[0]))])
    .then(async ([o, a]) => {
      await scope.hold(shown)
      oak = o
      A = { ...a, s: LIST[0] }
      box.append(cv)
      box.classList.add('live')
      if (calm) {
        wood = false
        wake()
        return
      }
      rise = performance.now()
      wake()
      scope.delay(() => {
        busy = true
        dir = 1
        start = performance.now()
        wake()
        again()
      }, 1250)
    })
    .catch((e) => {
      console.error(e)
      bare()
    })

  scope.end(() => {
    cancelAnimationFrame(raf)
    cv.remove()
    box.classList.remove('live', 'plain')
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  })
}
