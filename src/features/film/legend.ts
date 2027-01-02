/* The two groups of a room. A button stands in the picture for each of them. Pressed, the camera goes to the first component of the group, everything else steps back into the dark, and the words of the component stand beside it.
   The names above the words lead to the other components of the group, and a button below them opens what is inside: the component comes apart, and each line of the list leads to its own part.
   Nothing here is moved by the scroll bar. What opens lies over the numbers of the film (filmStore.state) and goes back again when it is closed or the visitor scrolls on.
   Which numbers, and where the camera goes: engine/film/stories.ts. How the camera gets there: Rig.inside() in engine/scene/camera.ts. */

import { $, $$ } from '@/lib/dom'
import { gsap } from '@/lib/gsap'
import type { Scope } from '@/lib/scope'
import { GROUPS, beat, type Beat, type Group } from '@/engine/film/stories'
import { lerp } from '@/lib/math'

const AWAY = 0.32 // steps of scrolling after which an open group closes by itself
/** seconds: how long the picture needs to change, and when the camera is close enough for the thin line */
const CHANGE = 1.3
const ARRIVE = 0.85

interface Words {
  el: HTMLElement
  story: HTMLElement
  tab: HTMLElement
  knob: HTMLElement | null
  rows: HTMLElement[]
  pull: HTMLInputElement | null
}
export class Legend {
  /** the component that is looked at, and its group */
  on: Beat | null = null
  group: Group | null = null
  /** which part of its inside is open, -1 = none */
  part = -1
  /** how far the thin line to the component has come out */
  line = { v: 0 }
  /** how much of the small numbers of its parts is there */
  deep = { v: 0 }
  private near = { v: 0 }
  private last: Beat | null = null
  private words = new Map<Beat, Words>()
  private own = new Map<string, { v: number; w: number }>()
  private box = { hx: 0, hy: 0, hz: 0, hsx: 1, hsy: 1, hsz: 1, held: 0 }
  private since: number | null = null
  private turn = 0
  private moving = 0
  /** the button that was pressed, the focus goes back to it */
  private from: HTMLElement | null = null

