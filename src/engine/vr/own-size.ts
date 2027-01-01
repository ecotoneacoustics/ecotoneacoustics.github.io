/* VR page: "Your Room" in numbers. The page and the 3D both count with them, so there is no 3D in this file. */

import { clamp } from '@/lib/math'
import type { Dict } from '@/engine/types'

export const BASE = [5.2, 4.8, 2.8]
// the lines in the middle size, metres. x: along the room, y: from the window to the feature wall. Between some of them the room stretches
const X = [-2.6, -1.9, 1.9, 2.6],
  Y = [-2.4, -1.6, -1.15, 1.05, 1.25, 2.4]
export const LIMIT = [
  [4, 12],
  [4.3, 10],
  [2.5, 4.5],
]
/** the same lines for a given size */
export const lines = ([L, W, H]: number[]) => {
  const d = (L - BASE[0]) / 2,
    w = W - BASE[1],
    b = Math.max(-0.15, w / 2),
    f = w - b,
    h = H - BASE[2]
  return {
    d,
    b,
    f,
    h,
    X: [X[0] - d, X[1] - d, -1.25, 1.25, X[2] + d, X[3] + d],
    Y: [Y[0] - f, Y[1] - f, Y[2], Y[3], Y[4] + b, Y[5] + b],
    Z: [0, 2.25, 2.65 + h, 2.8 + h],
  }
}
export const FROM = lines(BASE)
/** takes a place along one set of lines to the same place along another one */
export const move = (v, a, b) => {
  const n = a.length - 1
  if (v <= a[0]) return b[0] + v - a[0]
  for (let i = 0; i < n; i++) if (v <= a[i + 1]) return b[i] + ((v - a[i]) / (a[i + 1] - a[i])) * (b[i + 1] - b[i])
  return b[n] + v - a[n]
}

/** gives the room in the list a new size, within what is possible: its walls and the places to stand go along. Returns the lines of the new size */
export function resize(spec: Dict, wish: number[]) {
  const S = wish.map((v, i) => clamp(v, LIMIT[i][0], LIMIT[i][1]))
  const N = lines(S)
  spec.size = S
  const [L, , H] = S,
    back = -N.Y[5],
    front = -N.Y[0],
    l = L / 2
  spec.box = [
    [-l, 0, back],
    [l, H, front],
  ]
  const place = (i, e, t) => {
    spec.stand[i][0] = e
    spec.stand[i][1] = t
  }
  const look = Math.min(1.35, 1.1 + H * 0.04)
  place(0, [-l + 0.45, 1.6, back + 0.85], [0.55 + l * 0.1, look - 0.22, front - 1.0])
  place(1, [l - 0.5, 1.6, front - 0.5], [-l * 0.45, look, back])
  place(2, [0, 1.6, front - 0.35], [0, look, back])
  place(3, [-l + 0.4, 1.6, front - 0.45], [l * 0.75, look - 0.1, back + 0.6])
  return N
}
/** how much of a material the room takes, square metres */
export function area(spec: Dict, id: string): number {
  const [L, W, H] = spec.size
  return { floor: L * W, ceiling: L * W, walls: L * H }[id] || 0
}
