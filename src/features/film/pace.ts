/* The pace of the film. However fast somebody scrolls, the film goes on at one speed: scrolling says whether it runs and in which direction, not how fast.
   It starts and stops softly, and the scroll bar moves along with it, so the page is always where the picture is. The page below the film scrolls as usual.
   One part is not scrolled at all: the climb from the entrance of the mini theatre to the picture of all rooms. Once the camera gets there it runs by itself to its end, and a turn of the wheel the other way turns it round.
   film-page.ts asks tick() once for every picture where the film is (g, in steps from the top of the page). Links, the back button and the ways into a room move the page themselves (auto, fresh). */

import { device } from '@/engine/core/device'
import { clamp } from '@/lib/math'
import type { Scope } from '@/lib/scope'

const SPEED = 1.1 // steps of the film in a second. All 75 steps take a good minute
const RUN = 0.5,
  AHEAD = 0.9 // how far one turn of the wheel lets it run, and how far it goes on at most after the last one
const BRAKE = 2.2,
  START = 9 // how softly it stops and starts
const TAKE = 2,
  REST = 160 // the scroll bar pulled further than this many steps: a cut instead of a race. After this many milliseconds without a movement the browser's own scrolling has come to rest
const QUIET = 120,
  LONGEST = 500 // after the climb the page goes on when the wheel has been quiet for this many milliseconds, or after so many at the latest
const TURN = 30 // pixels the other way that turn the climb round
export class Pace {
  lenis: any
  film: any
  total: any
  g!: number
  y!: number
  auto!: boolean
  goal: any
  hand: any
  cutting: any
  fresh!: boolean
  v!: number
  native!: number
  cut: any
  hold: any
  /** where the part that runs by itself begins and ends, in steps */
  climb!: { a: number; b: number }
  /** is it running, and which way: 1 up, -1 back, 0 not */
  run!: number
  /** pixels scrolled against it */
  private against = 0
  /** when it arrived at the picture of all rooms, and when the wheel was last moved */
  private came = -1e4
  private pushed = -1e4

