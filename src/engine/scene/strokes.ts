/* Two thin layers of light: the construction drawing of the hall, and the soft glow around the light strips. */

import * as THREE from 'three'
import type { Uniforms } from '@/engine/types'
import { glsl } from '@/engine/materials/surfaces'

const GROUPS = ['floor', 'stage', 'walls', 'tiers', 'stairs', 'ceiling']
export class Drawing {
  u: any
  mesh!: THREE.Mesh<THREE.InstancedBufferGeometry, THREE.RawShaderMaterial, THREE.Object3DEventMap>

  constructor(lines) {
    const A: any[] = [],
      B: any[] = [],
      T: any[] = [],
      G: any[] = []
    for (const l of lines) {
      const len = [0]
      for (let i = 1; i < l.p.length; i++) len.push(len[i - 1] + Math.hypot(...l.p[i].map((v, k) => v - l.p[i - 1][k])))
      const L = len[len.length - 1] || 1
      for (let i = 1; i < l.p.length; i++) {
        A.push(...l.p[i - 1])
        B.push(...l.p[i])
        T.push(len[i - 1] / L, len[i] / L, l.t)
        G.push(GROUPS.indexOf(l.g))
      }
    }
    const g = new THREE.InstancedBufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0], 3))
    g.setIndex([0, 1, 2, 0, 2, 3])
    g.setAttribute('a', new THREE.InstancedBufferAttribute(new Float32Array(A), 3))
    g.setAttribute('b', new THREE.InstancedBufferAttribute(new Float32Array(B), 3))
    g.setAttribute('t', new THREE.InstancedBufferAttribute(new Float32Array(T), 3))
    g.setAttribute('g', new THREE.InstancedBufferAttribute(new Float32Array(G), 1))
    g.instanceCount = G.length
    this.u = {
      uSize: { value: new THREE.Vector2(1, 1) },
      uWidth: { value: 1.1 },
      uAlpha: { value: new Float32Array(6) },
      uDraw: { value: new Float32Array(6) },
      uColor: { value: new THREE.Vector3(0.95, 0.66, 0.38) },
      uClear: { value: 0 },
    }
    const m = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: this.u,
      vertexShader:
        glsl.HEAD +
        `in vec3 position, a, b, t; in float g; uniform mat4 viewMatrix, projectionMatrix; uniform vec2 uSize; uniform float uWidth, uAlpha[6], uDraw[6]; out float vT, vS, vA, vD, vZ;
void main() { vec4 p = projectionMatrix * viewMatrix * vec4(a, 1.), q = projectionMatrix * viewMatrix * vec4(b, 1.); float n = .06; int k = int(g + .5); vA = uAlpha[k];
  float ta = t.x, tb = t.y; if (p.w < n && q.w < n || vA <= .001) { gl_Position = vec4(2., 2., 2., 1.); return; } if (p.w < n) { float s = (n - p.w) / (q.w - p.w); p = mix(p, q, s); } if (q.w < n) { float s = (n - q.w) / (p.w - q.w); q = mix(q, p, s); }
  vec2 d = (q.xy / q.w - p.xy / p.w) * uSize; float l = length(d); d = l > 0. ? d / l : vec2(1., 0.); vec4 c = mix(p, q, position.x); c.xy += vec2(-d.y, d.x) * position.y * (uWidth + 1.) / uSize * c.w; c.z -= .0004 * c.w; vS = position.y * (uWidth + 1.); vT = mix(ta, tb, position.x); vD = clamp(uDraw[k] * 1.6 - t.z * .6, 0., 1.); vZ = c.w; gl_Position = c; }`,
      fragmentShader:
        glsl.HEAD +
        `in float vT, vS, vA, vD, vZ; uniform float uWidth, uClear; uniform vec2 uSize; uniform vec3 uColor; out vec4 o;
void main() { if (vT > vD) discard; float e = 1. - smoothstep(uWidth - .5, uWidth + .5, abs(vS)), tip = exp(-(vD - vT) * 26.) * step(vD, .999); o = vec4(uColor * (1. + 2.5 * tip) * e * vA * (1. - .45 * smoothstep(14., 40., vZ)) * mix(1., smoothstep(.26, .56, gl_FragCoord.x / uSize.x), uClear), 1.); }`,
    })
    this.mesh = new THREE.Mesh(g, m)
    this.mesh.frustumCulled = false
    this.mesh.renderOrder = 5
    this.mesh.name = 'Construction_Drawing'
  }
  set(group, alpha, draw) {
    const i = GROUPS.indexOf(group)
    this.u.uAlpha.value[i] = alpha
    this.u.uDraw.value[i] = draw
    let any = 0
    for (const a of this.u.uAlpha.value) any += a
    this.mesh.visible = any > 0.002
  }
}
export class Glow {
  u!: { uGain: { value: number }; uRing: { value: number } }
  mesh!: THREE.Mesh<
    THREE.BufferGeometry<THREE.NormalBufferAttributes, THREE.BufferGeometryEventMap>,
    THREE.RawShaderMaterial,
    THREE.Object3DEventMap
  >