  constructor(
    private scope: Scope,
    private say: (text: string) => void,
  ) {
    for (const g of GROUPS) {
      const box = $(`#focus-${g.id}`)
      if (!box) continue
      const knob = this.button(g)
      scope.on(knob, 'click', () => this.open(beat(g.tell[0]), knob))
      scope.on($('.focus-back', box), 'click', () => this.close())
      for (const id of g.tell) {
        const b = beat(id)
        const el: HTMLElement = $(`[data-beat="${id}"]`, box)
        const w: Words = {
          el,
          story: el.closest('.story')!,
          tab: $(`[data-tell="${id}"]`, box),
          knob: $('.inside-open', el),
          rows: $$('.inside-list button', el),
          pull: $('.inside-pull input', el),
        }
        this.words.set(b, w)
        scope.on(w.tab, 'click', () => this.open(b))
        const mark = $(`[data-mark="${id}"]`)
        if (mark) scope.on(mark, 'click', () => this.open(b, knob))
        if (!w.knob || !b.inside) continue
        w.knob.hidden = false
        scope.on(w.knob, 'click', () => this.look(this.part < 0 ? 0 : -1))
        w.rows.forEach((r, i) => scope.on(r, 'click', () => this.look(i)))
        const { pull } = w
        if (pull)
          scope.on(pull, 'input', () => {
            const o = this.own.get(pull.dataset.num!)
            if (!o) return
            gsap.killTweensOf(o)
            o.v = +pull.value / 100
            o.w = 1
            pull.style.setProperty('--p', String(o.v))
            this.changes()
          })
      }
    }
  }
  private button(g: Group): HTMLElement {
    return $(`[data-group="${g.id}"]`)
  }
  /** the picture is drawn until everything has come to rest */
  private changes(ms = CHANGE * 1000 + 300): void {
    this.moving = Math.max(this.moving, performance.now() + ms)
  }
  /** the numbers and the dark around the component go over to those of a component, or of a part of it */
  private go(b: Beat, part: number, quick: boolean): void {
    const inside = part >= 0 ? b.inside! : null
    const to: Record<string, number> = { ...b.num, ...inside?.num, ...inside?.parts[part].num }
    const how = { duration: CHANGE, ease: 'power2.inOut', overwrite: true }
    if (quick) this.own.clear()
    for (const k in to) {
      let o = this.own.get(k)
      if (!o || o.w < 0.01) this.own.set(k, (o = { v: to[k], w: quick ? 1 : 0 }))
      gsap.to(o, { v: to[k], w: 1, ...how })
    }
    for (const [k, o] of this.own) if (!(k in to)) gsap.to(o, { w: 0, ...how })
    const dark = b.box ? (b.dim ?? 1) : 0
    const [c, d] = (inside && inside.box) || b.box || []
    const box = c ? { hx: c[0], hy: c[1], hz: c[2], hsx: d[0], hsy: d[1], hsz: d[2] } : {}
    if (quick || this.box.held < 0.01) Object.assign(this.box, box, quick ? { held: dark } : {})
    gsap.to(this.box, { ...box, held: dark, ...how })
    this.changes()
  }
  /** the camera goes to a component. by: the button that asked for it */
  open(b: Beat, by?: HTMLElement): void {
    if (this.on === b) return
    const before = this.on
    const quick = this.near.v < 0.01
    const g = GROUPS.find((g) => g.tell.includes(b.id))!
    if (before) this.leave(before)
    if (by) this.from = by
    if (g !== this.group) {
      if (this.group) this.shut(this.group)
      this.group = g
      const box: HTMLElement = $(`#focus-${g.id}`)
      box.classList.add('on')
      box.closest('.view')!.classList.add('telling')
      $('.stop', box.closest('.view')!).inert = true
      this.button(g).setAttribute('aria-expanded', 'true')
    }
    this.on = this.last = b
    this.part = -1
    this.since = null
    const w = this.words.get(b)!
    w.story.classList.add('now')
    w.tab.setAttribute('aria-pressed', 'true')
    w.tab.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    if (by?.matches(':focus-visible')) w.tab.focus({ preventScroll: true })
    this.say($('h3', w.el).textContent + '. ' + $('.gist', w.el).textContent)
    this.go(b, -1, quick)
    gsap.to(this.near, { v: 1, duration: 1.5 * (1 - this.near.v * 0.5), ease: 'power2.inOut', overwrite: true })
    this.draw(quick ? ARRIVE : ARRIVE * 0.8)
  }
  /** the thin line comes out again, once the camera is there */
  private draw(after: number): void {
    gsap.killTweensOf(this.line)
    this.line.v = 0
    gsap.to(this.line, { v: 1, duration: 0.7, delay: after, ease: 'none' })
    this.changes((after + 0.7) * 1000 + 300)
  }
  /** a part of what is inside the component, or -1: back to all of it */
  look(part: number): void {
    const b = this.on
    if (!b || part === this.part || (part >= 0 && !b.inside)) return
    const w = this.words.get(b)!
    const first = this.part < 0
    this.part = part
    this.since = null
    w.el.classList.toggle('open', part >= 0)
    if (w.knob) {
      w.knob.setAttribute('aria-expanded', String(part >= 0))
      $('span', w.knob).textContent = part >= 0 ? 'Close the details' : w.knob.dataset.ask!
    }
    w.rows.forEach((r, k) => {
      r.setAttribute('aria-expanded', String(k === part))
      r.parentElement!.classList.toggle('now', k === part)
    })
    if (w.pull && first) {
      w.pull.value = '100'
      w.pull.style.setProperty('--p', '1')
    }
    this.go(b, part, false)
    if (first || part < 0)
      gsap.to(this.deep, {
        v: part < 0 ? 0 : 1,
        duration: part < 0 ? 0.25 : 0.9,
        delay: part < 0 ? 0 : 0.7,
        overwrite: true,
      })
    if (part < 0) this.draw(ARRIVE * 0.6)
  }
  private leave(b: Beat): void {
    const w = this.words.get(b)!
    w.story.classList.remove('now')
    w.tab.setAttribute('aria-pressed', 'false')
    if (this.part >= 0) this.look(-1)
  }
  private shut(g: Group): void {
    const box: HTMLElement = $(`#focus-${g.id}`)
    const view = box.closest('.view')!
    box.classList.remove('on')
    view.classList.remove('telling')
    $('.stop', view).inert = false
    this.button(g).setAttribute('aria-expanded', 'false')
  }
  /** back to the whole room */
  close(quick = false): void {
    if (!this.on) return
    const inside = this.group && $(`#focus-${this.group.id}`).contains(document.activeElement)
    this.leave(this.on)
    this.shut(this.group!)
    this.on = this.group = null
    this.line.v = 0
    gsap.killTweensOf(this.line)
    gsap.to(this.near, { v: 0, duration: quick ? 0.75 : 1.2, ease: 'power2.inOut', overwrite: true })
    this.changes()
    if (inside && !quick) this.from?.focus({ preventScroll: true })
  }
  /** the room is left: everything is as before at once */
  end(): void {
    this.close(true)
    gsap.killTweensOf(this.near)
    this.near.v = 0
    this.last = null
  }
  /** for every picture: s = the numbers of the film, now = its clock */
  apply(s, now: number): void {
    if (performance.now() < this.moving) this.turn++
    s.turn = this.turn
    const b = this.last
    if (!b) return
    if (this.on) {
      if (this.since === null) this.since = now
      if (s.reel !== b.reel || Math.abs(now - this.since) > AWAY) this.close(true)
    }
    const v = this.near.v
    if (s.reel !== b.reel) return this.end()
    if (!this.on && v < 1e-4) {
      this.last = null
      return
    }
    for (const [k, o] of this.own) s[k] = lerp(s[k], o.v, o.w * v)
    Object.assign(s, this.box)
    s.held = this.box.held * v
    s.near = v
    s.nearOf = b.i
    s.part = this.part
  }
}
