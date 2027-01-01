/* Starts the landing page: loading, scrolling, the film, and the links into it.
   The film has three reels (reels/) that follow each other in one scroll: the hall is built out of the drawing, auditorium and home theatre are told, the camera rises to all rooms,
   goes down into the office, rises, goes down into the classroom, rises. The scroll bar moves everything, also the ways from room to room. */

import { gsap, ScrollTrigger } from '@/lib/gsap'
import { $, $$, easeInOut } from '@/lib/dom'
import { clamp, lerp, smooth } from '@/lib/math'
import type { Scope } from '@/lib/scope'
import { device, exactSize } from '@/engine/core/device'
import { openStage, type FilmStage } from '@/engine/film/open-stage'
import { freshCanvas } from '@/engine/core/thread'
import { startFilmWorker } from '@/engine/film/remote-stage'
import { createFilmState, filmStore, type FilmState } from '@/engine/film/state'
import { BEATS, beat, filmTime } from '@/engine/film/stories'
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
import type { Need, Reel } from '@/features/film/reels/types'
import { MODEL, STILL, WAY } from '@/features/film/zoom'
import { toggleMenu } from '@/features/navigation/header'
import { keepPlace, visit } from '@/features/navigation/visit'
import { beginOpening, openWithPicture } from '@/features/opening/opening'
import { canPlayFilm } from '@/features/opening/first-paint'
import { jumpTo, smooth as scroller, startSmoothScroll } from '@/features/scroll/smooth-scroll'

const NAMES = ['', 'the auditorium and mini theatre', 'the office', 'the classroom']
/** where the way into a room ends when a link leads there */
const ARRIVE = 0.3

