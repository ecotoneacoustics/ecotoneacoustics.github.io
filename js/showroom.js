/* Three things one can touch, on the landing page and on the Products page:
   KE.strip()   a row of large pictures that is pulled sideways
   KE.carpet()  a carpet that fills the screen: it is rolled out in another design
   KE.shots()   finished rooms in the frame on the first screen
   KE.cut()     one room, cut into slices with different finishes, the way into the VR page */
(function () {
  'use strict'
  const $ = (s, b = document) => b.querySelector(s), $$ = (s, b = document) => [...b.querySelectorAll(s)], clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
  const KE = window.KE = window.KE || {}, calm = matchMedia('(prefers-reduced-motion: reduce)').matches

  // ---------------------------------------------------------------- the row
  KE.strip = (box) => {
    if (!box) return
    const items = $$('li', box), pics = $$('img', box), line = $('.strip-line i', box.parentElement), said = $('.strip-count', box.parentElement.parentElement), way = $$('.strip-way button', box.parentElement.parentElement); let held = null, moved = 0, speed = 0, raf = 0, at = -1
    const most = () => box.scrollWidth - box.clientWidth, left = (i) => items[i].offsetLeft - items[0].offsetLeft
    const draw = () => {
      const x = box.scrollLeft, w = box.clientWidth, p = clamp(x / Math.max(1, most())); if (line) line.style.transform = `scaleX(${(1 / items.length + p * (1 - 1 / items.length)).toFixed(4)})`
      if (!calm) items.forEach((e, i) => { const q = (e.offsetLeft - items[0].offsetLeft - x) / w; if (q > -1.2 && q < 1.4) pics[i].style.setProperty('--slide', (clamp(q, -1, 1.2) * -7).toFixed(2) + '%') })
      const i = p > .995 ? items.length - 1 : items.reduce((b, e, k) => Math.abs(left(k) - x) < Math.abs(left(b) - x) ? k : b, 0); if (i !== at) { at = i; if (said) said.textContent = `${i + 1} / ${items.length}` }
      if (way[0]) { way[0].disabled = x < 4; way[1].disabled = x > most() - 4 }
    }
    const to = (x) => { box.classList.remove('free'); box.scrollTo({ left: clamp(x, 0, most()), behavior: calm ? 'instant' : 'smooth' }) }
    way.forEach((b, k) => b.addEventListener('click', () => { const x = box.scrollLeft, L = items.map((e, i) => left(i)); to(k ? L.find(v => v > x + 8) ?? most() : [...L].reverse().find(v => v < x - 8) ?? 0) }))
    box.addEventListener('scroll', draw, { passive: true }); addEventListener('resize', draw)
    // a mouse pulls the row like a finger does
    box.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.button) return; held = { x: e.clientX, s: box.scrollLeft, id: e.pointerId, t: e.timeStamp }; moved = 0; speed = 0; cancelAnimationFrame(raf) })
    addEventListener('pointermove', (e) => { if (!held) return; const dx = e.clientX - held.x; moved = Math.max(moved, Math.abs(dx)); if (moved < 5) return; box.classList.add('held', 'free'); const was = box.scrollLeft; box.scrollLeft = held.s - dx; speed = speed * .5 + (box.scrollLeft - was) / Math.max(4, e.timeStamp - held.t) * .5; held.t = e.timeStamp })
    const free = () => {
      if (!held) return; held = null; box.classList.remove('held'); if (moved < 5) return; const x = clamp(box.scrollLeft + speed * 340, 0, most()), near = items.reduce((b, e, k) => Math.abs(left(k) - x) < Math.abs(b - x) ? left(k) : b, 0), goal = x > most() - 60 ? most() : near, from = box.scrollLeft, t0 = performance.now(), D = calm ? 1 : 780
      const step = (t) => { const p = clamp((t - t0) / D); box.scrollLeft = from + (goal - from) * (1 - Math.pow(1 - p, 4)); if (p < 1 && !held) raf = requestAnimationFrame(step); else if (!held) box.classList.remove('free') }; raf = requestAnimationFrame(step)
    }
    addEventListener('pointerup', free); addEventListener('pointercancel', free); box.addEventListener('dragstart', (e) => e.preventDefault()); box.addEventListener('click', (e) => { if (moved > 5) { e.preventDefault(); e.stopPropagation() } moved = 0 }, true)
    box.addEventListener('keydown', (e) => { if (e.target !== box) return; const k = { ArrowRight: 1, ArrowLeft: 0 }[e.key]; if (k !== undefined && way[k]) { e.preventDefault(); way[k].click() } })
    draw()
  }

  // ---------------------------------------------------------------- finished rooms on the first screen: every few seconds the next one opens over the last
  KE.shots = (box) => {
    if (!box) return; const A = $$('a', box), n = A.length; let now = 0, clock = 0, seen = false, over = false
    const next = () => {
      const old = A[now], a = A[now = (now + 1) % n], img = $('img', a); img.loading = 'eager'
      const go = () => { A.forEach(e => { e.classList.toggle('now', e === a); e.classList.toggle('was', e === old); e.tabIndex = e === a ? 0 : -1; e.toggleAttribute('aria-hidden', e !== a); if (e !== a) e.setAttribute('aria-hidden', 'true') }); gsap.fromTo(a, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut', clearProps: 'clipPath', onComplete: () => old.classList.remove('was') }); gsap.fromTo(img, { scale: 1.2 }, { scale: 1, duration: 1.9, ease: 'expo.inOut' }); gsap.fromTo(old, { yPercent: 0 }, { yPercent: -8, duration: 1.5, ease: 'expo.inOut', clearProps: 'transform' }) }
      img.decode().then(go, go)
    }
    if (calm || n < 2) return
    new IntersectionObserver(([e]) => { seen = e.isIntersecting }).observe(box); for (const k of ['pointerenter', 'focusin']) box.addEventListener(k, () => { over = true }); for (const k of ['pointerleave', 'focusout']) box.addEventListener(k, () => { over = false })
    clock = setInterval(() => { if (seen && !over && !document.hidden && getComputedStyle(box).visibility !== 'hidden' && scrollY < innerHeight * .4) next() }, 5200); void clock
  }

  // ---------------------------------------------------------------- the carpet
  // The room is a picture, the carpet in it is drawn by js/carpet.js. Another design: the old carpet is rolled up from its far end and
  // rolls out of the room, the new one rolls in, and is laid from the near end. Without WebGL 2 there is one picture of the room for every design
  KE.carpet = (box) => {
    if (!box) return
    const floor = $('.carpet-floor', box), pic = $('picture', floor), img = $('img', pic), buttons = $$('.carpet-names button', box), look = (i) => buttons[i].dataset.look, portrait = matchMedia('(max-aspect-ratio: 1/1)'), room = pic.dataset.room, still = new Map()
    let roll = null, canvas = null, near = false, making = 0, now = 0, want = 0, busy = false, zoom = 1, raf = 0, kind = '', dirty = false
    const press = (i) => buttons.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); press(0)
    const paint = () => { dirty = false; if (!roll) return; const w = floor.clientWidth, h = floor.clientHeight; roll.frame(w, h, Math.min(devicePixelRatio || 1, w < 800 ? 2 : 1.75, Math.sqrt(3.4e6 / (w * h))), zoom, .5, .6); roll.draw() }
    const draw = () => { if (!dirty) { dirty = true; requestAnimationFrame(paint) } }
    const put = (z) => { zoom = z; img.style.transform = z > 1.0005 ? `scale(${z.toFixed(4)})` : ''; if (near) draw() }
    const show = (name) => { const t = portrait.matches ? 'tall' : 'wide', s = $('source', pic); s.srcset = `${room}${name}-tall.webp`; img.removeAttribute('srcset'); img.src = `${room}${name}-wide.webp`; return t }
    // ---- made when the section comes near, and given back when it is far away
    const make = async () => {
      const id = ++making; kind = portrait.matches ? 'tall' : 'wide'; const c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); let r = null
      try { const bare = new Image(); bare.src = `${room}bare-${kind}.webp`; r = await KE.laid(c, { root: document.documentElement.dataset.root || '', tall: kind === 'tall' }); if (r) { await Promise.all([r.wear(0, look(want)), bare.decode()]); roomy(r) } } catch (e) { r = null }
      if (!r || id !== making || !near) { if (r) r.free(); return } now = want; roll = r; canvas = c; canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); drop(); show(look(now)) }, { once: true }); floor.append(canvas); paint(); show('bare'); box.classList.add('laid')
    }
    const roomy = (r) => { r.at = r.LEN; r.which = 0 }
    const drop = () => { making++; const r = roll; roll = null; busy = false; if (window.gsap) gsap.killTweensOf(way); if (canvas) canvas.remove(); canvas = null; box.classList.remove('laid', 'waiting'); if (r) r.free() }
    const way = { at: 0 }
    // ---- the change
    const choose = async (i) => {
      press(i); want = i; if (busy) return
      if (!roll) { if (i !== now) { now = i; if (!still.has(i)) { const m = new Image(); m.src = `${room}${look(i)}-${portrait.matches ? 'tall' : 'wide'}.webp`; still.set(i, m) } try { await still.get(i).decode() } catch (e) { /* the browser shows it when it is there */ } if (!roll && now === i) { show(look(i)); img.alt = buttons[i].dataset.alt } } return }
      if (i === now) return; busy = true; const r = roll, L = r.LEN, out = r.view.out, next = 1 - r.which; let load = r.wear(next, look(i))
      if (calm || !window.gsap) { await load; if (roll !== r) return; r.which = next; now = i; img.alt = buttons[i].dataset.alt; paint(); busy = false; if (want !== now) choose(want); return }
      way.at = L; const set = () => { r.at = way.at; paint() }
      // up: the end lifts and curls over, then the roll gathers speed and leaves
      await gsap.to(way, { at: out, duration: 2.4, ease: 'sine.in', onUpdate: set }).then(); if (roll !== r) return
      if (want !== i) load = r.wear(next, look(want)); const got = want, slow = setTimeout(() => box.classList.add('waiting'), 250); try { await load } catch (e) { /* no connection: the old one comes back */ } clearTimeout(slow); box.classList.remove('waiting'); if (roll !== r) return
      if (r.name(next) === look(got)) { r.which = next; now = got; img.alt = buttons[got].dataset.alt } else { want = now; press(now) }
      // out: it rolls in, its end stays at the edge, and the rest runs off the roll until the last turn falls open
      await gsap.to(way, { at: L, duration: 2.9, ease: 'sine.out', onUpdate: set }).then(); if (roll !== r) return
      busy = false; if (want !== now) choose(want)
    }
    buttons.forEach((b, i) => { b.addEventListener('click', () => choose(i)); b.addEventListener('pointerenter', () => { if (roll && !busy && i !== now) roll.wear(1 - roll.which, look(i)).catch(() => {}) }) })
    // ---- from close to the whole room, with the scroll bar
    if (!calm && window.ScrollTrigger) {
      const o = { z: 1.7 }; put(o.z); gsap.to(o, { z: 1, ease: 'none', onUpdate: () => put(o.z), scrollTrigger: { trigger: box, start: 'top bottom', end: () => `+=${innerHeight * 1.7}`, scrub: true, invalidateOnRefresh: true } })
      gsap.fromTo($('.carpet-bar', box), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, ease: 'power1.out', scrollTrigger: { trigger: box, start: 'top 42%', end: 'top 3%', scrub: true } })
    }
    addEventListener('resize', () => { if (roll && kind !== (portrait.matches ? 'tall' : 'wide')) { drop(); show(look(want)); if (near) make() } else draw() })
    if (KE.laid) new IntersectionObserver((e) => { near = e[0].isIntersecting; if (near && !roll) make(); if (!near) { if (roll) { now = want; show(look(now)) } drop() } }, { rootMargin: '90% 0px' }).observe(box)
  }

  // ---------------------------------------------------------------- one room in several finishes
  KE.cut = (box) => {
    if (!box) return
    const room = $('.cut-room', box), pics = $$('img', room), lines = $$('i', room), N = pics.length, rest = lines.map((e, i) => (i + 1) / N), at = rest.slice(), want = rest.slice(); let on = false, raf = 0, x = null
    const put = () => { at.forEach((v, i) => { pics[i + 1].style.clipPath = `inset(0 0 0 ${(v * 100).toFixed(2)}%)`; lines[i].style.transform = `translateX(${(v * room.clientWidth).toFixed(1)}px)` }) }
    const step = () => { let far = 0; at.forEach((v, i) => { const d = want[i] - v; at[i] += d * .085; far = Math.max(far, Math.abs(d)) }); put(); raf = on && far > .0004 ? requestAnimationFrame(step) : 0 }
    const wake = () => { if (!raf) raf = requestAnimationFrame(step) }
    // the slice under the pointer grows, the others make room
    const aim = () => {
      const w = pics.map(() => 1); if (x !== null) { const L = at.concat(1); const k = clamp(L.findIndex(v => x < v), 0, N - 1); w[k] = N < 3 ? 2.2 : 3.4 } const sum = w.reduce((a, b) => a + b); let s = 0; lines.forEach((e, i) => { s += w[i]; want[i] = s / sum }); wake()
    }
    room.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { const r = room.getBoundingClientRect(); x = (e.clientX - r.left) / r.width; aim() } }, { passive: true }); room.addEventListener('pointerleave', () => { x = null; aim() })
    room.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') { const r = room.getBoundingClientRect(); x = (e.clientX - r.left) / r.width; aim() } })
    new IntersectionObserver((e) => { on = e[0].isIntersecting; if (on) aim() }).observe(room); addEventListener('resize', put)
    if (!calm && window.ScrollTrigger) { at.forEach((v, i) => { at[i] = 1 }); const o = { p: 0 }; ScrollTrigger.create({ trigger: room, start: 'top 62%', once: true, onEnter: () => { on = true; aim() } }); gsap.fromTo(pics, { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: box, start: 'top bottom', end: 'top top', scrub: true } }) }
    put()
  }
})()
