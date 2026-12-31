/* Starts the landing page: loading, scrolling, the film, and the sections after it. The header is in js/header.js.
   The film has three reels (js/film.js) that follow each other in one scroll: the hall is built out of the drawing, auditorium and home theatre are told, the camera rises to all rooms, goes down into the office, rises, goes down into the classroom, rises.
   The scroll bar moves everything, also the ways from room to room. */
(function () {
  'use strict'
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)], html = document.documentElement, { clamp, lerp, smooth, WAY, STILL } = KE
  gsap.registerPlugin(ScrollTrigger, SplitText); gsap.config({ nullTargetWarn: false }); ScrollTrigger.config({ ignoreMobileResize: true })
  const filmOn = html.classList.contains('film'), hall = $('.hall'), have = { ready: false, shell: false, rooms: false, ways: false }
  const NAMES = ['', 'the auditorium and mini theatre', 'the office', 'the classroom'], ROOMS = ['', 'auditorium', 'office', 'classroom'], ARRIVE = .3       // ARRIVE: where the way into a room ends when a link leads there
  let lenis = null, stage = null, reel = null, now = 0                 // reel: the one on screen, or none when a page covers the picture. now: the time on its clock

  // ---------------------------------------------------------------- one clock for the whole film: steps of scrolling from the top of the page
  let total = 0; for (const r of KE.reels) { r.at = total; total += r.to - r.from; r.out = r.to - STILL / (r.i < 3 ? 2 : 1) - WAY }                      // at: where a reel begins on this clock, out: when the way out of its room begins, on its own
  const REEL = (i) => KE.reels[i - 1], clock = (i, t) => REEL(i).at + t - REEL(i).from, reelAt = (g) => KE.reels.find(r => g < r.at + r.to - r.from) || REEL(3), timeAt = (r, g) => Math.min(r.to, r.from + g - r.at)
  /** where the film starts and ends on the page. Its last screen is already covered by the page that follows */
  const film = { a: 0, b: 1, h: 1 }, measure = () => { const a = $('#opening').getBoundingClientRect(), b = $('#classroom').getBoundingClientRect(); film.h = hall.offsetHeight; film.a = a.top + scrollY; film.b = b.bottom + scrollY - film.h * 2 }
  const yOf = (g) => { measure(); return film.a + g / total * (film.b - film.a) }, gOf = (y) => clamp((y - film.a) / (film.b - film.a)) * total, inFilm = () => { measure(); return scrollY < film.b + 1 }
  /** the three places where one sees all rooms from outside: in the middle of the time in which the model stands still */
  const stops = KE.reels.map(r => clock(r.i, r.out + WAY + STILL / 2)), stopNear = () => { if (!inFilm()) return 2; const g = gOf(scrollY); return stops.reduce((a, s, i) => Math.abs(s - g) < Math.abs(stops[a] - g) ? i : a, 0) }
  const wish = (id) => filmOn && id === 'spaces' ? stops[stopNear()] : filmOn && Object.hasOwn(KE.marks, id) ? clock(...KE.marks[id]) : null

  // ---------------------------------------------------------------- scrolling
  const placeOf = (id) => { const g = wish(id); if (g !== null) return yOf(g); const el = document.getElementById(id); return el ? el.getBoundingClientRect().top + scrollY : null }
  const wait = (ms) => new Promise(r => setTimeout(r, ms)), slow = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
  let drawn = 0, fresh = true                                                                       // the next picture is somewhere else: do not glide there
  const jump = (y) => { if (lenis) { lenis.resize(); lenis.scrollTo(y, { immediate: true, force: true }) } else scrollTo({ top: y, behavior: 'instant' }); fresh = true }
  /* A link to a place far away does not race through all the rooms on the way: the picture goes dark, and comes back at the new place */
  const curtain = Object.assign(document.createElement('div'), { className: 'curtain' }); curtain.setAttribute('aria-hidden', 'true'); document.body.append(curtain)
  const dark = async (y) => {
    gsap.killTweensOf(curtain); await gsap.to(curtain, { autoAlpha: 1, duration: .34, ease: 'power1.in' }); y = y()
    if (y !== null) { if (y < film.b) await loaded(gOf(y)); const n = drawn, since = performance.now(); jump(y); while (y < film.b && drawn < n + 3 && performance.now() - since < 1500) await wait(30) }      // until the new place has been drawn
    gsap.to(curtain, { autoAlpha: 0, duration: .7, delay: .16, ease: 'power1.inOut' })
  }
  /** waits until everything has arrived that the film needs at a place */
  const loaded = async (g) => { const r = reelAt(g), t = timeAt(r, g), L = r.gates.filter(q => q[0] < t); while (stage && L.some(q => !have[q[1]])) await wait(60); r.limit = Math.max(r.limit, t) }
  async function go (y, quick, wanted = () => true) {
    if (y === null) return
    const far = Math.abs(y - scrollY) / innerHeight
    if (quick) jump(y); else if (KE.reduced || !lenis) scrollTo({ top: y, behavior: KE.reduced ? 'instant' : 'smooth' })
    else if (far > 9) await dark(() => wanted() ? y : null)
    else lenis.scrollTo(y, { duration: clamp(.9 + far * .26, 1.1, 5), easing: slow, lock: false })
  }

  // ---------------------------------------------------------------- links into the rooms and out of them
  let gates = null, words = null, legend = null, started = false, busy = false, flight = null, keys = false     // busy, flight: on the way out of a room without the scroll bar
  const say = (text) => { $('#said').textContent = text }
  /** what the browser keeps of the place one leaves, for its back button and when the page is loaded again */
  const note = () => { if (filmOn && started) history.replaceState(inFilm() ? { g: gOf(scrollY) } : { y: scrollY }, '') }
  const page = (id) => { if (location.hash !== '#' + id) history.pushState({}, '', '#' + id) }
  /** the way into office or classroom moves the scroll bar itself, so the visitor can take over at any moment */
  const land = (i) => lenis.scrollTo(yOf(clock(i, ARRIVE)), { duration: 3.2, easing: (t) => t < .5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t), lock: false, force: true })
  /** into a room. All three stops before the model show the same picture, so from any of them the way into any room is one flight. From everywhere else the picture goes dark first */
  async function enter (i) {
    busy = true; gates.held = true; const s = stopNear(), off = gOf(scrollY) - stops[s], here = inFilm() && Math.abs(off) <= STILL / 2 + .02, start = stops[i - 2]
    if (i === 1) await dark(() => yOf(wish('auditorium')))
    else if (!here) await dark(() => yOf(start))
    else if (s !== i - 2) { await gsap.to('.gates', { opacity: 0, duration: .25, ease: 'power1.out' }); jump(yOf(start + clamp(off, -STILL / 2, STILL / 2))); gsap.to('.gates', { opacity: 1, duration: .25, clearProps: 'opacity' }) }
    $(i === 1 ? '#opening' : '#' + ROOMS[i]).focus({ preventScroll: true }); say(`You are in ${NAMES[i]}. Scroll to move through it. Escape leads back to all rooms.`); gates.held = false; gates.point(-1); busy = false; if (i > 1) land(i)
  }
  /** out of a room, from any place in it, to the next stop before the model: the room goes back to how it stands in the model while the camera rises out of it. This one runs by itself, it takes two seconds */
  async function leave () {
    const r = reel, S = { ...KE.state }, view = r.box.querySelector('.view'), hidden = S.passage || S.shell || S.strip || !have.rooms || r.i === 1 && now < 1, at = S.model > 0 ? S.dive : 1, end = () => yOf(stops[r.i - 1]); busy = true; list(false); lenis.stop()
    gsap.to([view, '.told'], { opacity: 0, duration: .24, ease: 'power1.out' })
    if (hidden) await dark(end)
    else { const f = { p: 0 }; flight = { numbers: () => out(S, f.p, at) }; if (at > .02) await gsap.to(f, { p: 1, duration: .5 + 1.7 * at, ease: 'none' }); jump(end()); await wait(40); flight = null }
    gsap.killTweensOf([view, '.told'], 'opacity'); gsap.set([view, '.told'], { clearProps: 'opacity' }); busy = false; say('All rooms from outside. Scroll on, or choose a room.')
    if (keys) $(`[data-gate=${ROOMS[r.i]}]`).focus({ preventScroll: true }); await rest()
  }
  /** the numbers of the picture on this way: S = where it began, p = how far it is */
  function out (S, p, at) {
    const T = KE.MODEL, plain = KE.numbers(T), s = { ...S }, into = S.reel === 1 ? now > KE.film(17.15, 1) ? 1 : 0 : S.reel, k = smooth(clamp(p / .45)); for (const n in plain) if (typeof plain[n] === 'number') s[n] = lerp(S[n], plain[n], k)
    for (const n of ['cutaway', 'model', 'hallOn', 'theatre', 'office', 'classroom']) s[n] = T[n]
    for (const n of ['fx', 'fy', 'fz', 'fr', 'sxx', 'syy', 'szz', 'spotSize', 'place', 'draw']) s[n] = S[n]
    const up = clamp(p / .42); for (const i of [1, 2, 3]) { s['roof' + i] = i === into ? S['roof' + i] * (1 - smooth(clamp((up - .15) / .85))) : 0; s['up' + i] = i === into ? S['up' + i] + 1.7 * up * up : 0 }
    s.t = S.t; s.reel = S.reel; s.into = into; s.B = null; s.split = 1; s.ways = S.ways && p < .55 ? 1 : 0; s.passage = 0; s.dive = at * (1 - (p < .5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p))); s.table = lerp(S.table, 1, smooth(clamp((p - .1) / .4))); s.names = smooth(clamp((p - .86) / .14))
    return s
  }
  /** the wheel of a trackpad goes on for a moment after the hand has left it. It should not push the picture away again */
  let wheel = 0; addEventListener('wheel', () => { wheel = performance.now() }, { passive: true })
  const rest = async () => { if (KE.touch) return lenis.start(); const since = performance.now(); do await wait(60); while (performance.now() - since < 1300 && performance.now() - Math.max(wheel, since) < 200); lenis.start() }
  /** is the camera inside a room, or on the way in or out? */
  const inside = () => reel && !busy && (reel.i > 1 || now > .95) && now > reel.from + STILL / 2 && now < reel.out + WAY
  /** follows a link, or the browser's back button. place: where one was before */
  let next = null
  async function travel (id, push = true, place = null) {
    if (busy) { next = [id, push, place]; return }
    if (push) { note(); page(id) }
    const i = ROOMS.indexOf(id)
    if (place && place.g !== undefined) await go(yOf(place.g)); else if (place && place.y !== undefined) await go(place.y)
    else if (filmOn && lenis && i > 0) await enter(i)
    else if (filmOn && lenis && id === 'spaces' && inside()) await leave()
    else await go(placeOf(id || 'home'))
    if (next && !busy) { const n = next; next = null; travel(...n) }
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]'); if (!a || e.metaKey || e.ctrlKey) return
    const id = a.getAttribute('href').slice(1); if (placeOf(id) === null) return
    e.preventDefault(); KE.header.menu(false); travel(id)
    if (a.classList.contains('skip')) { const h = document.getElementById(id); h.tabIndex = -1; h.focus({ preventScroll: true }) }
  })
  if (filmOn) { history.scrollRestoration = 'manual'; addEventListener('popstate', (e) => { if (started) travel(location.hash.slice(1), false, e.state) }); addEventListener('pagehide', note) }
  addEventListener('keydown', (e) => { keys = true; if (e.key === 'Escape' && legend && legend.on) { const k = legend.on.legend.knob; legend.close(); k.focus({ preventScroll: true }); return } if (e.key === 'Escape' && inside() && !where.classList.contains('open') && !$('#menu').classList.contains('open')) travel('spaces') }, true); addEventListener('pointerdown', () => { keys = false }, true)
  // ---------------------------------------------------------------- the film
  const script = (src) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.async = false; s.onload = ok; s.onerror = () => no(new Error(src)); document.head.appendChild(s) })
  function stillPage () {                                          // no 3D here: the same page with pictures
    KE.opening.open()
    html.classList.remove('film', 'drawn-here'); $$('.chapter, .chapter *, .shade, .steps, .divider, .gates').forEach(e => e.removeAttribute('style')); ScrollTrigger.refresh()
  }
  function glide () {
    lenis = new Lenis({ autoRaf: false, lerp: .11, wheelMultiplier: 1 }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.lagSmoothing(0)
    KE.header.lenis = lenis; gsap.ticker.add((t) => lenis.raf(t * 1000))
  }
  // ---- look of the blueprint in the opening: js/blueprint-settings.js, and on top of it what was tuned in this browser
  const KEEP = 'khushnuma-blueprint-1', base = self.KE_BLUEPRINT, look = KE.look = {
    base, now: { ...base },
    set (values) { Object.assign(look.now, values); if (stage) stage.draft(values); const own = {}; for (const k in base) if (look.now[k] !== base[k]) own[k] = look.now[k]; try { Object.keys(own).length ? localStorage.setItem(KEEP, JSON.stringify(own)) : localStorage.removeItem(KEEP) } catch (e) { /* private window: the change lasts until the page is closed */ } },
    reset () { look.set({ ...base }) },
    draw () { KE.drawBlueprint(look.now.drawSpeed / 100) }
  }
  try { const own = JSON.parse(localStorage.getItem(KEEP) || '{}'); for (const k in own) if (k in base && typeof own[k] === typeof base[k]) look.now[k] = own[k] } catch (e) { /* nothing kept */ }
  // the lines take the light of the theme (js/looks.js), as long as nobody chose colours of their own
  const LINES = { gallery: ['#E8E6E1', '#A8A6A0'], night: ['#8FC4CA', '#6F9297'], saffron: ['#FDB92B', '#A896E8'] }, OWN = [base.mainColor, base.secondaryColor], dye = () => { (LINES[document.documentElement.dataset.theme] || OWN).forEach((c, i) => { const k = i ? 'secondaryColor' : 'mainColor'; if (look.now[k] === base[k]) look.now[k] = c; base[k] = c }); if (stage) stage.draft(look.now) }
  dye(); addEventListener('khushnuma:look', dye)
  function tuner () {
    const b = $('.tune'); if (!base.button && !/[?&]tune/.test(location.search)) return
    b.hidden = false; let asked = null
    b.addEventListener('click', async () => {
      if (!look.panel) { asked = asked || Promise.all([new Promise((ok) => { const l = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: 'css/blueprint-panel.css', onload: ok, onerror: ok }); document.head.appendChild(l) }), script('js/blueprint-panel.js')]); await asked }
      look.panel()
    })
  }
  // ---- light and picture of the rooms (js/scene.js): the button stands beside the name of the chapter, the panel follows the room one is in
  let scene = null
  function scenes () {
    KE.scenes.watch((room, values) => stage.tune(room, values)); if (!KE.scenes.button) return; const b = $('.where-set'); b.hidden = false
    document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: 'css/scene.css' }))
    scene = new KE.ScenePanel(document.body, [b], (on) => html.classList.toggle('scene-on', on)); scene.show('auditorium')
  }
  const inTheatre = new Set(['passage', 'home-theatre', 'theatre-parts'])
  function intro () {
    const phone = matchMedia('(max-width: 1000px)').matches, nav = ['.logo', ...(phone ? [] : ['.menu > a']), '.chat', '.picked', '.look-open', '.talk', '.burger'], bits = [...nav, '.hero .eyebrow', '.hero .lead', '.hero .actions > *', '.hint', '.tune', '.hero-ticks', '.hero-frame'], tl = gsap.timeline({ defaults: { ease: 'expo.out', duration: 1.2 } })
    const show = () => { gsap.to(REEL(1).s, { draw: 1, duration: 2.6, delay: .5, ease: 'power1.inOut' }); gsap.delayedCall(.45, look.draw) }
    if (scrollY > innerHeight * .5) { show(); return tl }       // a link to a place further down
    const lines = SplitText.create('h1', { type: 'lines', mask: 'lines', linesClass: 'row', autoSplit: false })
    tl.set(bits, { opacity: 0 }).set(lines.lines, { yPercent: 128 })
      .fromTo(nav, { y: -14 }, { y: 0, opacity: 1, stagger: .05, clearProps: 'transform,opacity' }, .3)
      .fromTo('.hero .eyebrow', { y: 14 }, { y: 0, opacity: 1 }, '<.1').to(lines.lines, { yPercent: 0, stagger: .1, duration: 1.4 }, '<.05')
      .fromTo('.hero .lead', { y: 18 }, { y: 0, opacity: 1 }, '<.3').fromTo('.hero .actions > *', { y: 14 }, { y: 0, opacity: 1, stagger: .08 }, '<.1').to(['.hint', '.tune'], { opacity: 1 }, '<.2')
      .fromTo('.hero-ticks', { opacity: 0, scale: 1.12 }, { opacity: .62, scale: 1, duration: 1.4 }, .9).fromTo('.hero-frame', { clipPath: 'inset(100% 0% 0% 0%)', opacity: 1 }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, clearProps: 'clipPath' }, 1.05)
      .add(() => lines.revert())
    show(); return tl
  }
  // ---- where we are: the name of the chapter at the lower right, with the list of the chapters of this room and the other rooms behind it
  const where = $('.where'), whereName = $('.where-name'), whereLine = $('.where i'), whereKnob = $('.where button')
  let chapter = -1
  const list = (open) => { if (where.classList.contains('open') === open) return; where.classList.toggle('open', open); whereKnob.setAttribute('aria-expanded', open) }
  function chapters () {                                              // not in the opening, and not on the ways between the rooms
    const r = reel, on = !!r && scrollY < film.b + 2 && !flight && now > (r.i === 1 ? 1.05 : -.2) && now < r.out; if (on && where.dataset.room !== ROOMS[r.i]) { where.dataset.room = ROOMS[r.i]; chapter = -1 }
    if (on !== chapters.on) { chapters.on = on; where.classList.toggle('on', on); if (!on) { list(false); if (scene) scene.open(false) } }
    if (!on) return
    const C = KE.chapters.filter(c => c[0] === r.i); let i = 0; while (i < C.length - 1 && now >= C[i + 1][1]) i++
    const a = C[i][1], b = C[i + 1] ? C[i + 1][1] : r.out; whereLine.style.setProperty('--p', clamp((now - a) / (b - a)).toFixed(3)); if (i === chapter) return
    chapter = i; if (scene) scene.show(inTheatre.has(C[i][2]) ? 'theatre' : ROOMS[r.i]); for (const l of $$('.where-list [data-of] a')) { const me = l.hash === '#' + C[i][2]; if (me) { l.setAttribute('aria-current', 'true'); whereName.textContent = l.textContent } else l.removeAttribute('aria-current') }
  }
  whereKnob.addEventListener('click', () => list(!where.classList.contains('open')))
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && where.classList.contains('open')) { list(false); whereKnob.focus() } }); where.addEventListener('focusout', (e) => { if (e.relatedTarget && !where.contains(e.relatedTarget)) list(false) })
  document.addEventListener('pointerdown', (e) => { if (!where.contains(e.target)) list(false) }); where.addEventListener('click', (e) => { if (e.target.closest('a')) list(false) })
  // ---- the line between the hall before and after treatment: it can be moved while both stand still
  const divider = $('.divider'), LOW = .15, HIGH = .85, A = (t) => KE.film(t, 1); let hand = .5, held = false
  function halves () {
    const s = KE.state, upright = hall.clientWidth / hall.clientHeight < .925, one = reel.i === 1, free = one ? smooth((now - A(11.55)) / .08) * (1 - smooth((now - A(12.1)) / .13)) : 0, seen = one && s.split > .0005 && s.split < .9995
    if (upright || !free) hand = .5; const cut = s.split = s.split + (hand - .5) * free
    if (seen !== halves.seen) { halves.seen = seen; divider.style.visibility = seen ? 'visible' : 'hidden' }
    const live = seen && free > .9 && !upright; if (live !== halves.live) { halves.live = live; divider.classList.toggle('live', live); divider.tabIndex = live ? 0 : -1 }
    if (seen && cut !== halves.cut) { halves.cut = cut; const v = Math.round(cut * 100); divider.setAttribute('aria-valuenow', v); divider.setAttribute('aria-valuetext', `${v} percent before, ${100 - v} percent after`) }
  }
  /** the line on the page follows the picture that is really on the screen, which can be a moment behind the scroll bar */
  const seam = (cut) => { if (cut === seam.at) return; seam.at = cut; $('#opening .view').style.setProperty('--cut', cut.toFixed(4)) }
  const slide = (v) => { hand = clamp(v, LOW, HIGH) }
  divider.addEventListener('pointerdown', (e) => { if (!halves.live) return; held = true; divider.setPointerCapture(e.pointerId); divider.classList.add('held'); slide(e.clientX / innerWidth) })
  divider.addEventListener('pointermove', (e) => { if (held) slide(e.clientX / innerWidth) })
  for (const n of ['pointerup', 'pointercancel']) divider.addEventListener(n, () => { held = false; divider.classList.remove('held') })
  divider.addEventListener('keydown', (e) => { const v = { ArrowLeft: hand - .05, ArrowRight: hand + .05, ArrowDown: hand - .05, ArrowUp: hand + .05, Home: LOW, End: HIGH }[e.key]; if (v !== undefined && halves.live) { e.preventDefault(); slide(v) } })
  async function start () {
    const began = performance.now()
    await new Promise(r => requestAnimationFrame(() => setTimeout(r, 30)))
    const canvas = $('#scene')
    stage = await KE.remoteStage(canvas)
    if (!stage) {                                                         // no background thread here: draw in the page itself
      html.classList.add('drawn-here')
      await Promise.all(['vendor/three.min.js', 'js/assets.js', 'js/materials.js', 'js/hall.js', 'js/strokes.js', 'js/blueprint.js', 'js/construction.js', 'js/camera.js', 'js/acoustics.js', 'js/soak.js', 'js/shell.js', 'js/rooms.js', 'js/model.js', 'js/stage.js'].map(script))
      stage = new KE.Stage(canvas)
    }
    window.stage = stage; let width = innerWidth, placed = {}, late = 0
    const settle = (q) => { const e = q.el && q.el.getBoundingClientRect(), y = q.g !== undefined ? yOf(q.g) : e && e.height ? e.top + scrollY + q.part * e.height : null; if (y !== null) jump(y) }
    const place = () => {
      if (innerWidth !== width || busy) return
      if (scrollY < film.b + 1) { placed = { g: gOf(scrollY) }; return }
      const el = $$('main > [data-tone]:not(.reel), .end').find(e => e.getBoundingClientRect().bottom > 80), e = el && el.getBoundingClientRect(); placed = el ? { el, part: -e.top / e.height } : {}
    }
    let noted = 0; addEventListener('scroll', () => { if (!noted) noted = requestAnimationFrame(() => { noted = 0; place() }) }, { passive: true })
    words = new KE.Annotation($('.told')); legend = new KE.Legend(say); stage.legend = legend; words.press = (b, i) => { if (i < 0) legend.open(b); else legend.pick(i) }; gates = new KE.Gates($('.gates'))
    // with the keyboard one gets to the names from anywhere on the page, and the picture follows
    $('.gates').addEventListener('focusin', () => { if (keys && !busy && !gates.live) go(yOf(stops[stopNear()]), false, () => $('.gates').contains(document.activeElement)) })
    const size = () => {
      const back = innerWidth !== width ? placed : null; width = innerWidth                                   // the phone was turned: the page has another length now, but the visitor stays at the same place
      stage.size(hall.clientWidth, hall.clientHeight); words.size(); gates.size(); stage.fit(words.tops(hall.clientHeight)); measure(); if (back) { settle(back); setTimeout(settle, 380, back) }
    }
    for (const r of KE.reels) { r.box = document.getElementById(r.id); r.box.style.setProperty('--steps', (r.to - r.from).toFixed(3)); r.limit = Math.max(r.from, r.gates[0][0]) }      // the page is as long as the film
    KE.buildReel(REEL(1)); size(); stage.onDraw = (cut, spots, points) => { drawn++; seam(cut); if (reel) words.draw(spots, reel.i, now, KE.state.near, KE.state.part); gates.draw(points, reel ? KE.state.names : 0, KE.state.dive === 0) }; document.fonts.ready.then(() => words.size()); new ResizeObserver(size).observe(hall); new ResizeObserver(measure).observe(document.body); ScrollTrigger.addEventListener('refresh', measure); let g = 0
    /** another reel, or none when a page covers the film. The one before it is left at its end or at its beginning, so none of its words stay */
    const turn = (r) => {
      if (reel) reel.film.time(r && r.i < reel.i ? reel.from : reel.to); reel = r; hall.classList.toggle('asleep', !r); for (const q of KE.reels) $('.veil-' + q.id).style.visibility = q === r ? 'visible' : 'hidden'
      if (!r) { chapters(); words.clear(); gates.draw(null, 0); return }
      KE.buildReel(r); r.now = null; const q = r.gates.find(q => !have[q[1]]); r.limit = Math.max(r.limit, q ? q[0] : r.to)
    }
    gsap.ticker.add((t, ms) => {
      const y = scrollY, dt = Math.min(ms / 1000, .1); if (y >= film.b + film.h - 2) { if (reel) turn(null); return }
      const goal = gOf(y); g = KE.touch && !fresh && reel ? g + (goal - g) * (1 - Math.exp(-dt * 10)) : goal; if (Math.abs(goal - g) < 4e-4) g = goal; fresh = false
      const r = reelAt(g); if (r !== reel) turn(r)
      const to = timeAt(r, g), gate = r.gates.find(q => !have[q[1]]), end = gate ? gate[0] : r.to
      if (r.limit < end) { r.limit = Math.min(end, r.limit + dt * Math.max(2.4, (to - r.limit) * 1.6)); if (r.limit >= to + 1) r.limit = end }      // whatever arrives late is caught up with, not jumped to
      now = Math.min(to, r.limit); const moves = r.now !== now; if (moves) { r.film.time(now); r.now = now }
      Object.assign(KE.state, r.s); legend.apply(KE.state, now); if (flight) Object.assign(KE.state, flight.numbers())
      const s = KE.state; gates.stop(now > r.from + WAY + STILL ? r.i : Math.max(1, r.i - 1)); if (s.names > 0) for (const k in gates.numbers) s[k] = lerp(s[k], gates.numbers[k], s.names); else if (gates.shown) gates.draw(null, 0)      // the part below the pointer
      halves(); chapters()
      late += dt; if (!KE.touch || late > (moves || !s.sound ? .0105 : .03)) { stage.frame(late); late = 0 }      // phones and tablets: at most 60 pictures a second, 30 while only the sound moves. That saves battery and heat
    })
    Object.assign(KE.state, REEL(1).s); stage.draft(look.now); await stage.start(); hover(); tuner(); scenes()
    // where this visit begins: at the top, at a link, or where the browser was before
    const again = (performance.getEntriesByType('navigation')[0] || {}).type, kept = (again === 'reload' || again === 'back_forward') && history.state || {}, from = location.hash.slice(1), room = ROOMS.indexOf(from), first = kept.g !== undefined ? kept.g : kept.y !== undefined ? 0 : room > 1 ? stops[room - 2] : wish(from) || 0
    const idle = () => new Promise(r => window.requestIdleCallback ? requestIdleCallback(r, { timeout: 2000 }) : setTimeout(r, 50)), deep = first > .5
    const loading = stage.load().then(() => { have.ready = true }), load = { shell: () => stage.loadShell(), rooms: () => stage.loadRooms(), ways: () => stage.loadWays() }
    // everything else arrives in the order it is needed, behind the opening
    const rest = loading.then(async () => { if (!deep) await wait(1200); for (const n of reelAt(first).i > 1 ? ['rooms', 'ways', 'shell'] : ['shell', 'rooms', 'ways']) { if (!deep) await idle(); await load[n](); have[n] = true } }); rest.catch((e) => console.error(e)); loading.catch((e) => { console.error(e); stillPage() })
    // the curtain opens when the hall is ready, or a little earlier on a slow line: the rest arrives behind the opening
    await Promise.race([loading, wait(Math.max(0, 900 - (performance.now() - began)))]); await loaded(first); await document.fonts.ready
    await KE.opening.formed      // the logo is always seen complete
    ScrollTrigger.refresh(); if (kept.y !== undefined) jump(kept.y); else if (first) jump(yOf(first)); else if (from && placeOf(from) !== null) go(placeOf(from), true); started = true
    KE.opening.open(); intro(); if (room > 1 && kept.g === undefined && kept.y === undefined) wait(900).then(() => { if (Math.abs(gOf(scrollY) - first) < .05) land(room) })
    await wait(900)
    for (const r of KE.reels) { await idle(); KE.buildReel(r) }                                          // the timelines of the other reels, one at a time, while nothing else is going on
  }
  function hover () {
    if (KE.touch) return
    let x = 0, y = 0, over = 1, moved = false; const from = KE.beat('hall-ceiling'), to = KE.beat('hall-walls')
    addEventListener('pointermove', (e) => { x = e.clientX / innerWidth * 2 - 1; y = e.clientY / innerHeight * 2 - 1; over = 1; moved = true }, { passive: true })
    document.addEventListener('pointerleave', () => { x = y = over = 0; moved = true })
    gsap.ticker.add(() => { if (!moved || !reel) return; moved = false; const on = reel.i === 1 && now > from && now < to; stage.lean(x, y, over); stage.point(on ? x : 9, on ? -y : 9) })
  }

  // ---------------------------------------------------------------- after the film
  KE.page = { at: (i, t) => jump(yOf(clock(i, t))), travel, stops, clock, get now () { return now }, get reel () { return reel ? reel.i : 0 }, get busy () { return busy } }
  KE.motion()
  if (filmOn) { glide(); start().catch((e) => { console.error(e); stillPage(); if (location.hash) go(placeOf(location.hash.slice(1)), true) }) }
})()
