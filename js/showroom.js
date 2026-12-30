/* Three things one can touch, on the landing page and on the Products page:
   ECO.strip()   a row of large pictures that is pulled sideways
   ECO.carpet()  a carpet that fills the screen: it is rolled out in another design, and its pile can be stroked
   ECO.cut()     one room, cut into slices with different finishes, the way into the VR page */
(function () {
  'use strict'
  const $ = (s, b = document) => b.querySelector(s), $$ = (s, b = document) => [...b.querySelectorAll(s)], clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
  const ECO = window.ECO = window.ECO || {}, calm = matchMedia('(prefers-reduced-motion: reduce)').matches

  // ---------------------------------------------------------------- the row
  ECO.strip = (box) => {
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

  // ---------------------------------------------------------------- the carpet
  ECO.carpet = (box) => {
    if (!box) return
    const floor = $('.carpet-floor', box), nap = $('canvas', floor), roll = $('.carpet-roll', box), buttons = $$('.carpet-names button', box), pics = new Map(); let now = $('img', floor), busy = false, next = null
    pics.set(0, now); buttons[0].setAttribute('aria-pressed', 'true')
    // ---- roll out another one
    const get = (i) => { if (!pics.has(i)) { const m = new Image(); m.decoding = 'async'; m.alt = buttons[i].dataset.alt; m.srcset = buttons[i].dataset.srcset; m.sizes = '100vw'; m.src = buttons[i].dataset.src; pics.set(i, m) } return pics.get(i) }
    const choose = async (i) => {
      buttons.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i))); if (busy) { next = i; return }
      const m = get(i); if (m === now) return; busy = true; box.classList.add('waiting'); try { await m.decode() } catch (e) { /* the browser shows it when it is there */ } box.classList.remove('waiting')
      nap.before(m); wipe(); const end = () => { now.remove(); now = m; m.style.clipPath = ''; roll.style.opacity = 0; busy = false; if (next !== null) { const n = next; next = null; choose(n) } }
      if (calm || !window.gsap) return end()
      const o = { p: 0 }, W = floor.clientWidth, set = () => { const q = o.p, r = Math.max(26, W * .085 * (1 - q * .72)); m.style.clipPath = `inset(0 ${(100 - q * 100).toFixed(2)}% 0 0)`; roll.style.width = r + 'px'; roll.style.transform = `translateX(${(q * W - r * .5).toFixed(1)}px)`; roll.style.backgroundPosition = `${(-q * W * 1.0).toFixed(1)}px 50%` }
      roll.style.backgroundImage = `linear-gradient(90deg, rgba(0,0,0,.5), rgba(255,255,255,.2) 26%, rgba(0,0,0,.05) 52%, rgba(0,0,0,.72)), url("${m.currentSrc || m.src}")`; roll.style.backgroundSize = `100% 100%, ${W}px auto`; roll.style.opacity = 1; set(); gsap.to(o, { p: 1, duration: 1.7, ease: 'power2.inOut', onUpdate: set, onComplete: end })
    }
    buttons.forEach((b, i) => { b.addEventListener('click', () => choose(i)); b.addEventListener('pointerenter', () => get(i), { once: true }) })
    // ---- stroke the pile: with the nap it turns light, against it dark, and after a while it stands up again
    const g = nap.getContext('2d'), Q = 5; let last = null, alive = 0, raf = 0
    const size = () => { const w = Math.max(2, Math.round(floor.clientWidth / Q)), h = Math.max(2, Math.round(floor.clientHeight / Q)); if (nap.width !== w || nap.height !== h) { nap.width = w; nap.height = h } }
    const wipe = () => g.clearRect(0, 0, nap.width, nap.height)
    const fade = () => { g.globalCompositeOperation = 'destination-out'; g.fillStyle = 'rgba(0,0,0,.011)'; g.fillRect(0, 0, nap.width, nap.height); g.globalCompositeOperation = 'source-over'; if (--alive > 0) raf = requestAnimationFrame(fade); else { raf = 0; wipe() } }
    const comb = (e) => {
      if (calm) return; const r = floor.getBoundingClientRect(), x = (e.clientX - r.left) / Q * floor.clientWidth / r.width, y = (e.clientY - r.top) / Q * floor.clientHeight / r.height
      if (last && Math.hypot(x - last.x, y - last.y) < 160) {
        const dx = x - last.x, dy = y - last.y, d = Math.hypot(dx, dy); if (d < .6) return; const nx = -dy / d, ny = dx / d, with_ = dx * .8 - dy * .5 > 0, wide = Math.max(7, nap.width * .034); g.lineCap = 'round'
        for (let k = -7; k <= 7; k++) { const q = k / 7, a = (1 - q * q) * (.16 + .16 * Math.abs(Math.sin(k * 12.9898 + 1))); g.strokeStyle = with_ ? `rgba(255,250,240,${a.toFixed(3)})` : `rgba(8,8,10,${(a * 1.1).toFixed(3)})`; g.lineWidth = wide / 6.4; g.beginPath(); g.moveTo(last.x + nx * wide * q, last.y + ny * wide * q); g.lineTo(x + nx * wide * q, y + ny * wide * q); g.stroke() }
        alive = 420; if (!raf) raf = requestAnimationFrame(fade)
      }
      last = { x, y }
    }
    floor.addEventListener('pointermove', comb, { passive: true }); floor.addEventListener('pointerleave', () => { last = null }); floor.addEventListener('pointerdown', () => { last = null }); size(); addEventListener('resize', size)
    // ---- from very close to the whole surface, with the scroll bar
    if (!calm && window.ScrollTrigger) {
      gsap.fromTo(floor, { scale: 1.9 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: box, start: 'top bottom', end: () => `+=${innerHeight * 1.7}`, scrub: true, invalidateOnRefresh: true } })
      gsap.fromTo($('.carpet-bar', box), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, ease: 'power1.out', scrollTrigger: { trigger: box, start: 'top 12%', end: 'top -22%', scrub: true } })
    }
    new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); get(1); size() } }, { rootMargin: '40% 0px' }).observe(box)
  }

  // ---------------------------------------------------------------- one room in several finishes
  ECO.cut = (box) => {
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
