/* The annotation of a component can be opened. The camera goes close, the component comes apart, and the list in the annotation names its layers. Each line of the list is a button: it leads to its own part.
   Nothing here is moved by the scroll bar. What opens lies over the numbers of the film (filmStore.state) and goes back again when the annotation is closed or the visitor scrolls on.
   Which numbers, and where the camera goes: `inside` in engine/film/stories.ts. How the camera gets there: Rig.inside() in engine/scene/camera.ts. */

import { $ } from '@/lib/dom'
import { gsap } from '@/lib/gsap'
import type { Scope } from '@/lib/scope'
import { BEATS } from '@/engine/film/stories'
import { lerp } from '@/lib/math'

const AWAY = 0.32 // steps of scrolling after which an open annotation closes by itself
export class Legend {
  say!: (text: string) => void
  parts!: Map<any, any>
  near!: { v: number }
  own: any
  on: any
  beat: any
  part: any
  since: any

  constructor(
    private scope: Scope,
    say: (text: string) => void,
  ) {
    this.say = say
    this.parts = new Map()
    this.near = { v: 0 }
    this.own = {}
    this.on = null
    this.beat = null
    this.part = 0
    this.since = 0
    for (const b of BEATS) {
      const el = $(`[data-beat="${b.id}"]`)
      if (!el || !b.inside) continue
      const knob = $('.inside-open', el),
        rows = [...el.querySelectorAll('.inside-list button')],
        pull = $('.inside-pull input', el)
      this.parts.set(b, { el, knob, rows, pull })
      knob!.hidden = false
      this.scope.on(knob, 'click', () => (this.on === b ? this.close() : this.open(b)))
      rows.forEach((r, i) => this.scope.on(r, 'click', () => this.pick(i)))
      if (pull)
        this.scope.on(pull, 'input', () => {
          gsap.killTweensOf(this.own, pull.dataset.num)
          this.own[pull.dataset.num] = pull.value / 100
          pull.style.setProperty('--p', pull.value / 100)
        })
    }
  }
  /** all numbers of a part: those of the component, and what is different for this part */
  numbers(b, i) {
    return { ...b.inside.num, ...b.inside.parts[i].num }
  }
  open(b, i = 0) {
    if (this.on) this.shut(this.on)
    this.on = this.beat = b
    this.since = null
    gsap.killTweensOf(this.own)
    this.own = this.numbers(b, i)
    const L = this.parts.get(b),
      from = this.near.v
    L.el.classList.add('open')
    L.knob.setAttribute('aria-expanded', 'true')
    $('span', L.knob).textContent = 'Close'
    if (L.pull) {
      L.pull.value = 100
      L.pull.style.setProperty('--p', 1)
    }
    gsap.to(this.near, { v: 1, duration: 1.5 * (1 - from * 0.5), ease: 'power2.inOut', overwrite: true })
    this.mark(i)
  }
  pick(i) {
    const b = this.on
    if (!b || i === this.part) return
    this.mark(i)
    const to = this.numbers(b, i),
      p = this.parts.get(b).pull
    if (p) delete to[p.dataset.num]
    gsap.to(this.own, { ...to, duration: 1.3, ease: 'power2.inOut', overwrite: 'auto' })
  }
  mark(i) {
    this.part = i
    this.parts.get(this.on).rows.forEach((r, k) => {
      r.setAttribute('aria-expanded', k === i)
      r.parentElement.classList.toggle('now', k === i)
    })
  }
  shut(b) {
    const L = this.parts.get(b)
    L.el.classList.remove('open')
    L.knob.setAttribute('aria-expanded', 'false')
    $('span', L.knob).textContent = L.knob.dataset.ask
  }
  close(quick?) {
    if (!this.on) return
    this.shut(this.on)
    this.on = null
    gsap.to(this.near, { v: 0, duration: quick ? 0.75 : 1.1, ease: 'power2.inOut', overwrite: true })
  }
  /** for every picture: s = the numbers of the film, now = its clock */
  apply(s, now) {
    const b = this.beat,
      v = this.near.v
    if (!b) return
    if (this.on) {
      if (this.since === null) this.since = now
      if (s.reel !== b.reel || Math.abs(now - this.since) > AWAY || now > b.last + 0.02 || now < b.start)
        this.close(true)
    }
    if (s.reel !== b.reel || (!this.on && v < 1e-4)) {
      if (s.reel !== b.reel) {
        gsap.killTweensOf(this.near)
        this.near.v = 0
        if (this.on) {
          this.shut(this.on)
          this.on = null
        }
      }
      this.beat = null
      return
    }
    for (const k in this.own) s[k] = lerp(s[k], this.own[k], v)
    s.near = v
    s.nearOf = b.i
    s.part = this.part
  }
}
