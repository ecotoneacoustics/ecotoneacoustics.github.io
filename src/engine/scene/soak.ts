/* What a wall panel does with sound, seen from close by while its layers are pulled apart (features/film/legend.ts). Fronts of sound come out of the room, go through the board and into the soft core.
   Every layer takes a part of them away, and nothing comes out at the back. A little is sent back by the board and gets lost in front of it.
   It is played once when the panel is opened, then it rests.
   Drawn as in scene/acoustics.ts: pieces of spheres around a loudspeaker that stands far away. An illustration of the principle, not a calculation. */

import * as THREE from 'three'
import { smoother, smooth } from '@/lib/math'
import type { Dict } from '@/engine/types'

// from: where the sound comes from, y: height of the sheet, half: half the width of the panel, wide: half the width of the sound in front of it, step: metres between two fronts, start: where they begin to be seen
const PLACES: Dict = {
  hall: { from: [21.6, 2.42, -4.035], half: 0.47, wide: 1.25, step: 0.26, start: 24.9, end: 28 },
  theatre: { from: [43.8, 1.0, -16.62], half: 0.62, wide: 0.95, step: 0.19, start: 46.0, end: 48 },
}
/** seconds until the sound rests */
const LONG = 7
/* The sound is drawn as it would look on still water: a level sheet through the middle of the panel, with one bright line for every front */
export class Soak {
  o: any
  /** where the board, the core and the wall stand now */
  at?: number[]
  u!: { uLayer: { value: THREE.Vector3 }; uRun: { value: number }; uOn: { value: number } }
  mesh!: THREE.Mesh<
    THREE.BufferGeometry<THREE.NormalBufferAttributes, THREE.BufferGeometryEventMap>,
    THREE.RawShaderMaterial,
    THREE.Object3DEventMap
  >

  constructor(name) {
    const o = (this.o = PLACES[name]),
      g = new THREE.BufferGeometry(),
      x0 = o.start,
      x1 = o.end,
      z0 = o.from[2] - o.wide,
      z1 = o.from[2] + o.wide,
      y = o.from[1]
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(...o.from), 9)
    g.setAttribute(
      'position',
      new THREE.Float32BufferAttribute([x0, y, z0, x1, y, z0, x1, y, z1, x0, y, z0, x1, y, z1, x0, y, z1], 3),
    )
    this.u = { uLayer: { value: new THREE.Vector3() }, uRun: { value: 0 }, uOn: { value: 0 } }
    this.mesh = new THREE.Mesh(
      g,
      new THREE.RawShaderMaterial({
        glslVersion: THREE.GLSL3,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        forceSinglePass: true,
        blending: THREE.CustomBlending,
        blendEquation: THREE.AddEquation,
        blendSrc: THREE.OneFactor,
        blendDst: 203,
        uniforms: this.u, // 203: one minus the new color
        vertexShader:
          'precision highp float; uniform mat4 viewMatrix, projectionMatrix; in vec3 position; out vec3 vP; void main () { vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
        fragmentShader: `precision highp float; uniform vec3 uLayer; uniform float uRun, uOn; in vec3 vP; out vec4 o;
const vec2 S = vec2(${o.from[0].toFixed(3)}, ${o.from[2].toFixed(3)}); const float STEP = ${o.step.toFixed(3)}, HALF = ${o.half.toFixed(3)}, WIDE = ${o.wide.toFixed(3)}, START = ${o.start.toFixed(3)};
vec2 front(float r, float thin) { float s = r / STEP - uRun, d = abs(fract(s) - .5) * STEP, w = max(fwidth(r) * .9, thin); return vec2(exp(-d * d / (w * w)) * min(1., thin / w * 1.35), exp(-d / .06)); }      // the line, and the soft light around it
void main () {
  float x = vP.x, z = abs(vP.z - S.y), r = distance(vP.xz, S), a = smoothstep(START, START + 1.1, x); if (x > uLayer.z) discard;
  // the board lets most of it in, the soft core swallows it, behind the core there is hardly anything left
  float inside = smoothstep(uLayer.x - .005, uLayer.x + .01, x), core = clamp((x - uLayer.y + .012) / .085, 0., 1.), gone = 1. - smoothstep(uLayer.y + .07, mix(uLayer.y + .07, uLayer.z, .62), x);
  a *= mix(1., .80, inside) * mix(1., .20, core * core) * mix(1., gone, step(uLayer.y + .07, x)); a *= mix(smoothstep(WIDE, WIDE * .30, z), smoothstep(HALF, HALF * .72, z), inside);
  vec2 f = front(r, .0085); vec3 c = (vec3(1., .86, .64) * f.x * 1.15 + vec3(1., .62, .30) * f.y * .16) * a;
  // a little comes back from the board and gets lost in front of it
  float m = uLayer.x - x; if (m > 0.) { vec2 k = front(distance(vP.xz, vec2(2. * uLayer.x - S.x, S.y)), .007); c += vec3(.80, .84, .86) * (k.x * .42 + k.y * .04) * exp(-m * 2.1) * smoothstep(HALF * 1.25, HALF * .5, z) * smoothstep(0., .03, m); }
  c *= uOn; if (max(c.r, c.b) < .004) discard; o = vec4(min(c, vec3(.92)), 1.);
}`,
      }),
    )
    this.mesh.frustumCulled = false
    this.mesh.renderOrder = 9
    this.mesh.visible = false
    this.mesh.name = 'Soak'
  }
  private time = 0
  /** runs once and comes to rest softly. Returns whether the picture has to be drawn again */
  tick(dt) {
    if (this.time >= LONG) return false
    this.time = Math.min(LONG, this.time + dt)
    this.u.uRun.value = (1.15 * this.time * (1 - this.time / LONG / 2)) % 1
    return true
  }
  /** the panel is closed: the next time it is played from the beginning */
  rewind() {
    this.time = 0
  }
  /** on: how visible, a, b, c: where the board, the core and the wall stand now */
  set(on, a, b, c) {
    this.mesh.visible = on > 0.004
    this.u.uOn.value = on
    this.u.uLayer.value.set(a, b, c)
  }
}
/** the light in the joint of the double door, before it opens */
export class Seam {
  u!: { uSeam: { value: THREE.Vector3 } }
  mesh!: THREE.Mesh<
    THREE.BufferGeometry<THREE.NormalBufferAttributes, THREE.BufferGeometryEventMap>,
    THREE.RawShaderMaterial,
    THREE.Object3DEventMap
  >

