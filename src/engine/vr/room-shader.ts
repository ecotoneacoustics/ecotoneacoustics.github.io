/* VR page: the shader of the surfaces. */

import { finish } from '@/engine/materials/finishes'
import { glsl } from '@/engine/materials/surfaces'

/** takes the shader of the website and lets every point look its material up by itself, so a new one can spread over the old one */
export function shaders() {
  const swap = (s, a, b) => {
    if (s.split(a).length !== 2) throw new Error('vr shader: ' + a.slice(0, 50))
    return s.split(a).join(b)
  }
  let v = glsl.PART_VERT,
    f = glsl.PART_FRAG
  v = swap(v, 'flat out vec4 vA, vB, vC; ', 'flat out int vM; ')
  v = swap(v, ' flat out vec2 vSoak;', '')
  v = swap(
    v,
    v.slice(v.indexOf('  vA = texelFetch'), v.indexOf('.xy;\n', v.indexOf('  vA = texelFetch')) + 5),
    '  vM = m;\n',
  )
  f = swap(f, 'flat in vec4 vA, vB, vC; ', 'flat in int vM; ')
  f = swap(f, ' flat in vec2 vSoak;', '\nuniform sampler2D uSurf, uSurfB; uniform vec4 uWipe; vec4 sA, sB, sC, sD;')
  f = f
    .replace(/\bvA\b/g, 'sA')
    .replace(/\bvB\b/g, 'sB')
    .replace(/\bvC\b/g, 'sC')
    .replace(/\bvSoak\b/g, 'sD')
  f = swap(f, 'float slot(vec2 q)', finish.glsl + '\nfloat slot(vec2 q)')
  f = swap(
    f,
    'void main() {\n  float edge = 0.;',
    `void main() {
  float edge = 0., sweep = 0.; bool fresh = false; ivec2 at = ivec2(0, vM); sA = texelFetch(uSurf, at, 0); sB = texelFetch(uSurf, at + ivec2(1, 0), 0); sC = texelFetch(uSurf, at + ivec2(2, 0), 0); sD = texelFetch(uSurf, at + ivec2(3, 0), 0);
  if (uWipe.w > 0.) { vec4 a = texelFetch(uSurfB, at, 0), b = texelFetch(uSurfB, at + ivec2(1, 0), 0), d = texelFetch(uSurfB, at + ivec2(3, 0), 0); if (a != sA || b != sB || d != sD) { float w = uWipe.w - distance(vP, uWipe.xyz) - .35 * texture(uTiles, vec3(vRest.xz * .21 + vRest.y * .13, 6.)).g - .10 * hash(dot(floor(vRest * 90.), vec3(1., 7.3, 3.1))); sweep = exp(-abs(w) * 7.); if (w > 0.) { sA = a; sB = b; sD = d; sC = texelFetch(uSurfB, at + ivec2(2, 0), 0); } } }`,
  )
  f = swap(f, 'vec3 albedo = sA.a < 0. ?', 'vec3 albedo = sB.w > 18.5 ? finish(n) : sA.a < 0. ?')
  f = swap(
    f,
    'if (close > 0. && sA.a > -.5) m =',
    'if (sB.w > 18.5) { if (gH != 0. && close > 0.) m = bumped(n, gH, close); } else if (close > 0. && sA.a > -.5) m =',
  )
  f = swap(f, 'if (sB.w > 9.5) { vec2 q', 'if (sB.w > 18.5) shade = gShade; else if (sB.w > 9.5) { vec2 q')
  f = swap(
    f,
    '    if (uWave.x > .002) c +=',
    '    if (abs(sD.x - uHot.x) < .5) c += (albedo * .9 + .035) * uHot.y; c += sweep * vec3(.16, .125, .085) * (.3 + albedo);\n    if (uWave.x > 9.) c +=',
  )
  f = swap(
    f,
    '  if (uRaw > .5) { o =',
    '  if (uRaw > 1.5) { o = vec4(sD.x / 255., 0., 0., 1.); return; }\n  if (uRaw > .5) { o =',
  )
  return [v, f]
}
