/* The comparison of the bare hall with the finished one. There the hall stands still and only the sound moves, and to draw the whole hall again for every picture of the waves costs ten times as much as the waves.
   So the hall is drawn once into a picture of its own, with the distance of every point. For each picture on the screen that one is laid down again, and only the waves are drawn in front of it and behind things, as if the hall were there.
   The lines of light where a front runs over seats, walls and ceiling are worked out here too, for the points that are seen (sound() in engine/materials/surfaces.ts).
   Where the halves stand side by side, both look from the same place in the same direction and each shows only a part. So the bare and the finished hall are drawn once for the whole window,
   and when the line between them moves, or the page is scrolled, each half shows another part of its picture. On upright screens the halves change their scale instead: there the hall is drawn anew while the line moves.
   As soon as the hall itself changes (the camera, the lamps, the size), it is drawn again (film/stage.ts). */

import * as THREE from 'three'
import { uniforms as U, glsl } from '@/engine/materials/surfaces'

const VERT =
  glsl.HEAD +
  `in vec3 position; out vec2 vAt; void main() { vAt = position.xy; gl_Position = vec4(position.xy, 0., 1.); }`
/* uBack: from the screen back into the hall. The lines make what is there brighter, so they keep the colour of the wood, the cloth and the concrete. By how much is kept in the fourth number of the picture (answer() in engine/materials/surfaces.ts): a lot where little light falls, less where a lamp shines. In the shade wood is deep red, in the light it is golden, so the lines never turn redder than that */
/** uShift: from a point of the screen to the same point of the kept picture */
const FRAG =
  glsl.HEAD +
  `float hash(float n) { return fract(sin(n * 91.345) * 47453.5453); }` +
  glsl.SOUNDS +
  `
in vec2 vAt; out vec4 o; uniform sampler2D uHall, uFar; uniform mat4 uBack; uniform ivec2 uShift;
vec3 place(ivec2 by) { ivec2 at = clamp(ivec2(gl_FragCoord.xy) + uShift + by, ivec2(0), textureSize(uFar, 0) - 1); vec4 h = uBack * vec4(vAt + vec2(by) * vec2(dFdx(vAt.x), dFdy(vAt.y)), texelFetch(uFar, at, 0).r * 2. - 1., 1.); return h.xyz / h.w; }
vec3 along(vec3 p, ivec2 by) { vec3 a = p - place(-by), b = place(by) - p; return dot(a, a) < dot(b, b) ? a : b; }      // to the neighbour that lies on the same thing, not to the one behind its edge
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy) + uShift; float z = texelFetch(uFar, at, 0).r; vec4 c = texelFetch(uHall, at, 0); gl_FragDepth = z;
  vec3 p = place(ivec2(0)), px = along(p, ivec2(1, 0)), py = along(p, ivec2(0, 1)), n = cross(px, py); n /= max(length(n), 1e-9);
  if (uWave.x > .002 && z < 1. && uWaveMix.x > .5) c.rgb = 1. - (1. - c.rgb) * (1. - vec3(.16, .48, 1.) * .95 * (1. - exp(-6. * sound(p, px, py, n, 1., 0., 0., uMouths.x).r)));      // in the finished hall the light of the sound is blue, also on orange wood
  else if (uWave.x > .002 && z < 1. && c.a < .999) {
    vec3 hit = sound(p, px, py, n, .25, 0., 0., uMouths.x); float back = clamp((hit.b / max(hit.r, 1e-4) - .32) / .48, 0., 1.);      // how much of it has come back
    vec3 more = (c.rgb + .012) * (pow(1. + 1.5 * (1. / max(c.a, .004) - 1.) * hit, vec3(.5)) - 1.); c.rgb += more.r * .8 * mix(vec3(1., .76, .46), vec3(1., .40, .06), back);
  }
  o = vec4(c.rgb, 1.);
}`

/** the same picture once more, with its distances */
const COPY =
  glsl.HEAD +
  `
uniform sampler2D uHall, uFar; out vec4 o;
void main() { ivec2 at = ivec2(gl_FragCoord.xy); o = texelFetch(uHall, at, 0); gl_FragDepth = texelFetch(uFar, at, 0).r; }`