/** the numbers of the picture on the way out of a room: S = where it began, p = how far it is, at = how deep in the room, now = clock of its reel */
function wayOutNumbers(S: FilmState, p: number, at: number, now: number): any {
  const T: any = MODEL
  const plain: any = createFilmState(T)
  const from: any = S
  const s: any = { ...S }
  const into = S.reel === 1 ? (now > filmTime(17.15, 1) ? 1 : 0) : S.reel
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
  if (filmOn) html.classList.add('film')
  scope.end(() => html.classList.remove('film', 'drawn-here'))
  const worker = filmOn ? startFilmWorker() : null // the 3D begins to load right away
  scope.end(() => worker?.terminate())
  const opening = beginOpening(scope, { again: filmOn })
  filmStore.state = createFilmState()

  const hall: HTMLElement = $('.hall')
  const have: Record<Need, boolean> = { ready: false, shell: false, rooms: false, ways: false }
  const reels = createReels()
  const clock = new FilmClock(reels, hall)
  const { film, stops, total } = clock
  const curtain = new Curtain(scope)
  const list = new ChapterList(scope)
  const halves = new Comparison(scope, hall)
  scope.end(() => reels.forEach((r) => r.film?.kill()))

  let stage: FilmStage | null = null
  let pace: any = null
  let gates: any = null
  let words: any = null
  let legend: any = null
  /** the reel on screen, or none when a page covers the picture */
  let reel: Reel | null = null
  /** the time on its clock */
  let now = 0
  /** pictures drawn so far */
  let drawn = 0
  let started = false
  /** on the way into a room or out of it, without the scroll bar */
  let busy = false
  let flight: { numbers(): object } | null = null
  /** the keyboard was used last */
  let keys = false

  // ---------------------------------------------------------------- scrolling
  const wish = (id: string) => (filmOn ? clock.wish(id) : null)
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
  /** waits until everything has arrived that the film needs at a place */
  const loaded = async (g: number) => {
    const r = clock.reelAt(g)
    const t = clock.timeAt(r, g)
    const needs = r.gates.filter((q) => q[0] < t)
    while (stage && needs.some((q) => !have[q[1]])) await scope.wait(60)
    r.limit = Math.max(r.limit, t)
  }
  const dark = async (where: () => number | null) => {
    if (pace) pace.cutting = true // the browser may move the page as well (back button): this way goes first
    await curtain.close(0.34)
    const y = where()
    if (y !== null) {
      if (y < film.b) await loaded(clock.gOf(y))
      const ready = shown(() => y < film.b)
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
    pace.cutting = true
    await curtain.close(0.24)
    while (performance.now() - pace.native < 170) await scope.wait(40)
    if (clock.inside()) await loaded(clock.gOf(scrollY))
    pace.fresh = true
    await shown(() => clock.inside())
    pace.cutting = false
    curtain.open(0.1)
  }
  async function go(y: number | null, quick = false, wanted = () => true) {
    if (y === null) return
    const { lenis } = scroller
    const far = Math.abs(y - scrollY) / innerHeight
    const steps = filmOn && clock.inside() && y < film.b + 1 ? Math.abs(clock.gOf(y) - clock.gOf(scrollY)) : 0
    if (quick) jump(y)
    else if (device.reduced || !lenis) scrollTo({ top: y, behavior: device.reduced ? 'instant' : 'smooth' })
    else if (far > 9 || steps > 2.6) await dark(() => (wanted() ? y : null))
    else if (steps) {
      // about the pace of the film
      pace.auto = true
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
  const here = () => (!filmOn || !started ? null : clock.inside() ? { g: clock.gOf(scrollY) } : { y: scrollY })
  const note = () => {
    const place = here()
    if (place) history.replaceState(place, '')
  }
  /** the way into office or classroom moves the scroll bar itself, so the visitor can take over at any moment */
  const land = (i: number) => {
    pace.auto = true
    scroller.lenis!.scrollTo(clock.yOf(clock.at(i, ARRIVE)), {
      duration: 3.2,
      easing: (t) => (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t)),
      lock: false,
      force: true,
    })
  }
  /** into a room. All three stops before the model show the same picture, so from any of them the way into any room is one flight. From everywhere else the picture goes dark first */
  async function enter(i: number) {
    busy = true
    gates.held = true
    const s = clock.stopNear()
    const off = clock.gOf(scrollY) - stops[s]
    const here = clock.inside() && Math.abs(off) <= STILL / 2 + 0.02
    const begin = stops[i - 2]
    if (i === 1) await dark(() => clock.yOf(wish('auditorium')!))
    else if (!here) await dark(() => clock.yOf(begin))
    else if (s !== i - 2) {
      await scope.hold(gsap.to('.gates', { opacity: 0, duration: 0.25, ease: 'power1.out' }))
      jump(clock.yOf(begin + clamp(off, -STILL / 2, STILL / 2)))
      gsap.to('.gates', { opacity: 1, duration: 0.25, clearProps: 'opacity' })
    }
    $(i === 1 ? '#opening' : '#' + ROOMS[i]).focus({ preventScroll: true })
    say(`You are in ${NAMES[i]}. Scroll to move through it. Escape leads back to all rooms.`)
    gates.held = false
    gates.point(-1)
    busy = false
    if (i > 1) land(i)
  }
  /** out of a room, from any place in it, to the next stop before the model: the room goes back to how it stands in the model while the camera rises out of it. This one runs by itself, it takes two seconds */
  async function leave() {
    const r = reel!
    const S = { ...filmStore.state }
    const view = $('.view', r.box!)
    const hidden = S.passage || S.shell || S.strip || !have.rooms || (r.i === 1 && now < 1)
    const at = S.model > 0 ? S.dive : 1
    const end = () => clock.yOf(stops[r.i - 1])
    const fading = [view, '.told'] as any
    busy = true
    list.toggle(false)
    scroller.lenis!.stop()
    gsap.to(fading, { opacity: 0, duration: 0.24, ease: 'power1.out' })
    if (hidden) await dark(end)
    else {
      const f = { p: 0 }
      flight = { numbers: () => wayOutNumbers(S, f.p, at, now) }
      if (at > 0.02) await scope.hold(gsap.to(f, { p: 1, duration: 0.5 + 1.7 * at, ease: 'none' }))
      jump(end())
      await scope.wait(40)
      flight = null
    }
    gsap.killTweensOf(fading, 'opacity')
    gsap.set(fading, { clearProps: 'opacity' })
    busy = false
    say('All rooms from outside. Scroll on, or choose a room.')
    if (keys) $(`[data-gate=${ROOMS[r.i]}]`).focus({ preventScroll: true })
    await rest()
  }
  /** the wheel of a trackpad goes on for a moment after the hand has left it. It should not push the picture away again */
  let wheel = 0
  scope.on(
    window,
    'wheel',
    () => {
      wheel = performance.now()
    },
    { passive: true },
  )
  const rest = async () => {
    const { lenis } = scroller
    if (device.touch) return lenis!.start()
    const since = performance.now()
    do await scope.wait(60)
    while (performance.now() - since < 1300 && performance.now() - Math.max(wheel, since) < 200)
    lenis!.start()
  }
  /** is the camera inside a room, or on the way in or out? */
  const inside = () =>
    !!reel && !busy && (reel.i > 1 || now > 0.95) && now > reel.from + STILL / 2 && now < reel.out + WAY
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
    const i = ROOMS.indexOf(id)
    if (place?.g !== undefined) await go(clock.yOf(place.g))
    else if (place?.y !== undefined) await go(place.y)
    else if (filmOn && scroller.lenis && i > 0) await enter(i)
    else if (filmOn && scroller.lenis && id === 'spaces' && inside()) await leave()
    else await go(placeOf(id || 'home'))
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
    if (placeOf(id) === null) return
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
      if (legend?.on) {
        const { knob } = legend.parts.get(legend.on)
        legend.close()
        knob.focus({ preventScroll: true })
      } else if (inside() && !list.isOpen && !$('#menu').classList.contains('open')) void travel('spaces')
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
    void opening.open()
    html.classList.remove('film', 'drawn-here')
    $$('.chapter, .chapter *, .shade, .steps, .divider, .gates').forEach((e) => e.removeAttribute('style'))
    ScrollTrigger.refresh()
  }
  function glide() {
    const lenis = startSmoothScroll(scope)
    clock.measure()
    pace = new Pace(scope, {
      lenis,
      film,
      total,
      cut,
      hold: () => {
        const r = reel || clock.reelAt(pace.g)
        const q = r.gates.find((q) => !have[q[1]])
        return q ? r.at + q[0] - r.from : total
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
    const from = beat('hall-ceiling')
    const to = beat('hall-walls')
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
      const on = reel.i === 1 && now > from && now < to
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
    words = new Annotation(scope, $('.told'))
    legend = new Legend(scope, say)
    words.press = (b: any, i: number) => {
      if (i < 0) legend.open(b)
      else legend.pick(i)
    }
    gates = new Gates(scope, $('.gates'))
    // with the keyboard one gets to the names from anywhere on the page, and the picture follows
    scope.on($('.gates'), 'focusin', () => {
      if (keys && !busy && !gates.live)
        void go(clock.yOf(stops[clock.stopNear()]), false, () => $('.gates').contains(document.activeElement))
    })
    const bars = scope.put(document.createElement('i')) // as high as the screen with the bars of the browser out
    bars.style.cssText =
      'position:absolute;top:0;width:0;height:100vh;height:100svh;visibility:hidden;pointer-events:none'
    let high = innerHeight
    scope.on(window, 'resize', () => {
      if (innerHeight === high) return
      high = innerHeight
      words.size()
      gates.size()
    }) // the bars came or went: the words stand at another height, the picture stays
    const size = () => {
      const back = innerWidth !== width ? placed : null
      width = innerWidth // the phone was turned: the page has another length now, but the visitor stays at the same place
      S.size(...exactSize(hall))
      words.size()
      gates.size()
      S.fit(words.tops(hall.clientHeight, Math.max(0, $('.view').offsetHeight - bars.offsetHeight)))
      clock.measure()
      if (back) {
        settle(back)
        scope.delay(() => settle(back), 380)
      }
    }
    for (const r of reels) {
      r.box = document.getElementById(r.id)
      r.box!.style.setProperty('--steps', (r.to - r.from).toFixed(3))
      r.limit = Math.max(r.from, r.gates[0][0])
    } // the page is as long as the film
    buildReel(clock.reel(1))
    size()
    S.onDraw = (cut: number, spots: any, points: any) => {
      drawn++
      halves.seam(cut)
      if (reel) words.draw(spots, reel.i, now, filmStore.state.near, filmStore.state.part)
      gates.draw(points, reel ? filmStore.state.names : 0, filmStore.state.dive === 0)
    }
    scope.after(document.fonts.ready, () => words.size())
    scope.size(hall, size)
    scope.watch(new ResizeObserver(clock.measure)).observe(document.body)
    ScrollTrigger.addEventListener('refresh', clock.measure)
    scope.end(() => ScrollTrigger.removeEventListener('refresh', clock.measure))
    const chapters = () => list.update(reel, now, scrollY < film.b + 2 && !flight)
    let g = 0
    /** another reel, or none when a page covers the film. The one before it is left at its end or at its beginning, so none of its words stay */
    const turn = (r: Reel | null) => {
      if (reel) reel.film!.time(r && r.i < reel.i ? reel.from : reel.to)
      reel = r
      hall.classList.toggle('asleep', !r)
      for (const q of reels) $('.veil-' + q.id).style.visibility = q === r ? 'visible' : 'hidden'
      if (!r) {
        chapters()
        words.clear()
        gates.draw(null, 0)
        return
      }
      buildReel(r)
      r.now = null
      const q = r.gates.find((q) => !have[q[1]])
      r.limit = Math.max(r.limit, q ? q[0] : r.to)
    }
    scope.tick((t, ms) => {
      const y = scrollY
      const dt = Math.min(ms / 1000, 0.1)
      if (y >= film.b + film.h - 2) {
        if (reel) turn(null)
        return
      }
      g = pace.tick(dt)
      const r = clock.reelAt(g)
      if (r !== reel) turn(r)
      const to = clock.timeAt(r, g)
      const gate = r.gates.find((q) => !have[q[1]])
      const end = gate ? gate[0] : r.to
      if (r.limit < end) {
        r.limit = Math.min(end, r.limit + dt * Math.max(2.4, (to - r.limit) * 1.6))
        if (r.limit >= to + 1) r.limit = end
      } // whatever arrives late is caught up with, not jumped to
      now = Math.min(to, r.limit)
      const moves = r.now !== now
      if (moves) {
        r.film!.time(now)
        r.now = now
      }
      const s: any = filmStore.state
      Object.assign(s, r.s)
      legend.apply(s, now)
      if (flight) Object.assign(s, flight.numbers())
      gates.stop(now > r.from + WAY + STILL ? r.i : Math.max(1, r.i - 1))
      if (s.names > 0) for (const k in gates.numbers) s[k] = lerp(s[k], gates.numbers[k], s.names)
      else if (gates.shown) gates.draw(null, 0) // the part below the pointer
      halves.apply(s, now, r.i === 1)
      chapters()
      late += dt
      if (!device.touch || late > (moves || !s.sound ? 0.0105 : 0.03)) {
        S.frame(late)
        late = 0
      } // phones and tablets: at most 60 pictures a second, 30 while only the sound moves. That saves battery and heat
    })
    Object.assign(filmStore.state, clock.reel(1).s)
    S.draft(BLUEPRINT)
    await scope.hold(S.start())
    hover(S)
    // where this visit begins: at the top, at a link, or where the browser was before
    const kept: any = (visit.returns() && history.state) || {}
    const from = location.hash.slice(1)
    const room = ROOMS.indexOf(from)
    const first: number =
      kept.g !== undefined ? kept.g : kept.y !== undefined ? 0 : room > 1 ? stops[room - 2] : wish(from) || 0
    const idle = () => new Promise<void>((ok) => scope.idle(ok))
    const deep = first > 0.5
    const loading = scope.hold(S.load()).then(() => {
      have.ready = true
    })
    const load = { shell: () => S.loadShell(), rooms: () => S.loadRooms(), ways: () => S.loadWays() }
    // everything else arrives in the order it is needed, behind the opening
    const others = loading.then(async () => {
      if (!deep) await scope.wait(1200)
      const order =
        clock.reelAt(first).i > 1 ? (['rooms', 'ways', 'shell'] as const) : (['shell', 'rooms', 'ways'] as const)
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
    scope.run(() => playIntro(clock.reel(1), opening.on))
    if (room > 1 && kept.g === undefined && kept.y === undefined)
      scope.delay(() => {
        if (Math.abs(clock.gOf(scrollY) - first) < 0.05) land(room)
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
    const at = (i: number, t: number) => jump(clock.yOf(clock.at(i, t)))
    const numbers = { now: () => now, reel: () => reel?.i ?? 0, busy: () => busy, stage: () => stage }
    const parts = { store: filmStore, build: buildReel, reels, Annotation, filmTime, BEATS, STILL, WAY }
    Object.assign(window, { gsap, film: { at, travel, stops, clock, numbers, ...parts } })
  }
}