  /** lenis, film = { a, b } where the film begins and ends on the page (px), total = its steps, climb = the part that runs by itself, hold() = up to where everything is loaded, cut() = go dark, and come back where the page is now */
  constructor(
    private scope: Scope,
    o,
  ) {
    Object.assign(
      this,
      { g: 0, v: 0, goal: 0, y: 0, native: -1e4, auto: false, fresh: true, cutting: false, hand: null, run: 0 },
      o,
    )
    this.lenis.options.virtualScroll = (e) => this.take(e)
    this.scope.on(window, 'keydown', (e) => this.key(e))
  }
  of(y) {
    const { a, b } = this.film
    return clamp((y - a) / (b - a)) * this.total
  }
  at(g) {
    const { a, b } = this.film
    return a + (g / this.total) * (b - a)
  }
  get inside() {
    return scrollY <= this.film.b + 1
  }
  /** nothing left in this direction: the page takes over */
  free(way) {
    return way > 0 ? this.g > this.total - 0.01 : this.g < 0.01
  }
  set(y) {
    this.lenis.scrollTo(y, { immediate: true, force: true })
    this.y = scrollY
  }
  /** the visitor wants to go on, by so many pixels */
  push(px) {
    const way = Math.sign(px)
    if (!way) return
    const late = this.late()
    if (this.run) {
      if (way === this.run) this.against = 0
      else if (Math.abs((this.against += px)) > TURN) this.start(way)
      return
    }
    // what the wheel still sends after the climb does not push the picture of all rooms away again
    if (late) return
    if (this.auto || this.lenis.isScrolling === 'smooth') {
      this.auto = false
      this.set(scrollY)
      this.goal = this.g = this.of(scrollY)
    }
    if ((this.goal - this.g) * way < 0) this.goal = this.g // turned round: at once, not after what was still ahead
    const least = this.g + way * RUN * Math.min(1, Math.abs(px) / 40),
      to = this.goal + (px / (this.film.b - this.film.a)) * this.total
    this.goal = clamp(
      clamp(way > 0 ? Math.max(to, least) : Math.min(to, least), this.g - AHEAD, this.g + AHEAD),
      0,
      this.total,
    )
  }
  /** is this still the turn of the wheel that was going on when the picture of all rooms arrived? */
  private late() {
    const now = performance.now()
    const late = now - this.pushed < QUIET && now - this.came < LONGEST
    this.pushed = now
    if (!late) this.came = -1e4
    return late
  }
  /** the climb begins, or turns round */
  private start(way) {
    this.run = way
    this.against = 0
    this.goal = way > 0 ? this.climb.b : this.climb.a
  }
  /** the page comes up from below the film: it stops at the picture of all rooms first. A finger that began below is scrolling the page itself, and its swipe may go on after that */
  private land(now) {
    const { b } = this.climb
    if (this.goal >= b || this.g < b - 0.002) return
    this.goal = b
    this.came = now
  }
  /** wheel and finger, before Lenis gets them. false: they were for the film */
  take({ deltaX, deltaY, event: e }) {
    if (e.ctrlKey || this.lenis.isStopped || (e.target.closest && e.target.closest('[data-lenis-prevent]'))) return true
    const touch = e.type.startsWith('touch')
    if (e.type === 'touchstart') {
      this.hand = e.touches.length > 1 ? false : null
      this.pushed = -1e4 // a new touch is always meant
      return true
    }
    if (e.type === 'touchend') {
      const mine = this.hand
      this.hand = null
      if (mine) this.push(deltaY * 6)
      return !mine
    }
    if (this.cutting) {
      if (e.cancelable) e.preventDefault()
      return false
    }
    const side = Math.abs(deltaX) > Math.abs(deltaY),
      way = Math.sign(deltaY),
      ours = !side && way && this.inside && !this.free(way)
    if (touch) {
      if (e.touches.length > 1) this.hand = false
      if (this.hand === null && (deltaX || deltaY)) this.hand = !!ours && e.cancelable
      if (!this.hand) return true
    } else if (!ours) {
      const late = this.late() // asked every time, so that it also knows the wheel that comes up from below
      if (!late || way < 0 || side || !this.inside) return true
      if (e.cancelable) e.preventDefault()
      return false
    } // a finger belongs to one of the two from its first movement on
    if (e.cancelable) e.preventDefault()
    this.push(touch ? deltaY * 1.3 : deltaY)
    return false
  }
  key(e) {
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.altKey ||
      this.lenis.isStopped ||
      !this.inside ||
      e.target.closest('input, textarea, select, [data-lenis-prevent]') ||
      (e.key === ' ' && e.target.closest('a, button, summary, [role=slider]'))
    )
      return
    const h = innerHeight,
      px = { ArrowDown: 60, ArrowUp: -60, PageDown: h, PageUp: -h, ' ': e.shiftKey ? -h : h }[e.key]
    if (!px || this.free(px)) return
    e.preventDefault()
    this.push(px)
  }
  tick(dt) {
    const L = this.lenis,
      y = scrollY,
      now = performance.now()
    if (this.fresh) {
      this.fresh = false
      this.run = 0
      this.g = this.goal = this.of(y)
      this.v = 0
      this.y = y
      return this.g
    }
    if (L.isScrolling === 'smooth') {
      const g = this.of(y)
      this.run = 0
      if (this.auto || y > this.film.b) {
        this.v = dt ? clamp((g - this.g) / dt, -SPEED, SPEED) : 0
        this.g = this.goal = g
        this.y = y
        return g
      }
      const to = this.of(L.targetScroll)
      this.set(y)
      this.goal = clamp(to, this.g - AHEAD, this.g + AHEAD) // the wheel has brought the page up into the film
      this.land(now)
      if (this.goal !== this.climb.b) this.g = this.of(y)
    } else {
      this.auto = false
      if (Math.abs(y - this.y) > 2) {
        // the browser itself: the scroll bar, a finger that came from below, a search in the page
        const below = device.touch || this.y > this.film.b + 1 || now - this.came < LONGEST
        this.y = y
        this.native = now
        const g = this.of(y)
        if (y > this.film.b) {
          this.g = this.goal = g
          this.v = 0
          this.run = 0
          return g
        }
        if (!this.cutting) {
          if (Math.abs(g - this.g) > (device.touch ? 9 : TAKE)) this.cut()
          else if (!this.run) {
            this.goal = device.touch ? clamp(g, this.g - AHEAD, this.g + AHEAD) : g
            if (below) this.land(now)
          }
        }
      }
    }
    if (this.cutting || L.isStopped || y > this.film.b + 1) return this.g
    const { a, b } = this.climb
    // the film never rests in the climb: whatever brings it there, it goes on to the end of it
    if (!this.run && this.goal > a + 0.002 && this.goal < b - 0.002 && this.g > a - 0.002)
      this.start(this.goal < this.g ? -1 : 1)
    const goal = Math.min(this.goal, Math.max(this.g, this.hold())),
      way = goal - this.g
    // up the climb nothing slows down at the end: the camera does that itself
    this.v += ((this.run > 0 ? SPEED : clamp(way * BRAKE, -SPEED, SPEED)) - this.v) * (1 - Math.exp(-dt * START))
    const was = this.g
    if (this.run > 0 ? way <= this.v * dt : Math.abs(way) < 6e-4 && Math.abs(this.v) < 0.006) {
      this.g = goal
      this.v = 0
      if (this.run && goal === this.goal) {
        if (this.run > 0) this.came = now
        this.run = 0
      }
    } else this.g = clamp(this.g + this.v * dt, 0, this.total)
    if (now - this.native > REST && (this.g !== was || Math.abs(y - this.at(this.g)) > 2)) this.set(this.at(this.g))
    return this.g
  }
}
