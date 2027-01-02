/* The clock of the scrolled film: steps of scrolling from the top of the page, and where they are on the page. The rooms have clocks of their own (film-page.ts). */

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
  /** where one sees all rooms from outside: at the very end of the film, so that the page goes on with the next scroll */
  readonly stop: number

  constructor(
    readonly reel: Reel,
    private hall: HTMLElement,
  ) {
    this.total = reel.to - reel.from
    reel.out = reel.to - STILL - WAY
    this.stop = this.total
  }
  measure = (): void => {
    const a = $('#opening').getBoundingClientRect()
    this.film.h = this.hall.offsetHeight
    this.film.a = a.top + scrollY
    this.film.b = a.bottom + scrollY - this.film.h * 2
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
  /** is the picture of all rooms on the screen? */
  atStop(): boolean {
    return this.inside() && Math.abs(this.gOf(scrollY) - this.stop) <= STILL / 2 + 0.02
  }
  /** the place a link asks for, or null when it is not in the film */
  wish(id: string): number | null {
    if (id === 'spaces') return this.stop
    return Object.hasOwn(marks, id) ? marks[id] : null
  }
}
