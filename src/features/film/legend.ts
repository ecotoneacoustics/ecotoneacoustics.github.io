/* The two scenes of a room. In a scene the camera stands where one sees two or three components at once. Their names, each with one line of words, stand together at the left, and a thin line leads from each of them to its component.
   Nobody has to press anything for that: in the hall the scenes come with the scroll bar (apply), in the small rooms with each turn of the wheel (film-page.ts).
   A name can be pressed: the camera goes to this one component, everything else steps back into the dark, and its words open where its name stands. The other names stay where they are. A button below the words opens what is inside:
   the component comes apart, and each line of the list leads to its own part.
   All this lies over the numbers of the film (filmStore.state) and goes back again when it is closed or the visitor scrolls on.
   Which numbers, and where the camera goes: engine/film/stories.ts. How the camera gets there: Rig.inside() in engine/scene/camera.ts. */

import { $, $$ } from '@/lib/dom'
import { gsap } from '@/lib/gsap'
import type { Scope } from '@/lib/scope'
import { SCENES, beat, sceneAt, sceneOf, type Beat, type Scene } from '@/engine/film/stories'
import { lerp } from '@/lib/math'

const AWAY = 0.2 // steps of scrolling after which an open component closes by itself
/** seconds: how long the picture needs to change, and when the camera is close enough for the thin lines */
const CHANGE = 1.3
const ARRIVE = 0.85

interface Words {
  /** the name with its line, and everything that opens below it */
  item: HTMLElement
  name: HTMLElement
  el: HTMLElement
  knob: HTMLElement | null
  rows: HTMLElement[]
  pull: HTMLInputElement | null
}
export class Legend {
  /** the scene that is told */
  scene: Scene | null = null
  /** the component that is looked at, or none: the whole scene */
  on: Beat | null = null
  /** which part of its inside is open, -1 = none */
  part = -1
  /** how far the thin lines have come out */
  line = { v: 0 }
  /** how much of the small numbers of its parts is there */
  deep = { v: 0 }
  private near = { v: 0 }
  /** where the camera is, or comes from: a scene or a component */
  private last: Beat | null = null
  private words = new Map<Beat, Words>()
  private own = new Map<string, { v: number; w: number }>()
  private box = { hx: 0, hy: 0, hz: 0, hsx: 1, hsy: 1, hsz: 1, held: 0 }
  private since: number | null = null
  private turn = 0
  private moving = 0