  constructor() {
    const g = new THREE.BufferGeometry()
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(27.74, 1.78, -8.58), 4)
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1], 2))
    this.u = { uSeam: { value: new THREE.Vector3() } }
    this.mesh = new THREE.Mesh(
      g,
      new THREE.RawShaderMaterial({
        glslVersion: THREE.GLSL3,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.CustomBlending,
        blendEquation: THREE.AddEquation,
        blendSrc: THREE.OneFactor,
        blendDst: 203,
        uniforms: this.u,
        vertexShader:
          'precision highp float; uniform mat4 viewMatrix, projectionMatrix; in vec2 position; out vec2 vAt; void main () { vAt = vec2(position.x * 2.6, position.y * 2.7); gl_Position = projectionMatrix * viewMatrix * vec4(27.74, 1.78 + vAt.y, -8.58 + vAt.x, 1.); }',
        fragmentShader: `precision highp float; uniform vec3 uSeam; in vec2 vAt; out vec4 o;
void main () {                                                                         // uSeam: how bright, half the way between the leaves, how long the line is already (0 to 1)
  float x = max(abs(vAt.x) - uSeam.y, 0.), y = max(abs(vAt.y) - 1.74 * uSeam.z, 0.), d = length(vec2(x, y * 1.4)), core = exp(-d * 95.) * (1. - smoothstep(.02, .25, uSeam.y)), halo = .30 * exp(-d * 7.5) + .13 * exp(-d * 2.1);
  float edge = smoothstep(2.6, 1.4, abs(vAt.x)) * smoothstep(2.7, 1.9, abs(vAt.y)); o = vec4((vec3(1., .86, .66) * core + vec3(1., .62, .30) * halo) * uSeam.x * edge * (vAt.y < -1.77 ? .35 : 1.), 1.);
}`,
      }),
    )
    this.mesh.frustumCulled = false
    this.mesh.renderOrder = 10
    this.mesh.visible = false
    this.mesh.name = 'Seam'
  }
  set(s) {
    const on = s.reel === 1 && s.hallOn ? s.seam : 0
    this.mesh.visible = on > 0.003
    const open = smoother(s.doors) * 0.955
    this.u.uSeam.value.set(on * (1 - smooth(s.doors * 1.15)) * 1.3, open, smooth(s.seam * 1.1))
  }
}
