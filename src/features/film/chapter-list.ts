/* Where we are in the film: the name of the chapter at the lower right, with the list of the chapters of this room and the other rooms behind it. */

import { $, $$ } from '@/lib/dom'
import { clamp } from '@/lib/math'
import type { Scope } from '@/lib/scope'
import { chapters } from '@/features/film/reels/marks'
import type { Reel } from '@/features/film/reels/types'

export const ROOMS = ['', 'auditorium', 'office', 'classroom']

export class ChapterList {
  private where = $('.where')
  private name = $('.where-name')
  private line = $('.where i')
  private knob = $('.where button')
  private chapter = -1
  private on = false

  constructor(scope: Scope) {
    const { where, knob } = this
    scope.on(knob, 'click', () => this.toggle(!this.isOpen))
    scope.on(window, 'keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen) {
        this.toggle(false)
        knob.focus()
      }
    })
    scope.on(where, 'focusout', (e) => {
      if (e.relatedTarget && !where.contains(e.relatedTarget)) this.toggle(false)
    })
    scope.on(document, 'pointerdown', (e) => {
      if (!where.contains(e.target)) this.toggle(false)
    })
    scope.on(where, 'click', (e) => {
      if (e.target.closest('a')) this.toggle(false)
    })
  }
  get isOpen(): boolean {
    return this.where.classList.contains('open')
  }
  toggle(open: boolean): void {
    if (this.isOpen === open) return
    this.where.classList.toggle('open', open)
    this.knob.setAttribute('aria-expanded', open)
  }
  /** for every picture. shown: not in the opening, and not on the ways between the rooms */
  update(r: Reel | null, now: number, shown: boolean): void {
    const { where } = this
    const on = !!r && shown && now > (r.i === 1 ? 1.05 : -0.2) && now < r.out
    if (on && where.dataset.room !== ROOMS[r.i]) {
      where.dataset.room = ROOMS[r.i]
      this.chapter = -1
    }
    if (on !== this.on) {
      this.on = on
      where.classList.toggle('on', on)
      if (!on) this.toggle(false)
    }
    if (!on) return
    const list = chapters.filter((c) => c[0] === r.i)
    let i = 0
    while (i < list.length - 1 && now >= list[i + 1][1]) i++
    const a = list[i][1]
    const b = list[i + 1] ? list[i + 1][1] : r.out
    this.line.style.setProperty('--p', clamp((now - a) / (b - a)).toFixed(3))
    if (i === this.chapter) return
    this.chapter = i
    for (const l of $$('.where-list [data-of] a')) {
      if (l.hash === '#' + list[i][2]) {
        l.setAttribute('aria-current', 'true')
        this.name.textContent = l.textContent
      } else l.removeAttribute('aria-current')
    }
  }
}