const picture = (w: number, h: number, samples: number) =>
  new THREE.WebGLRenderTarget(w, h, {
    samples,
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
    depthTexture: new THREE.DepthTexture(w, h, THREE.UnsignedIntType),
  })
const EYE = new THREE.Camera()
/** a triangle that covers the screen */
const sheet = (fragmentShader: string, uniforms: Record<string, THREE.IUniform>) => {
  const m = new THREE.Mesh(
    new THREE.BufferGeometry().setAttribute(
      'position',
      new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3),
    ),
    new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: VERT,
      fragmentShader,
      uniforms,
      depthFunc: THREE.AlwaysDepth,
    }),
  )
  m.frustumCulled = false
  m.renderOrder = -1
  return m
}

export class Still {
  /** what is drawn in front of the finished picture: this picture itself, and the waves */
  readonly front = new THREE.Scene()
  /** puts a picture aside */
  readonly copy = new THREE.Scene()
  /** the picture drawn last, and the one before it, which the other half still shows. Only the first needs the memory for smooth edges */
  private target: THREE.WebGLRenderTarget | null = null
  private second: THREE.WebGLRenderTarget | null = null
  /** what each of them shows. Empty: nothing that can be used */
  private shown = ''
  private aside = ''
  private own = {
    uHall: { value: null as THREE.Texture | null },
    uFar: { value: null as THREE.Texture | null },
    uBack: { value: new THREE.Matrix4() },
    uShift: { value: new THREE.Vector2() },
  }

  constructor(waves: THREE.Object3D[]) {
    const { uWave, uWaveMix, uMouths, uMouth, uMouthLook, uMouthSide, uMouthUp } = U
    this.front.add(
      sheet(FRAG, { ...this.own, uWave, uWaveMix, uMouths, uMouth, uMouthLook, uMouthSide, uMouthUp }),
      ...waves,
    )
    this.copy.add(sheet(COPY, { uHall: this.own.uHall, uFar: this.own.uFar }))
  }
  /** is there a picture of this size? */
  has(w: number, h: number): boolean {
    return this.target?.width === w && this.target.height === h
  }
  /** the picture into which the hall is drawn, in points of the screen */
  get(w: number, h: number, smooth: boolean): THREE.WebGLRenderTarget {
    if (!this.has(w, h)) {
      this.drop()
      this.target = picture(w, h, smooth ? 4 : 0)
    }
    this.shown = ''
    return this.target!
  }
  /** makes sure that there is a picture of this view of the hall. other: what the other half shows, its picture stays */
  want(
    r: THREE.WebGLRenderer,
    view: string,
    other: string | undefined,
    w: number,
    h: number,
    smooth: boolean,
    draw: (t: THREE.WebGLRenderTarget) => void,
  ): void {
    if (this.has(w, h)) {
      if (view === this.shown || view === this.aside) return
      if (other && other === this.shown) {
        this.second ||= picture(w, h, 0)
        this.show(this.target!)
        r.setRenderTarget(this.second)
        r.render(this.copy, EYE)
        this.aside = other
      }
    }
    draw(this.get(w, h, smooth))
    this.shown = view
  }
  /** lays down the picture of this view, or the one drawn last. shift: how many points further to the right it is read */
  lay(view = '', shift = 0): void {
    this.show(view && view === this.aside && view !== this.shown ? this.second! : this.target!)
    this.own.uShift.value.set(shift, 0)
  }
  private show(t: THREE.WebGLRenderTarget): void {
    this.own.uHall.value = t.texture
    this.own.uFar.value = t.depthTexture
  }
  /** the hall has changed: what is kept does not count any more */
  forget(): void {
    this.shown = this.aside = ''
  }
  /** the comparison is over: its memory is free again */
  drop(): void {
    for (const t of [this.target, this.second]) {
      t?.depthTexture?.dispose()
      t?.dispose()
    }
    this.target = this.second = null
    this.forget()
  }
  /** how the camera stands now */
  from(c: THREE.Camera): void {
    this.own.uBack.value.copy(c.matrixWorld).multiply(c.projectionMatrixInverse)
  }
}
