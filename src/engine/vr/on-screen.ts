/** where a point of a room stands on a screen of w by h, in pixels, or null when it is behind the visitor. m: projection and view in one matrix, column by column */
export function onScreen(m: number[], [x, y, z]: number[], w: number, h: number): [number, number] | null {
  const k = 1 / (m[3] * x + m[7] * y + m[11] * z + m[15])
  const X = (m[0] * x + m[4] * y + m[8] * z + m[12]) * k
  const Y = (m[1] * x + m[5] * y + m[9] * z + m[13]) * k
  const Z = (m[2] * x + m[6] * y + m[10] * z + m[14]) * k
  return Z < 1 && Z > -1 ? [((X + 1) / 2) * w, ((1 - Y) / 2) * h] : null
}