  constructor(
    private scope: Scope,
    private say: (text: string) => void,
  ) {
    for (const c of SCENES) {
      const box = this.field(c)
      if (!box) continue
      // words that are longer than the screen scroll by themselves, all others leave the wheel to the film
      scope
        .watch(
          new ResizeObserver(() => box.toggleAttribute('data-lenis-prevent', box.scrollHeight > box.clientHeight + 1)),
        )
        .observe($('.focus-items', box))
      for (const id of c.tell) {
        const b = beat(id)
        const item: HTMLElement = $(`[data-item="${id}"]`, box)
        const el: HTMLElement = $('.beat', item)
        const w: Words = {
          item,
          name: $('.item-name', item),
          el,
          knob: $('.inside-open', el),
          rows: $$('.inside-list button', el),
          pull: $('.inside-pull input', el),
        }
        this.words.set(b, w)
        scope.on(w.name, 'click', () => (this.on === b ? this.back() : this.open(b)))
        const mark: HTMLElement = $(`[data-mark="${id}"]`)
        scope.on(mark, 'click', () => this.open(b))
        // pointed at, a name and its component belong together
        for (const e of [item, mark]) {
          scope.on(e, 'pointerenter', () => this.point(w, mark, true))
          scope.on(e, 'pointerleave', () => this.point(w, mark, false))
        }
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
  private field(c: Scene): HTMLElement {
    return $(`#focus-${c.id}`)
  }
  private point(w: Words, mark: HTMLElement, on: boolean): void {
    w.item.classList.toggle('over', on)
    mark.classList.toggle('over', on)
  }
  /** the picture is drawn once more, also when nothing in it has changed */
  redraw(): void {
    this.changes(200)
  }
  /** the picture is drawn until everything has come to rest */
  private changes(ms = CHANGE * 1000 + 300): void {
    this.moving = Math.max(this.moving, performance.now() + ms)
  }
  /** the numbers and the dark around the component go over to those of a component, of a part of it, or of a scene */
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
  /** the camera goes to a scene or a component, from wherever it is */
  private aim(b: Beat): void {
    const quick = this.near.v < 0.01
    this.last = b
    this.part = -1
    this.since = null
    this.go(b, -1, quick)
    gsap.to(this.near, { v: 1, duration: 1.5 * (1 - this.near.v * 0.5), ease: 'power2.inOut', overwrite: true })
    this.draw(quick ? ARRIVE : ARRIVE * 0.8)
  }
  /** the names of a scene are there */
  private enter(c: Scene): void {
    if (c === this.scene) return
    if (this.scene) this.shut(this.scene)
    this.scene = c
    const box = this.field(c)
    box.scrollTop = 0
    box.classList.add('on')
    const view = box.closest('.view')!
    view.classList.add('telling')
    $('.stop', view).inert = true
  }
  private shut(c: Scene): void {
    const box = this.field(c)
    const view = box.closest('.view')!
    box.classList.remove('on')
    view.classList.remove('telling')
    $('.stop', view).inert = false
  }
  /** a scene: all its components at once */
  show(c: Scene): void {
    if (c === this.scene && !this.on) return
    if (this.on) this.leave(this.on)
    this.enter(c)
    this.say(c.tell.map((id) => $('b', this.words.get(beat(id))!.name).textContent).join(', '))
    this.aim(c)
  }
  /** one component of it */
  open(b: Beat): void {
    if (this.on === b) return
    if (this.on) this.leave(this.on)
    this.enter(sceneOf(b))
    this.on = b
    const w = this.words.get(b)!
    w.item.classList.add('now')
    w.name.setAttribute('aria-expanded', 'true')
    this.field(this.scene!).classList.add('reading')
    this.say($('h3', w.el).textContent + '. ' + $('.gist', w.el).textContent)
    this.aim(b)
  }
  /** a scene or a component, by its name in engine/film/stories.ts */
  to(id: string): void {
    const b = beat(id)
    if (b.tell) this.show(sceneOf(b))
    else this.open(b)
  }
  /** from a component back to its scene */
  back(): void {
    if (this.on) this.show(this.scene!)
  }
  /** the thin lines come out again, once the camera is there */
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
    const first = this.part < 0
    this.part = part
    this.since = null
    this.fold(b, part)
    const { pull } = this.words.get(b)!
    if (pull && first) {
      pull.value = '100'
      pull.style.setProperty('--p', '1')
    }
    this.go(b, part, false)
    if (first || part < 0) this.count(part >= 0)
    if (part < 0) this.draw(ARRIVE * 0.6)
  }
  /** the list of the parts opens at one of them, or closes */
  private fold(b: Beat, part: number): void {
    const w = this.words.get(b)!
    w.el.classList.toggle('open', part >= 0)
    if (w.knob) {
      w.knob.setAttribute('aria-expanded', String(part >= 0))
      $('span', w.knob).textContent = part >= 0 ? 'Close the details' : w.knob.dataset.ask!
    }
    w.rows.forEach((r, k) => {
      r.setAttribute('aria-expanded', String(k === part))
      r.parentElement!.classList.toggle('now', k === part)
    })
  }
  /** the small numbers of the parts come or go */
  private count(there: boolean): void {
    gsap.to(this.deep, {
      v: there ? 1 : 0,
      duration: there ? 0.9 : 0.25,
      delay: there ? 0.7 : 0,
      overwrite: true,
    })
  }
  private leave(b: Beat): void {
    const w = this.words.get(b)!
    w.item.classList.remove('now')
    w.name.setAttribute('aria-expanded', 'false')
    this.field(this.scene!).classList.remove('reading')
    if (this.part >= 0) {
      this.fold(b, -1)
      this.count(false)
    }
    this.on = null
    this.part = -1
  }
  /** back to the whole room */
  close(quick = false): void {
    if (!this.scene) return
    if (this.on) this.leave(this.on)
    this.shut(this.scene)
    this.scene = null
    this.line.v = 0
    gsap.killTweensOf(this.line)
    gsap.to(this.near, { v: 0, duration: quick ? 0.75 : 1.2, ease: 'power2.inOut', overwrite: true })
    this.changes()
  }
  /** the room is left: everything is as before at once */
  end(): void {
    this.close(true)
    gsap.killTweensOf(this.near)
    this.near.v = 0
    this.last = null
  }
  /** for every picture: s = the numbers of the film, now = its clock. In the hall the clock says which scene is there */
  apply(s, now: number): void {
    if (performance.now() < this.moving) this.turn++
    s.turn = this.turn
    if (this.last && s.reel !== this.last.reel) this.end()
    if (s.reel === 1) {
      const c = sceneAt(now)
      if (c !== this.scene) {
        if (c) this.show(c)
        else this.close(true)
      } else if (this.on) {
        this.since ??= now
        if (Math.abs(now - this.since) > AWAY) this.back()
      }
    }
    const b = this.last
    if (!b) return
    const v = this.near.v
    if (!this.scene && v < 1e-4) {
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
