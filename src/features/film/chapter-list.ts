/* Where we are in the film: the name of the chapter at the lower right, with the list of the chapters of this room and the other rooms behind it. */

import { $, $$ } from '@/lib/dom'
import { clamp } from '@/lib/math'
import type { Scope } from '@/lib/scope'
import { chapters, told as TOLD } from '@/features/film/reels/marks'
import type { Reel } from '@/features/film/reels/types'

/** the rooms, by the number of their reel */
export const ROOMS = ['', 'auditorium', 'office', 'classroom', 'theatre']
const NAMES = ['', 'Auditorium', 'Office', 'Classroom', 'Mini Theatre']

export class ChapterList {
  private where = $('.where')
  private name = $('.where-name')
  private line = $('.where i')
  private knob = $('.where button')
  private chapter = ''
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
  /** for every picture. shown: not in the opening, and not on the ways between the rooms. told: the component that is looked at */
  update(r: Reel | null, now: number, shown: boolean, told: string | null): void {
    const { where } = this
    const on = !!r && shown && now > (r.i === 1 ? 1.05 : -0.2) && now < (r.i === 1 ? r.out : Infinity)
    if (on && where.dataset.room !== ROOMS[r.i]) {
      where.dataset.room = ROOMS[r.i]
      this.chapter = ''
    }
    if (on !== this.on) {
      this.on = on
      where.classList.toggle('on', on)
      if (!on) this.toggle(false)
    }
    if (!on) return
    let id = told
    if (r.i === 1) {
      let i = 0
      while (i < chapters.length - 1 && now >= chapters[i + 1][0]) i++
      const a = chapters[i][0]
      const b = chapters[i + 1] ? chapters[i + 1][0] : r.out
      this.line.style.setProperty('--p', clamp((now - a) / (b - a)).toFixed(3))
      id ??= chapters[i][1]
    } else {
      this.line.style.setProperty('--p', '1')
      id ??= r.rest && now > r.rest + 0.3 && now < r.to - 0.3 ? 'partition' : ROOMS[r.i]
    }
    if (id === this.chapter) return
    this.chapter = id
    for (const l of $$('.where-list [data-of] a')) {
      if (told ? TOLD[l.hash.slice(1)] === told : l.hash === '#' + id) l.setAttribute('aria-current', 'true')
      else l.removeAttribute('aria-current')
    }
    const link = $('.where-list [data-of] a[aria-current]')
    this.name.textContent = link ? (ROOMS.includes(id) && r.i > 1 ? NAMES[r.i] : link.textContent) : ''
  }
}
