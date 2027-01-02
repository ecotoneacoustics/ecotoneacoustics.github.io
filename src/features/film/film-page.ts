/* Starts the landing page: loading, scrolling, the film, and the links into it.
   The film is one scroll: the hall is built out of the drawing, told, shown without its finish and left through the passage. Before the entrance of the mini theatre the camera rises by itself, all rooms are seen from outside, and the page goes on below.
   Nobody is led through the small rooms. One goes into the mini theatre, the office or the classroom by choosing it (enter), its clock runs by itself. Each turn of the wheel leads on to the next scene of the room, and after the last one back to the picture of all rooms (leave), from where the scroll goes on.
   The scenes of a room, and what can be looked at from close by, are in features/film/legend.ts. */

import { gsap, ScrollTrigger } from '@/lib/gsap'
import { $, $$, easeInOut } from '@/lib/dom'
import { clamp, lerp, smooth } from '@/lib/math'
import type { Scope } from '@/lib/scope'
import { device, exactSize } from '@/engine/core/device'
import { openStage, type FilmStage } from '@/engine/film/open-stage'
import { freshCanvas } from '@/engine/core/thread'
import { startFilmWorker } from '@/engine/film/remote-stage'
import { createFilmState, filmStore, type FilmState } from '@/engine/film/state'
import { BEATS, beat, filmTime, middleOf, sceneOf, scenesIn } from '@/engine/film/stories'
import { BLUEPRINT } from '@/engine/scene/blueprint-settings'
import { Annotation } from '@/features/film/annotation'
import { ChapterList, ROOMS } from '@/features/film/chapter-list'
import { Comparison } from '@/features/film/comparison'
import { Curtain } from '@/features/film/curtain'
import { FilmClock } from '@/features/film/film-clock'
import { Gates } from '@/features/film/gates'
import { playIntro } from '@/features/film/intro'
import { Legend } from '@/features/film/legend'
import { Pace } from '@/features/film/pace'
import { buildReel, createReels } from '@/features/film/reels'
import { rooms as roomOf, told } from '@/features/film/reels/marks'
import { WALL } from '@/features/film/reels/office'
import type { Need, Reel } from '@/features/film/reels/types'
import { MODEL, STILL, WAY } from '@/features/film/zoom'
import { toggleMenu } from '@/features/navigation/header'
import { keepPlace, visit } from '@/features/navigation/visit'
import { beginOpening, openWithPicture } from '@/features/opening/opening'
import { canPlayFilm } from '@/features/opening/first-paint'
import { jumpTo, smooth as scroller, startSmoothScroll } from '@/features/scroll/smooth-scroll'

const NAMES = ['', 'the auditorium', 'the office', 'the classroom', 'the mini theatre']
/** which piece of the model a reel plays in */
const PIECE = [0, 0, 2, 3, 1]
/** a turn of the wheel or a swipe of this many pixels leads on in a room */
const PUSH = 90
/** milliseconds until the next turn of the wheel counts: the camera is nearly there by then */
const PAUSE = 1000

/** the numbers of the picture on the way out of a room: S = where it began, p = how far it is, at = how deep in the room, now = clock of its reel */
function wayOutNumbers(S: FilmState, p: number, at: number): any {
  const T: any = MODEL
  const plain: any = createFilmState(T)
  const from: any = S
  const s: any = { ...S }
  const into = PIECE[S.reel]
  const k = smooth(clamp(p / 0.45))
  for (const n in plain) if (typeof plain[n] === 'number') s[n] = lerp(from[n], plain[n], k)
  for (const n of ['cutaway', 'model', 'hallOn', 'theatre', 'office', 'classroom']) s[n] = T[n]
  for (const n of ['fx', 'fy', 'fz', 'fr', 'sxx', 'syy', 'szz', 'spotSize', 'place', 'draw']) s[n] = from[n]
  const up = clamp(p / 0.42)
  for (const i of [1, 2, 3]) {
    s['roof' + i] = i === into ? from['roof' + i] * (1 - smooth(clamp((up - 0.15) / 0.85))) : 0
    s['up' + i] = i === into ? from['up' + i] + 1.7 * up * up : 0
  }
  s.t = S.t
  s.reel = S.reel
  s.into = into
  s.B = null
  s.split = 1
  s.ways = S.ways && p < 0.55 ? 1 : 0
  s.passage = 0
  s.dive = at * (1 - (p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p)))
  s.table = lerp(S.table, 1, smooth(clamp((p - 0.1) / 0.4)))
  s.names = smooth(clamp((p - 0.86) / 0.14))
  return s
}