  constructor(strips, own: Uniforms = {}, all: number | null = null) {
    const P: any[] = [],
      D: any[] = [],
      S: any[] = [],
      I: any[] = [],
      lampOf = (n) => (n.startsWith('Wave') ? 2 : n.startsWith('Stage') ? 3 : n.startsWith('Ring') ? 0 : 1)
    for (const s of strips) {
      const n = s.p.length,
        lamp = all === null ? lampOf(s.name) : all,
        base = P.length / 3
      const gain = s.name.startsWith('Wave')
        ? 1
        : s.name.startsWith('Stage')
          ? 0.55
          : s.name.startsWith('Ring')
            ? 0.1
            : 0.5
      for (let i = 0; i < n; i++) {
        const a = s.p[Math.max(i - 1, 0)],
          b = s.p[Math.min(i + 1, n - 1)],
          d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]],
          l = Math.hypot(...d) || 1
        for (const side of [-1, 1]) {
          P.push(...s.p[i])
          D.push(d[0] / l, d[1] / l, d[2] / l)
          S.push(side, s.w, lamp, gain * (n > 2 && (i === 0 || i === n - 1) ? 0 : 1))
        }
      }
      for (let i = 0; i < n - 1; i++) {
        const k = base + i * 2
        I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2)
      }
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3))
    g.setAttribute('dir', new THREE.Float32BufferAttribute(D, 3))
    g.setAttribute('s', new THREE.Float32BufferAttribute(S, 4))
    g.setIndex(I)
    this.u = Object.assign(glsl.shared(), { uGain: { value: 1 }, uRing: { value: 1 } }, own)
    const m = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: this.u,
      vertexShader:
        glsl.HEAD +
        glsl.COMMON +
        `in vec3 position, dir; in vec4 s; uniform mat4 viewMatrix, projectionMatrix; uniform float uRing; out float vS, vK; out vec3 vP;
void main() { vec3 e = normalize(uEye - position), r = normalize(cross(dir, e)); vec4 L = lampsAt(position); float k = s.z < .5 ? L.x : s.z < 1.5 ? L.y : s.z < 2.5 ? L.z : L.w; vK = k * s.w * (s.z < .5 ? uRing : 1.); if (uRun.w > .5) { float d = (s.z < .5 ? uRun.x : uRun.y) - dot(position.xz, uRunAt.xy) - uRunAt.z; vK *= max(.8 * smoothstep(15.2, 16.2, dot(position.xz, uRunAt.xy) + uRunAt.z), smoothstep(0., .5, d) * (1. + 1.4 * exp(-d * .8))); } vS = s.x; vec3 p = position + r * s.x * s.y + e * min(.06, distance(uEye, position) * .1); vP = p; gl_Position = vK < .002 ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(p, 1.); }`,
      fragmentShader:
        glsl.HEAD +
        glsl.COMMON +
        `in float vS, vK; in vec3 vP; uniform float uGain; out vec4 o;
void main() { float a = max(0., 1. - abs(vS)); a = a * a * (.30 + .70 * a * a); o = vec4(vec3(1., .60, .28) * a * vK * .42 * uGain * uFade * focusOf(vP) + (grain(gl_FragCoord.xy) - .5) / 255., 1.); }`,
    })
    this.mesh = new THREE.Mesh(g, m)
    this.mesh.frustumCulled = false
    this.mesh.renderOrder = 6
    this.mesh.name = 'Light_Strip_Glow'
  }
}
