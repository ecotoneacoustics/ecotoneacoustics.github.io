/* Pictures on their way to the graphics chip. */

import * as THREE from 'three'

/** a picture for the graphics chip, with its colours as they are in the file */
export const texture = (img, o: { mips?: boolean; repeat?: boolean } = {}) => {
  const t = new THREE.Texture(img)
  t.colorSpace = THREE.NoColorSpace
  t.flipY = false
  t.generateMipmaps = !!o.mips
  t.minFilter = o.mips ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter
  t.magFilter = THREE.LinearFilter
  if (o.repeat) t.wrapS = THREE.RepeatWrapping
  t.needsUpdate = true
  return t
}
/** the points of a picture, at any size */
export const pixels = (img, w = img.width, h = img.height) => {
  const c = self.OffscreenCanvas
    ? new OffscreenCanvas(w, h)
    : Object.assign(document.createElement('canvas'), { width: w, height: h })
  const x = c.getContext('2d', { willReadFrequently: true }) as
    CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D
  x.drawImage(img, 0, 0, w, h)
  return x.getImageData(0, 0, w, h).data
}
/** a colour look: 32 slices side by side become one 3D texture */
export const table = (img) => {
  const px = pixels(img),
    N = 32,
    cube = new Uint8Array(N * N * N * 4)
  for (let b = 0; b < N; b++)
    for (let g = 0; g < N; g++)
      for (let r = 0; r < N; r++) {
        const s = ((N - 1 - g) * N * N + b * N + r) * 4,
          d = (b * N * N + g * N + r) * 4
        cube[d] = px[s]
        cube[d + 1] = px[s + 1]
        cube[d + 2] = px[s + 2]
        cube[d + 3] = 255
      }
  const t = new THREE.Data3DTexture(cube, N, N, N)
  t.minFilter = t.magFilter = THREE.LinearFilter
  t.wrapR = t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping
  t.needsUpdate = true
  return t
}
