/* The Products page: filters, choices on the cards, the quotation list and the brochure as a book. The cards themselves are written by tools/make-pages.py
   from content/products.json, so the page can be read without this file. */
(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)], B = window.Brochure, { esc } = B, R = JSON.parse($('#range').textContent), root = document.documentElement.dataset.root || ''
  const goods = Object.fromEntries(R.products.map(p => [p.id, p])), cards = Object.fromEntries($$('.good').map(c => [c.id, c])), calm = matchMedia('(prefers-reduced-motion: reduce)'), phone = matchMedia('(max-width: 760px)'), told = $('#told')
  const X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>', TICK = '<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m3 9.5 4 4 8-9"/></svg>'
  // the colours one can filter by, and what counts to each of them
  const TONES = [['Light', '#E4DFD2', ['white', 'sand', 'ash', 'natural', 'stone', 'mist', 'silver', 'mineral']], ['Timber', '#A9733F', ['oak', 'walnut', 'ash']], ['Grey and black', '#3A4146', ['graphite', 'grey', 'black', 'stone', 'silver']], ['Blue and green', '#2F6D78', ['petrol', 'navy', 'moss', 'sage']], ['Warm', '#8E3244', ['wine', 'rust', 'ochre']]]
  const depthOf = (p) => p.depth && p.options.find(o => o.unit === 'mm' && o.values.every(B.num)), finish = (p, id) => p.finishes.find(f => f.id === id) || p.finishes[0]
  // what is chosen for each product: a finish, and the options by name
  const pick = {}; for (const p of R.products) { const c = cards[p.id], d = depthOf(p); pick[p.id] = { f: c.dataset.finish, o: d ? { [d.label]: c.dataset.depth } : {} } }
  const key = (p) => `${p.id}/${pick[p.id].f}`, choice = (p) => [finish(p, pick[p.id].f).name, ...p.options.filter(o => pick[p.id].o[o.label]).map(o => `${o.label.toLowerCase()} ${pick[p.id].o[o.label]}${o.unit ? ' ' + o.unit : ''}`)].join(', ')
  const entry = (p) => { const f = finish(p, pick[p.id].f); return { id: key(p), name: p.name, kind: R.kind[p.cat], choice: choice(p), image: `assets/images/products/small/${p.picture}-${f.id}.webp`, link: `products/#${p.id}`, product: p.id } }

  // ---------------------------------------------------------------- the cards
  const sizes = (c) => $('img', c).sizes
  function show (p) {
    const c = cards[p.id], f = finish(p, pick[p.id].f), d = depthOf(p), img = $('.good-pic img:not(.old)', c)
    if (c.dataset.finish !== f.id) {
      c.dataset.finish = f.id; const n = new Image(); n.sizes = sizes(c); n.srcset = `${B.pic(p, f, 'card')} 640w, ${B.pic(p, f)} 1120w`; n.src = B.pic(p, f, 'card'); n.alt = ''; n.width = 640; n.height = 480; c.asked = n
      const put = () => { if (c.asked !== n) return; $$('.old', c).forEach(o => o.remove()); img.before(n); requestAnimationFrame(() => { img.classList.add('old'); setTimeout(() => img.remove(), calm.matches ? 0 : 460) }) }; (n.decode ? n.decode() : Promise.resolve()).then(put, put)
      $('.good-edge', c).style.setProperty('--c', f.colour)
    }
    $$('[data-finish]', c).forEach(b => b.setAttribute('aria-pressed', b.dataset.finish === f.id)); if (d) { c.style.setProperty('--mm', pick[p.id].o[d.label]); $$('[data-depth]', c).forEach(b => b.setAttribute('aria-pressed', b.dataset.depth === String(pick[p.id].o[d.label]))) }
    marked(p)
  }
  function marked (p) { const c = cards[p.id], on = Quote.has(key(p)), b = $('[data-add]', c); if (c.classList.contains('in') === on && b.hasAttribute('aria-pressed')) return; c.classList.toggle('in', on); b.setAttribute('aria-pressed', on); b.innerHTML = on ? `${TICK}<span>In your quote</span>` : '<span>Add to quote</span>' }
  function choose (p, what, value) { const q = pick[p.id], was = key(p), had = Quote.has(was); if (what === 'finish') q.f = value; else q.o[what] = value; show(p); if (what !== 'finish' && had) Quote.add(entry(p)) }
  function toggle (p, from) {
    if (Quote.has(key(p))) { Quote.drop(key(p)); told.textContent = `${p.name} removed from your quotation list`; return }
    Quote.add(entry(p)); told.textContent = `${p.name}, ${choice(p)}, added to your quotation list`; if (from && !calm.matches) fly(from, B.pic(p, finish(p, pick[p.id].f), 'small'))
  }
  function fly (from, src) {
    const a = from.getBoundingClientRect(), i = new Image(); i.src = src; i.className = 'flying'; const s = Math.min(a.width, a.height, 260); Object.assign(i.style, { left: a.left + (a.width - s) / 2 + 'px', top: a.top + (a.height - s) / 2 + 'px', width: s + 'px', height: s + 'px' }); document.body.append(i)
    requestAnimationFrame(() => { const t = $('.tray-pics').getBoundingClientRect(), y = innerHeight - 74, x = Math.max(20, t.left), dx = x - (a.left + (a.width - s) / 2), dy = y - (a.top + (a.height - s) / 2), k = 44 / s; i.style.transformOrigin = '0 0'
      i.animate([{ transform: 'none', opacity: .96 }, { transform: `translate(${dx * .55}px, ${dy * .32}px) scale(${(1 + k) / 2.1})`, opacity: 1, offset: .5 }, { transform: `translate(${dx}px, ${dy}px) scale(${k})`, opacity: .9 }], { duration: 760, easing: 'cubic-bezier(.5, 0, .2, 1)' }).finished.catch(() => {}).then(() => i.remove()) })
  }
  $('.pd-shelves').addEventListener('click', (e) => {
    const c = e.target.closest('.good'), p = c && goods[c.id]; if (!p) return; const b = e.target.closest('button, a'); if (!b) return
    if (b.dataset.finish) choose(p, 'finish', b.dataset.finish); else if (b.dataset.depth) choose(p, depthOf(p).label, b.dataset.depth)
    else if ('add' in b.dataset) toggle(p, $('.good-pic', c)); else if ('view' in b.dataset && !e.metaKey && !e.ctrlKey && !e.shiftKey) { e.preventDefault(); open(p, b.getAttribute('tabindex') === '-1' ? $('.good-do [data-view]', c) : b) }
  })

  // ---------------------------------------------------------------- categories and filters
  const tabs = $$('.pd-tabs button'), sift = $('.pd-sift'), none = $('.pd-none'), knob = document.createElement('button'), state = { cat: '', Colour: '', Thickness: '', Texture: '', Pattern: '' }
  knob.type = 'button'; knob.className = 'pd-knob'; knob.setAttribute('aria-expanded', 'false'); knob.setAttribute('aria-label', 'Filter'); knob.innerHTML = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 6h9M15 6h3M2 14h3M9 14h9"/><circle cx="13" cy="6" r="2"/><circle cx="7" cy="14" r="2"/></svg><span>Filter</span><b></b>'; $('.pd-tabs').append(knob)
  const toneOf = (p) => TONES.find(t => t[0] === state.Colour), tests = {
    Colour: (p, v) => { const t = TONES.find(t => t[0] === v); return p.finishes.some(f => t[2].includes(f.id) && (v !== 'Timber' || p.cat !== 'carpets')) }, Thickness: (p, v) => { const d = depthOf(p); return !!d && d.values.map(String).includes(v) }, Texture: (p, v) => p.texture === v, Pattern: (p, v) => p.pattern === v }
  const fits = (p, skip) => (!state.cat || p.cat === state.cat) && Object.keys(tests).every(k => k === skip || !state[k] || tests[k](p, state[k]))
  // two in a row, wide and narrow in turn, or three
  const ROWS = { 1: [7], 2: [7, 5], 3: [4, 4, 4], 4: [7, 5, 5, 7], 5: [7, 5, 4, 4, 4], 6: [7, 5, 5, 7, 7, 5], 7: [7, 5, 4, 4, 4, 5, 7], 8: [7, 5, 4, 4, 4, 4, 4, 4] }
  function sort (quick) {
    let n = 0; const run = () => { n = 0; for (const s of $$('.shelf')) { const on = $$('.good', s).filter(c => { const ok = fits(goods[c.id]); c.hidden = !ok; return ok }); n += on.length; s.hidden = !on.length; const w = ROWS[on.length] || []; on.forEach((c, i) => { c.style.setProperty('--w', w[i] || 4); c.toggleAttribute('data-wide', (w[i] || 4) !== 4) }) } none.hidden = n > 0
      const t = toneOf(); for (const p of R.products) if (fits(p)) { if (t) { const f = p.finishes.find(f => t[2].includes(f.id)); if (f && !t[2].includes(pick[p.id].f)) { pick[p.id].f = f.id; show(p) } } const d = depthOf(p); if (d && state.Thickness && String(pick[p.id].o[d.label]) !== state.Thickness) { pick[p.id].o[d.label] = state.Thickness; show(p) } } }
    if (!quick && document.startViewTransition && !calm.matches) document.startViewTransition(run); else run()
    const m = Object.keys(tests).filter(k => state[k]).length; $('b', knob).textContent = m || ''; tabs.forEach(b => b.setAttribute('aria-pressed', b.dataset.cat === state.cat)); told.textContent = `${R.products.filter(p => fits(p)).length} products`; if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), quick ? 0 : 700)
  }
  function panel () {
    const inCat = R.products.filter(p => !state.cat || p.cat === state.cat), uniq = (a) => [...new Set(a)], sets = []
    sets.push(['Colour', TONES.filter(t => inCat.some(p => tests.Colour(p, t[0]))).map(t => [t[0], t[1]])])
    if (state.cat) { const d = uniq(inCat.flatMap(p => (depthOf(p) || { values: [] }).values.map(String))).sort((a, b) => a - b); if (d.length > 1) sets.push([state.cat === 'carpets' ? 'Pile height, mm' : 'Thickness, mm', d.map(v => [v]), 'Thickness']) }
    const t = uniq(inCat.map(p => p.texture).filter(Boolean)), q = uniq(inCat.map(p => p.pattern).filter(Boolean)); if (t.length > 1) sets.push(['Texture', t.map(v => [v])]); if (q.length > 1) sets.push(['Pattern', q.map(v => [v])])
    sift.innerHTML = sets.map(([name, V, id]) => `<div role="group" aria-label="${name}"><h3>${name}</h3><div class="set">${V.map(([v, c]) => `<button type="button" class="chip" data-k="${id || name}" data-v="${esc(v)}" aria-pressed="${state[id || name] === v}">${c ? `<i style="--c:${c}"></i>` : ''}${esc(v)}</button>`).join('')}</div></div>`).join('') + `<div class="end-row"><button type="button" class="link" data-clear>Clear</button><button type="button" class="button" data-done><span>Show ${R.products.filter(p => fits(p)).length} products</span></button></div>`
  }
  const unfold = (on) => { sift.hidden = !on; knob.setAttribute('aria-expanded', on); if (on) panel() }, clear = () => { for (const k in tests) state[k] = '' }
  const up = () => { const y = $('.pd-shelves').getBoundingClientRect().top + scrollY - 64; if (scrollY > y + 4 || scrollY < y - 60) go(y) }, go = (y) => { const L = window.ECO && ECO.header && ECO.header.lenis; if (L) L.scrollTo(y, { duration: calm.matches ? 0 : .9 }); else scrollTo({ top: y, behavior: calm.matches ? 'auto' : 'smooth' }) }
  tabs.forEach(b => b.addEventListener('click', () => { state.cat = b.dataset.cat; clear(); sort(); if (!sift.hidden) panel(); up(); b.scrollIntoView({ block: 'nearest', inline: 'center' }) }))
  knob.addEventListener('click', () => { const on = sift.hidden; unfold(on); if (on && $('.pd-bar').getBoundingClientRect().top > 90) up() }); document.addEventListener('click', (e) => { if (e.target.closest('[data-clear]')) { clear(); sort(); if (!sift.hidden) panel() } })
  sift.addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (e.target.closest('[data-done]')) { unfold(false); up(); return } if (!b) return; const { k, v } = b.dataset; state[k] = state[k] === v ? '' : v; sort(); $$('.chip', sift).forEach(c => c.setAttribute('aria-pressed', state[c.dataset.k] === c.dataset.v)); $('[data-done] span', sift).textContent = `Show ${R.products.filter(p => fits(p)).length} products` })
  document.addEventListener('pointerdown', (e) => { if (!sift.hidden && !e.target.closest('.pd-bar')) unfold(false) }); addEventListener('keydown', (e) => { if (e.key === 'Escape' && !sift.hidden) { unfold(false); knob.focus() } })

  // ---------------------------------------------------------------- the quotation list
  const tray = $('.tray'), list = $('.tray-list'), ul = $('ul', list), knobT = $('.tray-open'), lift = (on) => { tray.classList.toggle('open', on); list.inert = !on; knobT.setAttribute('aria-expanded', on) }
  const picture = (q) => q.image && /^[\w/.-]+$/.test(q.image) ? `<img src="${root}${q.image}" alt="" width="56" height="56">` : '<i></i>'
  Quote.on((L) => {
    tray.hidden = !L.length; if (!L.length) lift(false); $('.tray-pics').innerHTML = L.slice(-4).map(picture).join(''); $('.tray-count').textContent = `${L.length} ${L.length === 1 ? 'product' : 'products'} chosen`
    ul.innerHTML = L.map((q, i) => `<li>${picture(q)}<div><b>${esc(q.name)}</b><small>${esc(q.choice || '')}</small></div><button type="button" data-i="${i}" aria-label="Remove ${esc(q.name)}">${X}</button></li>`).join(''); R.products.forEach(marked); if (reader && reader.p) added()
  })
  knobT.addEventListener('click', () => lift(!tray.classList.contains('open'))); ul.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) Quote.drop(Quote.list()[b.dataset.i].id) }); $('[data-empty]').addEventListener('click', () => Quote.empty()); document.addEventListener('pointerdown', (e) => { if (tray.classList.contains('open') && !tray.contains(e.target)) lift(false) })

  // ---------------------------------------------------------------- the brochure as a book
  var reader = $('.reader')
  const added = () => { const b = $('[data-add]', reader), on = Quote.has(key(reader.p)); if (b) { b.classList.toggle('prime', !on); b.innerHTML = on ? `${TICK}<span>In your quote</span>` : '<span>Add to quote</span>'; b.setAttribute('aria-pressed', on) } }
  function bind (p) {                                                      // the pages, as a book or below one another
    const L = B.pages(p, finish(p, pick[p.id].f), R), table = $('.reader-table .book', reader), flat = $('.reader-pages', reader); flat.innerHTML = phone.matches ? L.join('') : ''; if (phone.matches) { table.innerHTML = ''; return }
    table.innerHTML = [0, 1, 2].map(i => `<div class="sheet" data-i="${i}">${L[i * 2]}${L[i * 2 + 1]}</div>`).join(''); turn(reader.at || 0, true)
  }
  function turn (at, quick) {
    at = Math.max(0, Math.min(3, at)); const book = $('.book', reader), from = reader.at || 0, S = $$('.sheet', book); reader.at = at; book.dataset.at = at
    S.forEach((s, i) => { const over = i < at, moving = over !== s.classList.contains('over'), rest = over ? i : 10 - i; clearTimeout(s.t); if (moving && !quick) { s.style.zIndex = 30 - Math.abs(i - (at > from ? 0 : 3)); s.t = setTimeout(() => { s.style.zIndex = rest }, 620) } else s.style.zIndex = rest; s.classList.toggle('over', over); $$('.leaf', s).forEach((l, k) => { l.inert = !(i * 2 + k === at * 2 || i * 2 + k === at * 2 - 1) }) })
    const [a, b] = $$('.reader-turn button', reader); a.disabled = at === 0; b.disabled = at === 3
  }
  function open (p, from) {
    reader.p = p; reader.from = from; reader.at = 0; const f = pick[p.id]
    reader.innerHTML = `<button type="button" class="reader-shut" aria-label="Close the brochure">${X}</button><div class="reader-table"><div class="book" data-at="0"></div><div class="reader-turn"><button type="button" aria-label="Page back"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="m15 4-8 8 8 8"/></svg></button><button type="button" aria-label="Next page"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="m9 4 8 8-8 8"/></svg></button></div></div><div class="reader-pages"></div>
      <div class="reader-side slate"><div><h2>${esc(p.name)}</h2><p>${esc(p.line)}</p></div>${p.finishes.length > 1 ? `<div class="pick-row finish"><span>Finish <b></b></span><div class="good-finish" role="group" aria-label="Finish">${p.finishes.map(q => `<button type="button" data-finish="${q.id}" aria-label="${esc(q.name)}" title="${esc(q.name)}" style="--c:${q.colour}"></button>`).join('')}</div></div>` : ''}
      ${p.options.map((o, i) => `<div class="pick-row"><span>${esc(o.label)}${o.unit ? ', ' + esc(o.unit) : ''}</span><div class="set" role="group" aria-label="${esc(o.label)}">${o.values.map(v => `<button type="button" class="chip" data-o="${i}" data-v="${esc(v)}">${esc(v)}</button>`).join('')}</div></div>`).join('')}
      <div class="reader-do"><button type="button" class="button" data-add></button><a class="link" href="${root}assets/brochures/${p.id}.pdf" download="Khushnuma-${p.id}.pdf">Download the brochure<span class="sr">, PDF</span></a></div></div>`
    sideMarks(); bind(p); added(); reader.classList.remove('shut'); reader.showModal(); const L = window.ECO && ECO.header && ECO.header.lenis; if (L) L.stop(); document.documentElement.style.overflow = 'hidden'
    $('.reader-turn button:last-child', reader).focus({ preventScroll: true }); if (phone.matches) { reader.scrollTop = 0; $('.reader-shut', reader).focus({ preventScroll: true }) }
  }
  function sideMarks () { const p = reader.p, q = pick[p.id]; $$('[data-finish]', reader).forEach(b => b.setAttribute('aria-pressed', b.dataset.finish === q.f)); const n = $('.finish b', reader); if (n) n.textContent = finish(p, q.f).name; $$('[data-o]', reader).forEach(b => b.setAttribute('aria-pressed', String(q.o[p.options[b.dataset.o].label]) === b.dataset.v)) }
  const shut = () => { if (!reader.open) return; reader.classList.add('shut'); setTimeout(() => reader.close(), calm.matches ? 0 : 260) }
  reader.addEventListener('close', () => { document.documentElement.style.overflow = ''; const L = window.ECO && ECO.header && ECO.header.lenis; if (L) L.start(); if (reader.from) reader.from.focus({ preventScroll: true }); reader.innerHTML = ''; reader.p = null; if (/[?&]view=/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash) }); reader.addEventListener('cancel', (e) => { e.preventDefault(); shut() })
  reader.addEventListener('click', (e) => {
    const b = e.target.closest('button'), p = reader.p; if (!p) return
    if (b && b.classList.contains('reader-shut')) shut(); else if (b && b.closest('.reader-turn')) turn(reader.at + (b.nextElementSibling ? -1 : 1))
    else if (b && b.dataset.finish) { choose(p, 'finish', b.dataset.finish); sideMarks(); added(); const y = reader.scrollTop; bind(p); reader.scrollTop = y } else if (b && b.dataset.o) { const o = p.options[b.dataset.o]; choose(p, o.label, String(pick[p.id].o[o.label]) === b.dataset.v && o !== depthOf(p) ? '' : b.dataset.v); sideMarks() }
    else if (b && 'add' in b.dataset) toggle(p); else { const s = e.target.closest('.sheet'); if (s) turn(+s.dataset.i < reader.at ? reader.at - 1 : reader.at + 1); else if (e.target === $('.reader-table', reader)) shut() }
  })
  reader.addEventListener('keydown', (e) => { if (e.target.closest('.reader-side')) return; if (e.key === 'ArrowRight') turn(reader.at + 1); if (e.key === 'ArrowLeft') turn(reader.at - 1) })
  let x0 = null; reader.addEventListener('pointerdown', e => { x0 = e.pointerType === 'touch' && e.target.closest('.reader-table') ? e.clientX : null }); reader.addEventListener('pointerup', e => { if (x0 !== null && Math.abs(e.clientX - x0) > 50) turn(reader.at + (e.clientX < x0 ? 1 : -1)); x0 = null })
  phone.addEventListener('change', () => { if (reader.p) bind(reader.p) })

  // ---------------------------------------------------------------- links to a category, a product, the list
  sort(true)
  const arrive = () => {
    const h = decodeURIComponent(location.hash.slice(1)), view = new URLSearchParams(location.search).get('view'); if (h === 'quote') { if (Quote.list().length) lift(true); return }
    if (R.kind[h]) { state.cat = h; clear(); sort(true); requestAnimationFrame(() => go($('.pd-shelves').getBoundingClientRect().top + scrollY - 64)) }
    else if (goods[h]) { if (state.cat && goods[h].cat !== state.cat) { state.cat = ''; clear(); sort(true) } const c = cards[h]; if (c.hidden) { clear(); sort(true) } requestAnimationFrame(() => { go(c.getBoundingClientRect().top + scrollY - 160); if (phone.matches) c.parentElement.scrollTo({ left: c.offsetLeft - 20 }); c.classList.remove('seen'); void c.offsetWidth; c.classList.add('seen') }) }
    if (goods[view] && !reader.open) open(goods[view], $('.good-do [data-view]', cards[view]))
  }
  arrive(); addEventListener('hashchange', arrive); $('.board').addEventListener('click', (e) => { const a = e.target.closest('a'); if (a && a.hash === location.hash) { e.preventDefault(); arrive() } })
})()
