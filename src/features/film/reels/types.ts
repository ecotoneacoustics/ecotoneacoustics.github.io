import type { FilmState } from '@/engine/film/state'

/** what has to be loaded before the film goes on at a certain time */
export type Need = 'ready' | 'shell' | 'rooms' | 'ways'

/** the clock of a reel as its parts use it. Times may lie before 0 */
export interface FilmLine {
  set(target: any, values: object, at: number): FilmLine
  to(target: any, values: object, at: number): FilmLine
  fromTo(target: any, from: object, to: object, at: number): FilmLine
}
/** what a reel gets to build itself with */
export interface ReelTools {
  tl: FilmLine
  S: any
  /** the usual curve of a movement */
  E: string
  to(values: object, at: number, duration: number, ease?: string, target?: object): FilmLine
  set(values: object, at: number, target?: object): FilmLine
}
export interface ReelPlan {
  /** the part of the page it belongs to */
  id: 'opening' | 'office' | 'classroom' | 'theatre'
  /** a room that one goes into from the model: when it is complete, its clock rests here */
  rest?: number
  /** its clock */
  from: number
  to: number
  /** [film time, what has to be there from then on] */
  gates: [number, Need][]
  /** the numbers of the picture at its beginning */
  numbers: Partial<Omit<FilmState, 'B'>> & { B?: any }
  build(tools: ReelTools): void
}
export interface Reel extends ReelPlan {
  /** counted from 1 */
  i: number
  /** its own numbers, moved by its timeline */
  s: FilmState
  /** where it begins on the clock of the whole film */
  at: number
  /** when the way out of its room begins, on its own clock */
  out: number
  /** the film never plays further than this: what arrives late is caught up with, not jumped to */
  limit: number
  /** the time that was drawn last */
  now: number | null
  film: { time(t: number): unknown; kill(): void } | null
  box: HTMLElement | null
}
