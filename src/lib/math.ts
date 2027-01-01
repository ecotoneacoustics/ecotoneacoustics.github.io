/* Small helpers for numbers that move. No dependencies, usable on the page, in a worker and on the server. */

export const clamp = (v: number, a = 0, b = 1): number => (v < a ? a : v > b ? b : v)
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t
export const smooth = (t: number): number => {
  t = clamp(t)
  return t * t * (3 - 2 * t)
}
export const smoother = (t: number): number => {
  t = clamp(t)
  return t * t * t * (t * (t * 6 - 15) + 10)
}
export const easeOut = (t: number): number => 1 - Math.pow(1 - clamp(t), 3)
/** progress of item i of n inside a staggered group; spread = how many items move at the same time */
export const stagger = (p: number, i: number, n: number, spread: number): number =>
  clamp((p * (n - 1 + spread) - i) / spread)
