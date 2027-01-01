/* The Products page: categories, filters, the moving row of makers, the finishes on the cards and the quotation list.
   The cards themselves are written by tools/make-pages.py from content/products.json, so the page can be read without this file. */
(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)], R = JSON.parse($('#range').textContent), root = document.documentElement.dataset.root || ''
  const esc = (t) => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), file = (p, f, size) => `assets/images/products/${size}/${p.picture}-${f.id}.webp`
  const goods = Object.fromEntries(R.products.map(p => [p.id, p])), cards = Object.fromEntries($$('.good').map(c => [c.id, c])), calm = matchMedia('(prefers-reduced-motion: reduce)'), phone = matchMedia('(max-width: 760px)'), told = $('#told')
  const lenis = () => window.KE && KE.header && KE.header.lenis, go = (y) => { const L = lenis(); if (L) L.scrollTo(y, { duration: calm.matches ? 0 : .9 }); else scrollTo({ top: y, behavior: calm.matches ? 'auto' : 'smooth' }) }
  // the finish that is chosen for each product
  const pick = {}; for (const p of R.products) pick[p.id] = cards[p.id].dataset.finish
  const finish = (p) => p.finishes.find(f => f.id === pick[p.id]) || p.finishes[0], key = (p) => `${p.id}/${finish(p).id}`, choice = (p) => p.finishes.length > 1 ? finish(p).name : ''
  const entry = (p) => ({ id: key(p), name: p.name, kind: R.kind[p.cat], choice: choice(p), image: file(p, finish(p), 'small'), link: `products/#${p.id}`, product: p.id })

  // ---------------------------------------------------------------- the cards
  function show (p) {
    const c = cards[p.id], f = finish(p), img = $('.good-pic img:not(.old)', c)
    if (c.dataset.finish !== f.id) {
      c.dataset.finish = f.id; const n = new Image(); n.sizes = img.sizes; n.srcset = `${root}${file(p, f, 'card')} 640w, ${root}${file(p, f, 'large')} 1120w`; n.src = root + file(p, f, 'card'); n.alt = `${p.name}, ${f.name}`; n.width = 640; n.height = 480; c.asked = n
      const put = () => { if (c.asked !== n) return; $$('.old', c).forEach(o => o.remove()); img.before(n); requestAnimationFrame(() => { img.classList.add('old'); setTimeout(() => img.remove(), calm.matches ? 0 : 460) }) }; n.decode().then(put, put)
    }
    $$('[data-finish]', c).forEach(b => b.setAttribute('aria-pressed', b.dataset.finish === f.id)); marked(p)
  }
  function marked (p) { const c = cards[p.id], on = Quote.has(key(p)), b = $('[data-add]', c); if (c.classList.contains('in') === on && b.hasAttribute('aria-pressed')) return; c.classList.toggle('in', on); b.classList.toggle('line', on); b.setAttribute('aria-pressed', on); b.innerHTML = on ? `${ICON.check}<span>In your quote</span>` : '<span>Add to quote</span>' }
  function toggle (p, from) {
    if (Quote.has(key(p))) { Quote.drop(key(p)); told.textContent = `${p.name} removed from your quotation list`; return }
    Quote.add(entry(p)); told.textContent = `${[p.name, choice(p)].filter(Boolean).join(', ')}, added to your quotation list`; if (!calm.matches) fly(from, root + file(p, finish(p), 'small'))
  }
  function fly (from, src) {
    const a = from.getBoundingClientRect(), i = new Image(); i.src = src; i.className = 'flying'; const s = Math.min(a.width, a.height, 260); Object.assign(i.style, { left: a.left + (a.width - s) / 2 + 'px', top: a.top + (a.height - s) / 2 + 'px', width: s + 'px', height: s + 'px' }); document.body.append(i)
    requestAnimationFrame(() => { const t = $('.tray-pics').getBoundingClientRect(), y = innerHeight - 74, x = Math.max(20, t.left), dx = x - (a.left + (a.width - s) / 2), dy = y - (a.top + (a.height - s) / 2), k = 44 / s; i.style.transformOrigin = '0 0'
      i.animate([{ transform: 'none', opacity: .96 }, { transform: `translate(${dx * .55}px, ${dy * .32}px) scale(${(1 + k) / 2.1})`, opacity: 1, offset: .5 }, { transform: `translate(${dx}px, ${dy}px) scale(${k})`, opacity: .9 }], { duration: 760, easing: 'cubic-bezier(.5, 0, .2, 1)' }).finished.catch(() => {}).then(() => i.remove()) })
  }
  $('.pd-shelves').addEventListener('click', (e) => {
    const c = e.target.closest('.good'), b = e.target.closest('button'), p = c && goods[c.id]; if (!p || !b) return
    if (b.dataset.finish) { pick[p.id] = b.dataset.finish; show(p) } else if ('add' in b.dataset) toggle(p, $('.good-pic', c))
  })

  // ---------------------------------------------------------------- categories and filters
  // the colours one can filter by, and which finishes count to each of them
  const TONES = [['Light', '#E4DFD2', ['white', 'sand', 'ash', 'natural', 'stone', 'mist', 'silver', 'mineral', 'ivory']], ['Timber', '#A9733F', ['oak', 'walnut', 'ash']], ['Grey and black', '#3A4146', ['graphite', 'grey', 'black', 'stone', 'silver']], ['Blue and green', '#2F6D78', ['petrol', 'navy', 'moss', 'sage']], ['Warm', '#8E3244', ['wine', 'rust', 'ochre']]]
  const tone = (v) => TONES.find(t => t[0] === v), uniq = (a) => [...new Set(a.filter(Boolean))]
  // each filter: its name on the button, what it offers, and the test
  const SETS = {
    maker: { name: 'Maker', of: () => Object.keys(R.makers), say: (v) => R.makers[v], test: (p, v) => p.maker === v },
    colour: { name: 'Colour', of: () => TONES.map(t => t[0]), say: (v) => v, dot: (v) => tone(v)[1], test: (p, v) => p.finishes.some(f => tone(v)[2].includes(f.id)) && (v !== 'Timber' || !['velour', 'linen'].includes(p.id)) },
    surface: { name: 'Surface', of: () => uniq(R.products.map(p => p.texture)).sort(), say: (v) => v, test: (p, v) => p.texture === v },
    use: { name: 'Use', of: () => uniq(R.products.map(p => p.use)).sort(), say: (v) => v, test: (p, v) => p.use === v }
  }
  const K = Object.keys(SETS), state = { cat: '' }; for (const k of K) state[k] = ''
  const fits = (p, skip, s = state) => (skip === 'cat' || !s.cat || p.cat === s.cat) && K.every(k => k === skip || !s[k] || SETS[k].test(p, s[k])), count = (skip, test, s) => R.products.filter(p => fits(p, skip, s) && (!test || test(p))).length
  const bar = $('.pd-bar'), tabs = $$('.pd-cats .chip'), more = $('.pd-more'), none = $('.pd-none'), row = document.createElement('div'), wipe = document.createElement('button'), panel = document.createElement('div'); let unfolded = ''
  row.className = 'pd-picks'; row.innerHTML = K.map(k => `<button type="button" class="chip" data-k="${k}" aria-expanded="false" aria-controls="pd-panel"><span>${SETS[k].name}</span>${ICON['chevron-down']}</button>`).join('')
  wipe.type = 'button'; wipe.className = 'pd-wipe'; wipe.dataset.clear = ''; wipe.innerHTML = `${ICON.x}<span>Clear</span>`; wipe.setAttribute('aria-label', 'Clear the filters'); wipe.hidden = true; more.append(row, wipe)
  panel.className = 'pd-panel paper'; panel.id = 'pd-panel'; panel.hidden = true; panel.setAttribute('role', 'group'); $('.wrap', bar).append(panel); const knobs = $$('.chip', row)

  function sort (quick) {
    const run = () => {
      for (const s of $$('.shelf')) { let any = false; for (const c of $$('.good', s)) { const ok = fits(goods[c.id]); c.hidden = !ok; any = any || ok } s.hidden = !any; $('.goods', s).scrollLeft = 0 }      // on phones a shelf begins at its first product again
      const n = count(); none.hidden = n > 0; if (state.colour) for (const p of R.products) if (fits(p) && !tone(state.colour)[2].includes(pick[p.id])) { pick[p.id] = p.finishes.find(f => tone(state.colour)[2].includes(f.id)).id; show(p) }
    }
    if (!quick && document.startViewTransition && !calm.matches) document.startViewTransition(run); else run()
    const n = count(), on = K.some(k => state[k]); wipe.hidden = !on; told.textContent = `${n} ${n === 1 ? 'product' : 'products'}`
    tabs.forEach(b => { b.setAttribute('aria-pressed', b.dataset.cat === state.cat); const m = count('cat', p => !b.dataset.cat || p.cat === b.dataset.cat); $('small', b).textContent = m; b.classList.toggle('faint', !m) })
    knobs.forEach(b => { const v = state[b.dataset.k], s = SETS[b.dataset.k]; b.setAttribute('aria-pressed', !!v); $('span', b).textContent = v ? s.say(v) : s.name; b.setAttribute('aria-label', v ? `${s.name}: ${s.say(v)}` : s.name) })
    tell(n); $$('.maker').forEach(b => b.setAttribute('aria-pressed', b.dataset.maker === state.maker)); if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), quick ? 0 : 700)
  }
  /** the choices of one filter, under its button. Only what would find something is offered */
  function unfold (k) {
    unfolded = k; panel.hidden = !k; knobs.forEach(b => b.setAttribute('aria-expanded', b.dataset.k === k)); if (!k) return
    const s = SETS[k], b = knobs.find(b => b.dataset.k === k); panel.setAttribute('aria-label', s.name)
    panel.innerHTML = s.of().map(v => [v, count(k, p => s.test(p, v))]).filter(([v, n]) => n || state[k] === v).map(([v, n]) => `<button type="button" class="chip" data-v="${esc(v)}" aria-pressed="${state[k] === v}">${s.dot ? `<i style="--c:${s.dot(v)}"></i>` : ''}${esc(s.say(v))} <small>${n}</small></button>`).join('')
    const w = panel.parentElement.getBoundingClientRect(), x = b.getBoundingClientRect().left - w.left; panel.style.setProperty('--x', Math.max(0, Math.min(x, w.width - panel.offsetWidth - parseFloat(getComputedStyle(panel.parentElement).paddingRight))) + 'px')
  }
  const clear = () => { for (const k of K) state[k] = '' }, shelfTop = () => $('.pd-shelves').getBoundingClientRect().top + scrollY - bar.offsetHeight - 66
  /** back to the first shelf, when one stands further down, or when the bar has not arrived at the top yet */
  const up = () => { const y = shelfTop(); if (scrollY > y + 4) go(y) }
  const set = (k, v) => { state[k] = state[k] === v ? '' : v; sort(); up() }
  tabs.forEach(b => b.addEventListener('click', () => { unfold(''); state.cat = b.dataset.cat; if (!count()) clear(); sort(); const y = shelfTop(); if (scrollY > y + 4 || innerHeight * .8 < $('.pd-shelves').getBoundingClientRect().top) go(y); const r = b.parentElement; r.scrollTo({ left: b.offsetLeft - (r.clientWidth - b.offsetWidth) / 2, behavior: calm.matches ? 'auto' : 'smooth' }) }))
  row.addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (b) unfold(unfolded === b.dataset.k ? '' : b.dataset.k) })
  panel.addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (!b) return; const k = unfolded; unfold(''); set(k, b.dataset.v); knobs.find(b => b.dataset.k === k).focus({ preventScroll: true }) })
  document.addEventListener('click', (e) => { if (e.target.closest('[data-clear]')) { unfold(''); clear(); if (!count()) state.cat = ''; sort(); up() } })
  document.addEventListener('pointerdown', (e) => { if (unfolded && !e.target.closest('.pd-panel, .pd-picks')) unfold('') }); addEventListener('keydown', (e) => { if (e.key === 'Escape' && unfolded) { const b = knobs.find(b => b.dataset.k === unfolded); unfold(''); b.focus() } })
  more.addEventListener('scroll', () => { if (unfolded) unfold('') }, { passive: true }); addEventListener('resize', () => { if (unfolded) unfold(unfolded) })

  // ---- on phones all filters stand in one sheet that comes up from below. Nothing changes on the page until Apply is pressed
  const sheet = document.createElement('dialog'), sift = document.createElement('div'); let draft = { ...state }
  sift.className = 'pd-sift'; sift.innerHTML = `<button type="button" class="chip pd-open-sheet" aria-haspopup="dialog">${ICON['adjustments-horizontal']}<span>Filter</span><small></small></button><span class="pd-chosen"></span><span class="pd-sum"></span>`; $('.wrap', bar).append(sift)
  sheet.className = 'pd-sheet paper'; sheet.setAttribute('aria-labelledby', 'sheet-title'); sheet.dataset.lenisPrevent = ''
  sheet.innerHTML = `<div class="sheet-head"><h2 id="sheet-title">Filter</h2><button type="button" class="sheet-shut" aria-label="Close the filters">${ICON.x}</button></div><div class="sheet-body">${K.map(k => `<fieldset class="sheet-set"><legend>${SETS[k].name}</legend><div class="chips">${SETS[k].of().map(v => `<button type="button" class="chip" data-k="${k}" data-v="${esc(v)}">${SETS[k].dot ? `<i style="--c:${SETS[k].dot(v)}"></i>` : ''}${esc(SETS[k].say(v))} <small></small></button>`).join('')}</div></fieldset>`).join('')}</div><div class="sheet-foot"><button type="button" class="button line sheet-reset">Reset</button><button type="button" class="button prime sheet-apply"><span></span></button></div>`
  document.body.append(sheet)
  const choices = $$('.sheet-set .chip', sheet), apply = $('.sheet-apply', sheet), reset = $('.sheet-reset', sheet), opener = $('.pd-open-sheet', sift), chosen = $('.pd-chosen', sift), many = (n) => `${n} ${n === 1 ? 'product' : 'products'}`
  /** the sheet: what is chosen in it, and how many products each choice would leave */
  const mark = () => {
    choices.forEach(b => { const { k, v } = b.dataset, on = draft[k] === v, n = count(k, p => SETS[k].test(p, v), draft); b.setAttribute('aria-pressed', on); b.disabled = !n && !on; $('small', b).textContent = n }); const n = count('', null, draft)
    $('span', apply).textContent = n ? `Apply, ${many(n)}` : 'No product matches'; apply.disabled = !n; reset.disabled = !K.some(k => draft[k])
  }
  /** the page: what is applied */
  function tell (n) {
    const on = K.filter(k => state[k]); $('small', opener).textContent = on.length || ''; opener.setAttribute('aria-label', on.length ? `Filter, ${on.length} applied` : 'Filter'); $('.pd-sum', sift).textContent = many(n)
    chosen.innerHTML = on.map(k => `<button type="button" class="chip" data-k="${k}" aria-label="Remove the filter ${esc(SETS[k].name)}: ${esc(SETS[k].say(state[k]))}">${SETS[k].dot ? `<i style="--c:${SETS[k].dot(state[k])}"></i>` : ''}${esc(SETS[k].say(state[k]))}${ICON.x}</button>`).join('')
  }
  const hold = (on) => { const l = KE.header.lenis; if (l) on ? l.stop() : l.start(); document.documentElement.style.overflow = on ? 'hidden' : '' }
  const shutSheet = (then) => {
    if (!sheet.open || sheet.classList.contains('goes')) return; const end = () => { sheet.classList.remove('goes'); sheet.style.cssText = ''; sheet.close(); hold(false); opener.focus({ preventScroll: true }); if (then) then() }
    if (calm.matches) return end(); sheet.classList.add('goes'); setTimeout(end, 250)
  }
  opener.addEventListener('click', () => { draft = { ...state }; mark(); hold(true); sheet.showModal(); $('.sheet-body', sheet).scrollTop = 0 })
  $('.sheet-shut', sheet).addEventListener('click', () => shutSheet()); sheet.addEventListener('cancel', (e) => { e.preventDefault(); shutSheet() }); sheet.addEventListener('click', (e) => { if (e.target === sheet) { const r = sheet.getBoundingClientRect(); if (e.clientY < r.top || e.clientX < r.left || e.clientX > r.right) shutSheet() } })
  $('.sheet-body', sheet).addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (!b) return; const { k, v } = b.dataset; draft[k] = draft[k] === v ? '' : v; mark() })
  reset.addEventListener('click', () => { for (const k of K) draft[k] = ''; mark(); choices[0].focus({ preventScroll: true }) })
  apply.addEventListener('click', () => shutSheet(() => { for (const k of K) state[k] = draft[k]; sort(); up() }))
  chosen.addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (b) { state[b.dataset.k] = ''; sort(); up(); opener.focus({ preventScroll: true }) } })
  // the head of the sheet can be pulled down to close it
  { const head = $('.sheet-head', sheet); let y0 = null, y = 0, t0 = 0
    head.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; y0 = e.clientY; y = 0; t0 = e.timeStamp; head.setPointerCapture(e.pointerId); sheet.style.animation = 'none' })
    head.addEventListener('pointermove', (e) => { if (y0 === null) return; y = Math.max(0, e.clientY - y0); sheet.style.transform = `translateY(${y}px)` })
    for (const n of ['pointerup', 'pointercancel']) head.addEventListener(n, (e) => { if (y0 === null) return; y0 = null; const quick = y / Math.max(1, e.timeStamp - t0) > .5; if (n === 'pointerup' && (y > 110 || (quick && y > 24))) { sheet.style.cssText = `--pull: ${y}px`; return shutSheet() } sheet.style.transition = 'transform .35s cubic-bezier(.16, 1, .3, 1)'; sheet.style.transform = ''; setTimeout(() => { if (sheet.open && y0 === null) sheet.style.transition = '' }, 360) }) }
  matchMedia('(max-width: 760px), (max-height: 500px) and (pointer: coarse)').addEventListener('change', (e) => { unfold(''); if (!e.matches) shutSheet() })

  // ---------------------------------------------------------------- the makers: their logos pass by slowly. They can be pushed, and a click shows what we have from that maker
  const strip = $('.maker-strip'), ul = $('ul', strip)
  if (strip) {
    let w = 0, x = 0, speed = 0, held = false, over = false, moved = 0, last = 0, lastX = 0, seen = false, raf = 0; const PACE = 28
    strip.addEventListener('click', (e) => { const b = e.target.closest('.maker'); if (b && moved < 6) set('maker', b.dataset.maker) })
    if (!calm.matches) {
      strip.classList.add('runs'); const first = [...ul.children]
      const fill = () => { while (ul.children.length > first.length) ul.lastChild.remove(); const gap = parseFloat(getComputedStyle(ul).columnGap) || 0; w = first.reduce((a, l) => a + l.offsetWidth + gap, 0); for (let i = Math.ceil(strip.offsetWidth / w); i > 0; i--) for (const l of first) { const c = l.cloneNode(true); c.setAttribute('aria-hidden', 'true'); $('button', c).tabIndex = -1; ul.append(c) } }
      const put = () => { x = ((x % w) + w) % w; ul.style.transform = `translate3d(${-x}px, 0, 0)` }
      const run = (t) => { raf = seen ? requestAnimationFrame(run) : 0; const d = Math.min(.05, (t - last) / 1000 || 0); last = t; if (held) return; const want = over ? 0 : PACE; speed += (want - speed) * Math.min(1, d * 3.2); if (Math.abs(speed) > .2) { x += speed * d; put() } }
      fill(); addEventListener('resize', () => { fill(); put() }); new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf) { last = performance.now(); raf = requestAnimationFrame(run) } }).observe(strip)
      strip.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') over = true }); strip.addEventListener('pointerleave', () => { over = false })
      strip.addEventListener('pointerdown', (e) => { held = true; moved = 0; lastX = e.clientX; last = e.timeStamp; speed = 0 }); strip.addEventListener('dragstart', (e) => e.preventDefault())
      addEventListener('pointermove', (e) => { if (!held) return; const d = lastX - e.clientX; if (!d) return; moved += Math.abs(d); x += d; put(); speed = speed * .6 + .4 * d / Math.max(.008, (e.timeStamp - last) / 1000); last = e.timeStamp; lastX = e.clientX; if (moved > 6) strip.classList.add('pushed') }, { passive: true })
      for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { if (!held) return; held = false; speed = Math.max(-1600, Math.min(1600, speed)); last = performance.now(); setTimeout(() => { moved = 0; strip.classList.remove('pushed') }, 60) })
      // with the keyboard: the row stands still and brings the chosen logo into view
      strip.addEventListener('focusin', (e) => { const b = e.target.closest('.maker'); if (!b || !b.matches(':focus-visible')) return; over = true; strip.scrollLeft = 0; const l = b.parentElement; x = l.offsetLeft - Math.max(20, strip.offsetWidth * .1); put() }); strip.addEventListener('focusout', () => { over = strip.matches(':hover') })
    }
  }

  // ---------------------------------------------------------------- the quotation list
  const tray = $('.tray'), list = $('.tray-list'), rows = $('ul', list), knobT = $('.tray-open'), lift = (on) => { tray.classList.toggle('open', on); list.inert = !on; knobT.setAttribute('aria-expanded', on) }
  const picture = (q) => q.image && /^[\w/.-]+$/.test(q.image) ? `<img src="${root}${q.image}" alt="" width="56" height="56">` : '<i></i>'
  Quote.on((L) => {
    tray.hidden = !L.length; if (!L.length) lift(false); $('.tray-pics').innerHTML = L.slice(-4).map(picture).join(''); $('.tray-count').textContent = `${L.length} ${L.length === 1 ? 'product' : 'products'} chosen`
    rows.innerHTML = L.map((q, i) => `<li>${picture(q)}<div><b>${esc(q.name)}</b><small>${esc(q.choice || '')}</small></div><button type="button" data-i="${i}" aria-label="Remove ${esc(q.name)}">${ICON.x}</button></li>`).join(''); R.products.forEach(marked)
  })
  knobT.addEventListener('click', () => lift(!tray.classList.contains('open'))); rows.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) Quote.drop(Quote.list()[b.dataset.i].id) }); $('[data-empty]').addEventListener('click', () => Quote.empty()); document.addEventListener('pointerdown', (e) => { if (tray.classList.contains('open') && !tray.contains(e.target)) lift(false) })

  // ---------------------------------------------------------------- links to a category, a product, the list
  sort(true)
  const arrive = () => {
    const h = decodeURIComponent(location.hash.slice(1)); if (h === 'quote') { if (Quote.list().length) lift(true); return }
    if (R.kind[h]) { state.cat = h; clear(); sort(true); requestAnimationFrame(() => go(shelfTop())) }
    else if (goods[h]) { const c = cards[h]; if (c.hidden) { state.cat = ''; clear(); sort(true) } requestAnimationFrame(() => { go(c.getBoundingClientRect().top + scrollY - bar.offsetHeight - 90); if (phone.matches) c.parentElement.scrollTo({ left: c.offsetLeft - 20 }); c.classList.remove('seen'); void c.offsetWidth; c.classList.add('seen') }) }
  }
  arrive(); addEventListener('hashchange', arrive); $('.board').addEventListener('click', (e) => { const a = e.target.closest('a'); if (a && a.hash === location.hash) { e.preventDefault(); arrive() } })
})()
