/* The line between the hall before and after treatment: it can be moved while both stand still. */

import { $ } from '@/lib/dom'
import { clamp, smooth } from '@/lib/math'
import type { Scope } from '@/lib/scope'
import type { FilmState } from '@/engine/film/state'
import { filmTime } from '@/engine/film/stories'

const LOW = 0.15
const HIGH = 0.85
const A = (t: number) => filmTime(t, 1)

export class Comparison {
  private divider = $('.divider')
  private view = $('#opening .view')
  private hand = 0.5
  private live = false
  private seen: boolean | null = null
  private cut = -1
  private at = -1

  constructor(
    scope: Scope,
    private hall: HTMLElement,
  ) {
    const { divider } = this
    let held = false
    scope.on(divider, 'pointerdown', (e) => {
      if (!this.live) return
      held = true
      divider.setPointerCapture(e.pointerId)
      divider.classList.add('held')
      this.slide(e.clientX / innerWidth)
    })
    scope.on(divider, 'pointermove', (e) => {
      if (held) this.slide(e.clientX / innerWidth)
    })
    for (const n of ['pointerup', 'pointercancel'])
      scope.on(divider, n, () => {
        held = false
        divider.classList.remove('held')
      })
    scope.on(divider, 'keydown', (e) => {
      const v = {
        ArrowLeft: this.hand - 0.05,
        ArrowRight: this.hand + 0.05,
        ArrowDown: this.hand - 0.05,
        ArrowUp: this.hand + 0.05,
        Home: LOW,
        End: HIGH,
      }[e.key as string]
      if (v !== undefined && this.live) {
        e.preventDefault()
        this.slide(v)
      }
    })
  }
  private slide(v: number): void {
    this.hand = clamp(v, LOW, HIGH)
  }
  /** for every picture. one: the first reel is playing, only there the hall is shown in two halves */
  apply(s: FilmState, now: number, one: boolean): void {
    const { divider } = this
    const upright = this.hall.clientWidth / this.hall.clientHeight < 0.925
    const free = one ? smooth((now - A(11.55)) / 0.08) * (1 - smooth((now - A(12.1)) / 0.13)) : 0
    const seen = one && s.split > 0.0005 && s.split < 0.9995
    if (upright || !free) this.hand = 0.5
    const cut = (s.split = s.split + (this.hand - 0.5) * free)
    if (seen !== this.seen) {
      this.seen = seen
      divider.style.visibility = seen ? 'visible' : 'hidden'
    }
    const live = seen && free > 0.9 && !upright
    if (live !== this.live) {
      this.live = live
      divider.classList.toggle('live', live)
      divider.tabIndex = live ? 0 : -1
    }
    if (seen && cut !== this.cut) {
      this.cut = cut
      const v = Math.round(cut * 100)
      divider.setAttribute('aria-valuenow', v)
      divider.setAttribute('aria-valuetext', `${v} percent before, ${100 - v} percent after`)
    }
  }
  /** the line on the page follows the picture that is really on the screen, which can be a moment behind the scroll bar */
  seam(cut: number): void {
    if (cut === this.at) return
    this.at = cut
    this.view.style.setProperty('--cut', cut.toFixed(4))
  }
}
