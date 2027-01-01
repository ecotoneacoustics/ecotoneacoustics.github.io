/* One clock for the whole film: steps of scrolling from the top of the page. It knows which reel plays where, and where that is on the page. */

import { $ } from '@/lib/dom'
import { clamp } from '@/lib/math'
import { marks } from '@/features/film/reels/marks'
import type { Reel } from '@/features/film/reels/types'
import { STILL, WAY } from '@/features/film/zoom'

export class FilmClock {
  /** length of the film in steps */
  readonly total: number
  /** where the film starts and ends on the page, and the height of its picture, in pixels. Its last screen is already covered by the page that follows */
  readonly film = { a: 0, b: 1, h: 1 }
  /** the three places where one sees all rooms from outside: in the middle of the time in which the model stands still */
  readonly stops: number[]

  constructor(
    readonly reels: Reel[],
    private hall: HTMLElement,
  ) {
    let total = 0
    for (const r of reels) {
      r.at = total
      total += r.to - r.from
      r.out = r.to - STILL / (r.i < 3 ? 2 : 1) - WAY
    }
    this.total = total
    this.stops = reels.map((r) => this.at(r.i, r.out + WAY + STILL / 2))
  }
  reel(i: number): Reel {
    return this.reels[i - 1]
  }
  /** a time on the clock of reel i, on the clock of the film */
  at(i: number, t: number): number {
    return this.reel(i).at + t - this.reel(i).from
  }
  reelAt(g: number): Reel {
    return this.reels.find((r) => g < r.at + r.to - r.from) || this.reel(3)
  }
  timeAt(r: Reel, g: number): number {
    return Math.min(r.to, r.from + g - r.at)
  }
  measure = (): void => {
    const a = $('#opening').getBoundingClientRect()
    const b = $('#classroom').getBoundingClientRect()
    this.film.h = this.hall.offsetHeight
    this.film.a = a.top + scrollY
    this.film.b = b.bottom + scrollY - this.film.h * 2
  }
  /** from the clock to the page, and back */
  yOf(g: number): number {
    this.measure()
    return this.film.a + (g / this.total) * (this.film.b - this.film.a)
  }
  gOf(y: number): number {
    return clamp((y - this.film.a) / (this.film.b - this.film.a)) * this.total
  }
  /** is the film on the screen? */
  inside(): boolean {
    this.measure()
    return scrollY < this.film.b + 1
  }
  /** the nearest of the three stops */
  stopNear(): number {
    if (!this.inside()) return 2
    const g = this.gOf(scrollY)
    return this.stops.reduce((a, s, i) => (Math.abs(s - g) < Math.abs(this.stops[a] - g) ? i : a), 0)
  }
  /** the place a link asks for, or null when it is not in the film */
  wish(id: string): number | null {
    if (id === 'spaces') return this.stops[this.stopNear()]
    return Object.hasOwn(marks, id) ? this.at(...marks[id]) : null
  }
}
