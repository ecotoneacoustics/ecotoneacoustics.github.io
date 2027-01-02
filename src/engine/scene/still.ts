/* The comparison of the bare hall with the finished one. There the hall stands still and only the sound moves, and to draw the whole hall again for every picture of the waves costs ten times as much as the waves.
   So the hall is drawn once into a picture of its own, with the distance of every point. For each picture on the screen that one is laid down again, and only the waves are drawn in front of it and behind things, as if the hall were there.
   The lines of light where a front runs over seats, walls and ceiling are worked out here too, for the points that are seen (sound() in engine/materials/surfaces.ts).
   As soon as anything else changes (the scroll bar, the line between the two halves, the size), the hall is drawn anew (film/stage.ts). */

import * as THREE from 'three'
import { uniforms as U, glsl } from '@/engine/materials/surfaces'

const VERT =
  glsl.HEAD +
  `in vec3 position; out vec2 vAt; void main() { vAt = position.xy; gl_Position = vec4(position.xy, 0., 1.); }`
/* uBack: from the screen back into the hall. The lines make what is there brighter, so they keep the colour of the wood, the cloth and the concrete */
const FRAG =
  glsl.HEAD +
  `float hash(float n) { return fract(sin(n * 91.345) * 47453.5453); }` +
  glsl.SOUNDS +
  `
in vec2 vAt; out vec4 o; uniform sampler2D uHall, uFar; uniform mat4 uBack;
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy); float z = texelFetch(uFar, at, 0).r; vec3 c = texelFetch(uHall, at, 0).rgb; gl_FragDepth = z;
  vec4 h = uBack * vec4(vAt, z * 2. - 1., 1.); vec3 p = h.xyz / h.w, n = cross(dFdx(p), dFdy(p)); n /= max(length(n), 1e-9);
  if (uWave.x > .002 && z < 1.) c = (c + .012) * pow(1. + 4.2 * sound(p, n, .45 * uWaveMix.x, 0., 0., uMouths.x), vec3(.5)) - .012;
  o = vec4(c, 1.);
}`

export class Still {
  /** what is drawn in front of the finished picture: this picture itself, and the waves */
  readonly front = new THREE.Scene()
  private target: THREE.WebGLRenderTarget | null = null
  private own = {
    uHall: { value: null as THREE.Texture | null },
    uFar: { value: null as THREE.Texture | null },
    uBack: { value: new THREE.Matrix4() },
  }

  constructor(waves: THREE.Object3D[]) {
    const { uWave, uWaveMix, uMouths, uMouth, uMouthLook, uMouthSide, uMouthUp } = U
    const sheet = new THREE.Mesh(
      new THREE.BufferGeometry().setAttribute(
        'position',
        new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3),
      ),
      new THREE.RawShaderMaterial({
        glslVersion: THREE.GLSL3,
        vertexShader: VERT,
        fragmentShader: FRAG,
        uniforms: { ...this.own, uWave, uWaveMix, uMouths, uMouth, uMouthLook, uMouthSide, uMouthUp },
        depthFunc: THREE.AlwaysDepth,
      }),
    )
    sheet.frustumCulled = false
    sheet.renderOrder = -1
    this.front.add(sheet, ...waves)
  }
  /** is there a picture of this size? */
  has(w: number, h: number): boolean {
    return this.target?.width === w && this.target.height === h
  }
  /** the picture into which the hall is drawn, in points of the screen */
  get(w: number, h: number, smooth: boolean): THREE.WebGLRenderTarget {
    if (!this.has(w, h)) {
      this.drop()
      const t = (this.target = new THREE.WebGLRenderTarget(w, h, {
        samples: smooth ? 4 : 0,
        minFilter: THREE.NearestFilter,
        magFilter: THREE.NearestFilter,
        depthTexture: new THREE.DepthTexture(w, h, THREE.UnsignedIntType),
      }))
      this.own.uHall.value = t.texture
      this.own.uFar.value = t.depthTexture
    }
    return this.target!
  }
  /** the comparison is over: its memory is free again */
  drop(): void {
    if (!this.target) return
    this.target.depthTexture?.dispose()
    this.target.dispose()
    this.target = null
  }
  /** how the camera stands now */
  from(c: THREE.Camera): void {
    this.own.uBack.value.copy(c.matrixWorld).multiply(c.projectionMatrixInverse)
  }
}