export function mountFilm(scope: Scope): void {
  const html = document.documentElement
  const filmOn = canPlayFilm()
  /** there is no 3D here, or it failed: the same page with pictures */
  let flat = !filmOn
  if (filmOn) html.classList.add('film')
  scope.end(() => html.classList.remove('film', 'drawn-here'))
  const worker = filmOn ? startFilmWorker() : null // the 3D begins to load right away
  scope.end(() => worker?.terminate())
  const opening = beginOpening(scope, { again: filmOn })
  filmStore.state = createFilmState()

  const hall: HTMLElement = $('.hall')
  const have: Record<Need, boolean> = { ready: false, shell: false, rooms: false, ways: false }
  const reels = createReels()
  const clock = new FilmClock(reels[0], hall)
  const { film, stop, total } = clock
  const curtain = new Curtain(scope)
  const list = new ChapterList(scope)
  const halves = new Comparison(scope, hall)
  scope.end(() => reels.forEach((r) => r.film?.kill()))

  let stage: FilmStage | null = null
  let pace: Pace | null = null
  let gates: Gates | null = null
  let words: Annotation | null = null
  let legend: Legend | null = null
  /** the reel on screen, or none when a page covers the picture */
  let reel: Reel | null = null
  /** the time on its clock */
  let now = 0
  /** the room one has gone into, and its clock. While it is open the page stands still */
  let room: Reel | null = null
  const roomClock = { t: 0 }
  /** pictures drawn so far */
  let drawn = 0
  let started = false
  /** on the way into a room or out of it */
  let busy = false
  let flight: { numbers(): object } | null = null
  /** the keyboard was used last */
  let keys = false

  // ---------------------------------------------------------------- scrolling
  const wish = (id: string) => (flat ? null : clock.wish(id))
  const placeOf = (id: string): number | null => {
    const g = wish(id)
    if (g !== null) return clock.yOf(g)
    const el = document.getElementById(id)
    return el ? el.getBoundingClientRect().top + scrollY : null
  }
  const jump = (y: number) => {
    scroller.lenis?.resize()
    if (scroller.lenis) scroller.lenis.scrollTo(y, { immediate: true, force: true })
    else jumpTo(y)
    if (pace) pace.fresh = true // the next picture is somewhere else: do not play up to there
  }
  /** waits until the new place has been drawn */
  const shown = async (wanted: () => boolean) => {
    const n = drawn
    const since = performance.now()
    while (wanted() && drawn < n + 3 && performance.now() - since < 1500) await scope.wait(30)
  }
  /** waits until everything has arrived that the film needs at a place, or a room */
  const loaded = async (g: number, r = clock.reel) => {
    const needs = r.gates.filter((q) => q[0] < g)
    while (stage && needs.some((q) => !have[q[1]])) await scope.wait(60)
    r.limit = Math.max(r.limit, g)
  }
  const dark = async (where: () => number | null) => {
    if (pace) pace.cutting = true // the browser may move the page as well (back button): this way goes first
    await curtain.close(0.34)
    quit()
    const y = where()
    if (y !== null) {
      if (y < film.b + 1) await loaded(clock.gOf(y))
      const ready = shown(() => y < film.b + 1)
      jump(y)
      await ready
    }
    if (pace) {
      pace.cutting = false
      if (y === null) pace.fresh = true
    }
    curtain.open(0.16)
  }
  /** the scroll bar was pulled, or something else made the page jump: go dark until it rests, and come back there */
  const cut = async () => {
    pace!.cutting = true
    await curtain.close(0.24)
    while (performance.now() - pace!.native < 170) await scope.wait(40)
    if (clock.inside()) await loaded(clock.gOf(scrollY))
    pace!.fresh = true
    await shown(() => clock.inside())
    pace!.cutting = false
    curtain.open(0.1)
  }
  async function go(y: number | null, quick = false, wanted = () => true) {
    if (y === null) return
    const { lenis } = scroller
    const far = Math.abs(y - scrollY) / innerHeight
    const steps = !flat && clock.inside() && y < film.b + 1 ? Math.abs(clock.gOf(y) - clock.gOf(scrollY)) : 0
    if (room) await dark(() => y)
    else if (quick) jump(y)
    else if (device.reduced || !lenis) scrollTo({ top: y, behavior: device.reduced ? 'instant' : 'smooth' })
    else if (far > 9 || steps > 2.6) await dark(() => (wanted() ? y : null))
    else if (steps) {
      // about the pace of the film
      pace!.auto = true
      lenis.scrollTo(y, {
        duration: Math.max(1.1, steps * 1.25),
        easing: (t) => 0.5 - Math.cos(Math.PI * t) / 2,
        lock: false,
      })
    } else lenis.scrollTo(y, { duration: clamp(0.9 + far * 0.26, 1.1, 5), easing: easeInOut, lock: false })
  }

  // ---------------------------------------------------------------- links into the rooms and out of them
  const say = (text: string) => {
    $('#said').textContent = text
  }
  /** what the browser keeps of the place one leaves, for its back button and when the page is loaded again */
  const here = () =>
    flat || !started ? null : clock.inside() ? { g: clock.gOf(scrollY), room: room?.id } : { y: scrollY }
  const note = () => {
    const place = here()
    if (place) history.replaceState(place, '')
  }
  /** the clock of the room that is open goes on to a time, or back */
  const play = (to: number, duration = Math.abs(to - roomClock.t) * 1.05, ease = 'sine.inOut') => {
    gsap.killTweensOf(roomClock)
    return scope.hold(gsap.to(roomClock, { t: to, duration, ease }))
  }
  /** the room is there, at a time on its clock. The page stands still while it is open */
  function open(r: Reel, t: number) {
    scroller.lenis!.stop()
    buildReel(r)
    roomClock.t = t
    room = r
    r.box!.classList.add('on')
    html.classList.add('in-room')
  }
  /** the room is closed at once: behind the curtain, or after the flight out of it */
  function quit() {
    if (!room) return
    legend!.end()
    gsap.killTweensOf(roomClock)
    room.box!.classList.remove('on')
    html.classList.remove('in-room')
    room = null
    pace!.fresh = true
    scroller.lenis!.start()
  }
  /** Into a room, by way of the picture of all rooms: from there it is one flight. From everywhere else the picture goes dark first. tell: what to look at there */
  async function enter(i: number, tell: string | null = null) {
    const r = reels[i - 1]
    if (room === r) return show(tell)
    busy = true
    gates!.held = true
    const y = clock.yOf(stop)
    if (!room && scrollY > y + 1 && scrollY < film.b + film.h * 0.9) {
      // the page below is already on its way over the picture: it goes down again first
      scroller.lenis!.scrollTo(y, { duration: 0.5, easing: easeInOut, force: true })
      await scope.wait(540)
      pace!.fresh = true
    } else if (room || !clock.atStop()) await dark(() => clock.yOf(stop))
    await loaded(r.to, r)
    open(r, r.from)
    r.box!.focus({ preventScroll: true })
    say(`You are in ${NAMES[i]}. Scroll to see what is in it. Press Escape to go back to all rooms.`)
    gates!.held = false
    gates!.point(-1)
    gates!.seen(ROOMS[i])
    still = performance.now()
    busy = false
    // the camera goes down into the room, then the room is completed
    gsap.to(roomClock, {
      t: 0,
      duration: 2.7,
      ease: 'sine.in',
      onComplete: () => void gsap.to(roomClock, { t: r.rest, duration: 2.5, ease: 'sine.out' }),
    })
    if (!tell) return
    while (room === r && !busy && roomClock.t < 1) await scope.wait(60)
    if (room === r && !busy) show(tell)
  }
  /** something in the room that is open, or null: all of it */
  async function show(tell: string | null) {
    const { rest } = room!
    if (tell === 'partition') {
      legend!.close()
      return void play(WALL.shut)
    }
    if (!tell) legend!.close()
    if (roomClock.t > rest! + 0.01) await play(rest!, 1)
    if (tell) legend!.to(tell)
  }
  /** the buttons around the movable wall */
  const wall: Record<string, () => void> = {
    partition: () => void play(WALL.shut),
    divider: () => void play(WALL.near),
    async rest() {
      await play(WALL.back)
      roomClock.t = room!.rest! // the picture is the same as before the wall came out
    },
  }
  for (const b of $$('[data-play]')) scope.on(b, 'click', () => room && !busy && wall[b.dataset.play!]())
  /** one step on or back, for the wheel, a swipe, and the keys that scroll: what is open closes, then the scenes of the room follow each other, and at both ends the room is left */
  function step(way: number) {
    if (!room || busy || performance.now() - still < PAUSE) return
    const scenes = scenesIn(room.i)
    const at = legend!.scene ? scenes.indexOf(legend!.scene) : -1
    const next = at + Math.sign(way)
    if (next >= 0 && roomClock.t < room.rest! * 0.6) return // the room is still being completed
    still = performance.now()
    if (legend!.on) return legend!.back()
    if (roomClock.t > room.rest! + 0.3) {
      // the movable wall: on to the next picture of it, or back
      const near = roomClock.t > (WALL.shut + WALL.near) / 2
      if (way > 0) return near ? wall.rest() : wall.divider()
      return void (near ? play(WALL.shut) : play(room.rest!))
    }
    if (scenes[next]) return legend!.show(scenes[next])
    if (at === 0) return legend!.close()
    if (roomClock.t > -WAY * 0.4) void travel('spaces')
  }
  /** when something was done last. What a wheel or a finger still sends after that does not count */
  let still = 0
  /** Out of a room, or out of the hall, to the picture of all rooms: the room goes back to how it stands in the model while the camera rises out of it. This runs by itself, it takes two seconds */
  async function leave() {
    const r = reel!
    if (filmStore.state.near > 0.02) {
      // the flight begins where the camera stands in the whole room
      busy = true
      if (room) legend!.close(true)
      else await dark(() => clock.yOf(stop))
      if (!room) {
        busy = false
        return
      }
      await scope.wait(780)
    }
    const S = { ...filmStore.state }
    const view = $('.view', r.box!)
    const hidden = !!(S.passage || S.shell || S.strip || !have.rooms || (r.i === 1 && now < 1))
    const at = S.model > 0 ? S.dive : 1
    const end = () => clock.yOf(stop)
    const fading = [view, '.told', `.veil-${r.id} .shade-corner`] as any
    busy = true
    list.toggle(false)
    scroller.lenis!.stop()
    gsap.killTweensOf(roomClock)
    gsap.to(fading, { opacity: 0, duration: 0.24, ease: 'power1.out' })
    if (hidden) await dark(end)
    else {
      const f = { p: 0 }
      flight = { numbers: () => wayOutNumbers(S, f.p, at) }
      if (at > 0.02) await scope.hold(gsap.to(f, { p: 1, duration: 0.5 + 1.7 * at, ease: 'none' }))
      quit()
      scroller.lenis!.stop()
      jump(end())
      await scope.wait(40)
      flight = null
    }
    gsap.killTweensOf(fading, 'opacity')
    gsap.set([view, '.told'], { clearProps: 'opacity' })
    busy = false
    say('All rooms from outside. Choose a room, or scroll on.')
    if (keys) $(`[data-gate=${ROOMS[r.i]}]`).focus({ preventScroll: true })
    await rest()
  }
  /** the wheel of a trackpad goes on for a moment after the hand has left it. It should not push the picture away again */
  let wheel = 0
  let pushed = 0
  /** something that scrolls by itself, like long words on a small screen */
  const scrolls = (e: Event) => {
    const box = (e.target as Element).closest?.('[data-lenis-prevent]')
    return !!box && box.scrollHeight > box.clientHeight + 1
  }
  scope.on(
    window,
    'wheel',
    (e) => {
      const since = performance.now() - wheel
      wheel = performance.now()
      if (!room || e.ctrlKey) return
      if (scrolls(e)) return
      if (e.cancelable) e.preventDefault()
      if (since > 180) pushed = 0
      if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return
      // a wheel that is still running out after the last step does not do the next one
      if (wheel - still < 700) still = Math.max(still, wheel - 480)
      pushed += e.deltaY * (e.deltaMode === 1 ? 32 : 1)
      if (Math.abs(pushed) < PUSH) return
      step(pushed)
      pushed = 0
    },
    { passive: false },
  )
  let finger: number | null = null
  scope.on(
    window,
    'touchstart',
    (e) => {
      finger = room && e.touches.length === 1 && !scrolls(e) ? e.touches[0].clientY : null
    },
    { passive: true },
  )
  scope.on(
    window,
    'touchend',
    (e) => {
      if (finger === null) return
      const way = finger - e.changedTouches[0].clientY
      finger = null
      if (Math.abs(way) > PUSH * 0.7) step(way)
    },
    { passive: true },
  )
  scope.on(window, 'keydown', (e) => {
    if (!room || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || scrolls(e)) return
    const way = { ArrowDown: 1, PageDown: 1, ' ': 1, ArrowUp: -1, PageUp: -1, Home: -1, End: 1 }[e.key as string]
    if (!way || (e.target as Element).closest('input, .where') || (e.key === ' ' && e.target.closest('a, button')))
      return
    e.preventDefault()
    step(way)
  })
  const rest = async () => {
    const { lenis } = scroller
    if (device.touch) return lenis!.start()
    const since = performance.now()
    do await scope.wait(60)
    while (performance.now() - since < 1300 && performance.now() - Math.max(wheel, since) < 200)
    lenis!.start()
  }
  /** is the camera inside a room, or on the way in or out? */
  const inside = () => !!reel && !busy && (reel === room ? now > -WAY + 0.05 : now > 0.95 && now < reel.out)
  /** follows a link, or the browser's back button. place: where one was before */
  let next: [string, boolean, any] | null = null
  async function travel(id: string, push = true, place: any = null): Promise<void> {
    if (busy) {
      next = [id, push, place]
      return
    }
    if (push) {
      note()
      if (location.hash !== '#' + id) history.pushState({}, '', '#' + id)
    }
    const open3d = !flat && !!scroller.lenis
    const part = told[id]
    const i = roomOf[id] ?? (part ? beat(part).reel : 0)
    if (place?.room) await enter(ROOMS.indexOf(place.room))
    else if (place?.g !== undefined)
      await (room && Math.abs(place.g - stop) < STILL / 2 ? leave() : go(clock.yOf(place.g)))
    else if (place?.y !== undefined) await go(place.y)
    else if (open3d && i > 1) await enter(i, id === 'partition' ? id : part)
    else if (open3d && part) {
      // in the hall: to the scene it is told in, then to the component
      const scene = sceneOf(beat(part))
      if (room || legend!.scene !== scene || !clock.inside()) await go(clock.yOf(middleOf(scene)))
      const since = performance.now()
      while (Math.abs(now - middleOf(scene)) > 0.06 && performance.now() - since < 4500) {
        if (legend!.scene === scene && !pace!.auto) break
        await scope.wait(60)
      }
      if (!room && legend!.scene === scene) legend!.to(part)
    } else if (open3d && id === 'spaces' && inside()) await leave()
    else {
      if (flat && i > 1) $$('.room').forEach((e) => e.classList.toggle('chosen', e.id === reels[i - 1].id))
      if (!room) legend?.back()
      await go(placeOf(part && flat ? 'in-' + part : id || 'home'))
    }
    if (next && !busy) {
      const n = next
      next = null
      void travel(...n)
    }
  }
  scope.on(document, 'click', (e) => {
    const a = e.target.closest('a[href^="#"]')
    if (!a || e.metaKey || e.ctrlKey) return
    const id = a.getAttribute('href').slice(1)
    if (placeOf(id) === null && !roomOf[id] && !told[id]) return
    e.preventDefault()
    toggleMenu(false)
    void travel(id)
    if (a.classList.contains('skip')) {
      const h = document.getElementById(id)!
      h.tabIndex = -1
      h.focus({ preventScroll: true })
    }
  })
  if (filmOn) {
    history.scrollRestoration = 'manual'
    scope.end(() => {
      history.scrollRestoration = 'auto'
    })
    scope.on(window, 'popstate', (e) => {
      if (started && visit.stays()) void travel(location.hash.slice(1), false, e.state)
    })
    keepPlace(scope, here)
  }
  scope.on(
    window,
    'keydown',
    (e) => {
      keys = true
      if (e.key !== 'Escape') return
      if (list.isOpen || $('#menu').classList.contains('open')) return
      if (legend?.on) legend.back()
      else if (inside()) void travel('spaces')
    },
    { capture: true },
  )
  scope.on(
    window,
    'pointerdown',
    () => {
      keys = false
    },
    { capture: true },
  )

  // ---------------------------------------------------------------- the film
  /** no 3D here: the same page with pictures */
  function stillPage() {
    flat = true
    void opening.open()
    html.classList.remove('film', 'drawn-here', 'in-room')
    $$('.chapter, .chapter *, .shade, .steps, .divider, .gates, .gates *').forEach((e) => e.removeAttribute('style'))
    ScrollTrigger.refresh()
  }
  function glide() {
    const lenis = startSmoothScroll(scope)
    clock.measure()
    pace = new Pace(scope, {
      lenis,
      film,
      total,
      climb: { a: reels[0].out - 0.35, b: stop }, // from just before the camera stands at the entrance
      cut,
      hold: () => {
        const q = reels[0].gates.find((q) => !have[q[1]])
        return q ? q[0] : total
      },
    })
  }
  /** the picture leans a little with the mouse, and the light on the walls follows it while they are told */
  function hover(stage: FilmStage) {
    if (device.touch) return
    let x = 0
    let y = 0
    let over = 1
    let moved = false
    /** the components on which the light follows the mouse */
    const LIT = ['hall-ceiling', 'hall-walls']
    scope.on(
      window,
      'pointermove',
      (e) => {
        x = (e.clientX / innerWidth) * 2 - 1
        y = (e.clientY / innerHeight) * 2 - 1
        over = 1
        moved = true
      },
      { passive: true },
    )
    scope.on(document, 'pointerleave', () => {
      x = y = over = 0
      moved = true
    })
    scope.tick(() => {
      if (!moved || !reel) return
      moved = false
      const on = !!legend?.on && legend.part < 0 && LIT.includes(legend.on.id)
      stage.lean(x, y, over)
      stage.point(on ? x : 9, on ? -y : 9)
    })
  }

  async function start() {
    const began = performance.now()
    await new Promise<void>((ok) => scope.frame(() => scope.delay(ok, 30)))
    const S: FilmStage = (stage = await openStage(freshCanvas($('#scene')), worker, () =>
      html.classList.add('drawn-here'),
    ))
    scope.end(() => S.dispose())
    if (!scope.alive) return
    let width = innerWidth
    let placed: any = {}
    let late = 0
    const settle = (q: any) => {
      const e = q.el && q.el.getBoundingClientRect()
      const y = q.g !== undefined ? clock.yOf(q.g) : e && e.height ? e.top + scrollY + q.part * e.height : null
      if (y !== null) jump(y)
    }
    const place = () => {
      if (innerWidth !== width || busy) return
      if (scrollY < film.b + 1) {
        placed = { g: clock.gOf(scrollY) }
        return
      }
      const el = $$('main > [data-tone]:not(.reel), .end').find((e) => e.getBoundingClientRect().bottom > 80)
      const e = el?.getBoundingClientRect()
      placed = el ? { el, part: -e.top / e.height } : {}
    }
    let noted = 0
    scope.on(
      window,
      'scroll',
      () => {
        if (!noted)
          noted = scope.frame(() => {
            noted = 0
            place()
          })
      },
      { passive: true },
    )
    legend = new Legend(scope, say)
    words = new Annotation(scope, $('.told'), legend)
    gates = new Gates(scope, $('.gates'))
    // with the keyboard one gets to the names from anywhere on the page, and the picture follows
    scope.on($('.gates'), 'focusin', () => {
      if (keys && !busy && !gates!.live)
        void go(clock.yOf(stop), false, () => $('.gates').contains(document.activeElement))
    })
    const bars = scope.put(document.createElement('i')) // as high as the screen with the bars of the browser out
    bars.style.cssText =
      'position:absolute;top:0;width:0;height:100vh;height:100svh;visibility:hidden;pointer-events:none'
    let high = innerHeight
    scope.on(window, 'resize', () => {
      if (innerHeight === high) return
      high = innerHeight
      words!.size()
      gates!.size()
    }) // the bars came or went: the words stand at another height, the picture stays
    const size = () => {
      const back = innerWidth !== width ? placed : null
      width = innerWidth // the phone was turned: the page has another length now, but the visitor stays at the same place
      S.size(...exactSize(hall))
      words!.size()
      gates!.size()
      S.fit(words!.tops(hall.clientHeight, Math.max(0, $('.view').offsetHeight - bars.offsetHeight)))
      clock.measure()
      if (back) {
        settle(back)
        scope.delay(() => settle(back), 380)
      }
    }
    for (const r of reels) {
      r.box = document.getElementById(r.id)
      r.limit = r.i === 1 ? r.gates[0][0] : r.from
    }
    reels[0].box!.style.setProperty('--steps', total.toFixed(3)) // the page is as long as the film
    buildReel(reels[0])
    size()
    S.onDraw = (cut: number, spots: any, points: any) => {
      drawn++
      halves.seam(cut)
      const s = filmStore.state
      if (reel) words!.draw(spots, reel.i, now, flight ? 0 : s.near)
      gates!.draw(points, reel ? s.names : 0, s.dive === 0)
    }
    scope.after(document.fonts.ready, () => {
      words!.size()
      gates!.size()
    })
    scope.size(hall, size)
    scope.watch(new ResizeObserver(clock.measure)).observe(document.body)
    ScrollTrigger.addEventListener('refresh', clock.measure)
    scope.end(() => ScrollTrigger.removeEventListener('refresh', clock.measure))
    const chapters = () => list.update(reel, now, scrollY < film.b + 2 && !flight, legend!.on?.id ?? null)
    /** another reel, or none when a page covers the film. The one before it is left at its end or at its beginning, so none of its words stay */
    const turn = (r: Reel | null) => {
      if (reel) reel.film!.time(reel.i > 1 ? reel.from : reel.to)
      reel = r
      hall.classList.toggle('asleep', !r)
      for (const q of reels) $('.veil-' + q.id).style.visibility = q === r ? 'visible' : 'hidden'
      if (!r) {
        chapters()
        legend!.end()
        words!.draw([], 0, 0, 0)
        gates!.draw(null, 0)
        return
      }
      buildReel(r)
      r.now = null
      legend!.redraw() // the names of the rooms are put where the picture says, and it is still the one from before the page covered it
      const q = r.gates.find((q) => !have[q[1]])
      r.limit = Math.max(r.limit, q ? q[0] : r.to)
    }
    let bounds = innerWidth * innerHeight
    let sized = 0
    scope.tick((t, ms) => {
      const y = scrollY
      const dt = Math.min(ms / 1000, 0.1)
      if (y >= film.b + film.h - 2 && !room) {
        if (reel) turn(null)
        return
      }
      if (room) {
        if (!scroller.lenis!.isStopped) scroller.lenis!.stop() // the menu lets it run again
        if (innerWidth * innerHeight !== bounds) {
          bounds = innerWidth * innerHeight
          sized = performance.now()
        }
        // the scroll bar was pulled: the picture goes dark and comes back where the page is now
        if (!busy && Math.abs(clock.gOf(y) - stop) > STILL / 2 + 0.05 && performance.now() - sized > 800) {
          busy = true
          void dark(() => scrollY).then(() => (busy = false))
        }
      }
      const r = room ?? reels[0]
      const g = room ? 0 : pace!.tick(dt)
      if (r !== reel) turn(r)
      const to = room ? roomClock.t : g
      const gate = r.gates.find((q) => !have[q[1]])
      const end = gate ? Math.max(r.from, gate[0]) : r.to
      if (r.limit < end) {
        r.limit = Math.min(end, r.limit + dt * Math.max(2.4, (to - r.limit) * 1.6))
        if (r.limit >= to + 1) r.limit = end
      } // whatever arrives late is caught up with, not jumped to
      now = Math.min(to, r.limit)
      if (r.now !== now) {
        r.film!.time(now)
        r.now = now
      }
      const s: any = filmStore.state
      Object.assign(s, r.s)
      legend!.apply(s, room ? 0 : now)
      if (flight) Object.assign(s, flight.numbers())
      if (s.names > 0) for (const k in gates!.numbers) s[k] = lerp(s[k], gates!.numbers[k], s.names)
      else if (gates!.shown) gates!.draw(null, 0) // the part below the pointer
      halves.apply(s, now, r.i === 1)
      chapters()
      late += dt
      if (!device.touch || late > 0.0105) {
        S.frame(late)
        late = 0
      } // phones and tablets: at most 60 pictures a second, also where the screen could show 120. That saves battery and heat
    })
    Object.assign(filmStore.state, reels[0].s)
    S.draft(BLUEPRINT)
    await scope.hold(S.start())
    hover(S)
    // where this visit begins: at the top, at a link, or where the browser was before
    const kept: any = (visit.returns() && history.state) || {}
    const from = location.hash.slice(1)
    const part = told[from]
    const known = kept.g !== undefined || kept.y !== undefined
    const into = kept.room ? ROOMS.indexOf(kept.room) : known ? 0 : (roomOf[from] ?? (part ? beat(part).reel : 0))
    const first: number =
      kept.g !== undefined
        ? kept.g
        : kept.y !== undefined
          ? 0
          : into > 1
            ? stop
            : part
              ? middleOf(sceneOf(beat(part)))
              : wish(from) || 0
    const idle = () => new Promise<void>((ok) => scope.idle(ok))
    const deep = first > 0.5
    const loading = scope.hold(S.load()).then(() => {
      have.ready = true
    })
    const load = { shell: () => S.loadShell(), rooms: () => S.loadRooms(), ways: () => S.loadWays() }
    // everything else arrives in the order it is needed, behind the opening
    const others = loading.then(async () => {
      if (!deep) await scope.wait(1200)
      const order = first > stop - 3 ? (['rooms', 'ways', 'shell'] as const) : (['shell', 'rooms', 'ways'] as const)
      for (const n of order) {
        if (!deep) await idle()
        await scope.hold(load[n]())
        have[n] = true
      }
    })
    others.catch((e) => console.error(e))
    loading.catch((e) => {
      console.error(e)
      stillPage()
    })
    // the curtain opens when the hall is ready, or a little earlier on a slow line: the rest arrives behind the opening
    await Promise.race([loading, scope.wait(Math.max(0, 900 - (performance.now() - began)))])
    await loaded(first)
    await scope.hold(document.fonts.ready)
    await opening.formed // the logo is always seen complete
    ScrollTrigger.refresh()
    if (kept.y !== undefined) jump(kept.y)
    else if (first) jump(clock.yOf(first))
    else if (from && placeOf(from) !== null) void go(placeOf(from), true)
    started = true
    void opening.open()
    scope.run(() => playIntro(reels[0], opening.on))
    if (into > 0 && (into > 1 || part))
      scope.delay(() => {
        // a link into a room, or to something in it
        if (Math.abs(clock.gOf(scrollY) - first) > 0.1 || busy) return
        if (into > 1) void travel(kept.room ?? from, false)
        else if (part) legend!.to(part)
      }, 900)
    await scope.wait(900)
    for (const r of reels) {
      await idle()
      buildReel(r)
    } // the timelines of the other reels, one at a time, while nothing else is going on
  }

  if (!filmOn) {
    openWithPicture(scope, opening)
    return
  }
  glide()
  start().catch((e) => {
    console.error(e)
    stillPage()
    if (location.hash) void go(placeOf(location.hash.slice(1)), true)
  })
  if (process.env.NEXT_PUBLIC_DEBUG) {
    // for the tests: see where the film is, and go anywhere
    const at = async (i: number, t: number) => {
      quit()
      jump(clock.yOf(i > 1 ? stop : t))
      if (i === 1) return
      reels[i - 1].limit = reels[i - 1].to
      open(reels[i - 1], t)
    }
    const numbers = { now: () => now, reel: () => reel?.i ?? 0, busy: () => busy, stage: () => stage }
    const parts = { store: filmStore, build: buildReel, reels, Annotation, filmTime, BEATS, STILL, WAY }
    Object.assign(window, {
      gsap,
      film: { at, travel, stop, clock, numbers, legend: () => legend, roomClock, ...parts },
    })
  }
}
