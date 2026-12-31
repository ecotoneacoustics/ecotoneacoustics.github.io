/* VR page, part 3: everything one can press. The list of materials on the left (at the bottom on phones), the rooms above, the line between two looks,
   the places to stand, and the way into the quotation list. The names and pictures of the materials come from content/products.json. */
(function () {
  'use strict'
  const { ROOMS, Viewer } = KE.VR, F = KE.finish, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], html = document.documentElement, root = html.dataset.root, RANGE = JSON.parse($('#range').textContent)
  KE.base = location.protocol === 'file:' ? '' : root; const goods = Object.fromEntries(RANGE.products.map(p => [p.id, p])), kinds = Object.fromEntries(RANGE.categories.map(c => [c.id, c.name]))
  for (const k in F.EXTRA) goods[k] = { id: k, name: F.EXTRA[k].name, extra: true, finishes: F.EXTRA[k].finishes.map(([id, name, colour]) => ({ id, name, colour })) }
  const el = (tag, cls, html_) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html_ !== undefined) e.innerHTML = html_; return e }
  const box = $('.vr'), canvas = $('#view'), panel = $('.vr-panel'), list = $('.vr-groups'), looks = $('.vr-looks'), split = $('.vr-split'), spots = $('.vr-spots'), places = $('.vr-places'), note = $('.vr-note'), load = $('.vr-load'), phone = matchMedia('(max-width: 760px), (max-height: 520px)')
  let vr, side = 0, open = '', noteTimer = 0
  const short = { 'laminate-floor': 'Laminate', 'grooved-timber': 'Grooved', 'perforated-timber': 'Perforated', 'fabric-panel': 'Fabric', 'felt-panel': 'Felt', 'woodwool-board': 'Woodwool', 'slatted-timber': 'Slatted', 'felt-baffle': 'Baffles', 'mineral-tile': 'Mineral', 'metal-tile': 'Metal', carpets: 'Carpet' }
  const image = (p, f) => goods[p].extra ? '' : `${root}assets/images/products/small/${goods[p].picture}-${f}.webp`, finishOf = (c) => goods[c.p].finishes.find(f => f.id === c.f) || goods[c.p].finishes[0]
  const say = (t) => { note.textContent = t; note.classList.add('on'); html.classList.add('vr-touched'); clearTimeout(noteTimer); noteTimer = setTimeout(() => note.classList.remove('on'), 3600) }
  const parse = (s) => { const [p, f, size] = s.split(' '); return { p, f, size: +size || 1 } }, group = (id) => vr.room.spec.groups.find(g => g.id === id)
  /** the kinds of a group: a whole category of products, or one product */
  const kindsOf = (g) => g.from.map(k => ({ id: k, name: short[k] || goods[k].name, products: kinds[k] ? RANGE.products.filter(p => p.cat === k).map(p => p.id) : [k] }))
  const kindOf = (g, c) => kindsOf(g).find(k => k.products.includes(c.p))
  const patch = (c, cls = '') => { const f = finishOf(c), src = image(c.p, c.f); return `<i class="patch ${cls}" style="--c:${f.colour}">${src ? `<img src="${src}" alt="" width="160" height="160" decoding="async">` : ''}</i>` }

  // ---------------------------------------------------------------- the list of materials
  function rows () {
    const spec = vr.room.spec; list.textContent = ''; looks.textContent = ''
    spec.looks.forEach(([name], i) => { const b = el('button', '', name); b.type = 'button'; b.addEventListener('click', () => take(i)); looks.append(b) })
    for (const g of spec.groups) {
      const c = vr.room.pick[side][g.id], li = el('div', 'vr-group'); li.dataset.id = g.id; const b = el('button', 'vr-row'); b.type = 'button'; b.setAttribute('aria-expanded', 'false'); b.innerHTML = `${patch(c)}<span><b>${g.name}</b><small></small></span>${ICON['chevron-down']}`
      const o = el('div', 'vr-options'); o.append(el('div', 'vr-inner')); li.append(b, o); list.append(li); b.addEventListener('click', () => { const on = open !== g.id; unfold(on ? g.id : phone.matches ? g.id : ''); if (on) vr.glow(g.id) }); name(g)
    }
    if (spec.size) sizes(spec)
    if (spec.wall) {
      const li = el('div', 'vr-group'); li.dataset.id = 'wall'; li.innerHTML = `<button type="button" class="vr-row" aria-expanded="false"><i class="patch"><img src="${root}assets/images/products/small/partition-oak.webp" alt=""></i><span><b>Sliding partition</b><small>One room or two</small></span>${ICON['chevron-down']}</button><div class="vr-options"><div class="vr-inner"></div></div>`
      $('.vr-row', li).addEventListener('click', () => unfold(open === 'wall' && !phone.matches ? '' : 'wall')); list.append(li); const s = el('label', 'vr-slide', `<span>Close the wall</span><input type="range" min="0" max="100" value="${vr.room.wall * 100}">`), a = el('a', 'button line small', 'Ask about partitions'), r = $('input', s); a.href = `${root}contact/?for=partitions`
      r.addEventListener('input', () => { vr.shut(vr.room, r.value / 100); fillOf(r) }); $('.vr-inner', li).append(s, a); fillOf(r)
    }
    unfold(phone.matches || !open ? spec.size ? 'size' : spec.groups[0].id : open); marks()
  }
  // the size of the visitor's own room, in metres or feet
  let feet = false; try { feet = localStorage.getItem('khushnuma-feet') === '1' } catch (e) {}
  const FT = 3.28084, shown = (v) => feet ? Math.round(v * FT * 2) / 2 : Math.round(v * 10) / 10, unit = () => feet ? 'ft' : 'm', square = (v) => feet ? `${Math.round(v * FT * FT)} sq ft` : `${v.toFixed(v < 10 ? 1 : 0)} m²`, measure = () => vr.room.spec.size.map(shown).join(' × ') + ' ' + unit()
  function sizes (spec) {
    const li = el('div', 'vr-group vr-size'); li.dataset.id = 'size'; li.innerHTML = '<button type="button" class="vr-row" aria-expanded="false"><i class="patch ruler">' + ICON['ruler-measure'] + '</i><span><b>Size of your room</b><small></small></span>' + ICON['chevron-down'] + '</button><div class="vr-options"><div class="vr-inner"></div></div>'
    $('.vr-row', li).addEventListener('click', () => unfold(open === 'size' && !phone.matches ? '' : 'size')); list.prepend(li); const into = $('.vr-inner', li), sum = el('p', 'vr-sum'), all = []
    const tell = () => { $('small', li).textContent = measure(); sum.textContent = `Floor ${square(KE.VR.own.area(vr.room, 'floor'))}, feature wall ${square(KE.VR.own.area(vr.room, 'walls'))}`; all.forEach(f => f()) }
    const change = (i, v) => { const s = [...spec.size]; s[i] = v; KE.VR.own.fit(vr.room, s, vr.eye); vr.need = true; tell(); added(false) }
    for (const [i, n] of ['Length', 'Width', 'Height'].entries()) {
      const [a, b] = spec.limit[i], s = el('div', 'vr-slide', `<span>${n}</span><input type="range" min="${a}" max="${b}" step=".05" aria-label="${n}"><input type="number" inputmode="decimal" aria-label="${n}, exact"><em></em>`), [r, x] = $$('input', s); into.append(s)
      r.addEventListener('input', () => change(i, +r.value)); x.addEventListener('change', () => { if (+x.value) change(i, +x.value / (feet ? FT : 1)); else tell() })
      all.push(() => { r.value = spec.size[i]; r.setAttribute('aria-valuetext', `${shown(spec.size[i])} ${feet ? 'feet' : 'metres'}`); fillOf(r); x.value = shown(spec.size[i]); x.step = feet ? .5 : .1; $('em', s).textContent = unit() })
    }
    const u = el('div', 'vr-kinds'); u.setAttribute('role', 'group'); u.setAttribute('aria-label', 'Unit')
    for (const [k, t] of [[false, 'Metres'], [true, 'Feet']]) { const b = el('button', '', t); b.type = 'button'; b.addEventListener('click', () => { feet = k; try { localStorage.setItem('khushnuma-feet', k ? '1' : '0') } catch (e) {} tell() }); all.push(() => b.setAttribute('aria-pressed', feet === k)); u.append(b) }
    const a = el('a', 'button line small', 'Send us your plan'); a.href = `${root}contact/`; into.append(u, sum, a); tell()
  }
  const fillOf = (r) => r.style.setProperty('--p', (r.value - r.min) / (r.max - r.min))
  function name (g) { const c = vr.room.pick[side][g.id], li = $(`[data-id=${g.id}]`, list), q = goods[c.p]; $('small', li).textContent = q.extra ? finishOf(c).name : `${q.name}, ${finishOf(c).name}`; const p = $('.patch', li); p.outerHTML = patch(c) }
  function unfold (id) {
    if (id && !$(`[data-id=${id}]`, list)) id = vr.room.spec.groups[0].id; open = id
    $$('.vr-group', list).forEach(li => { const on = li.dataset.id === id; li.classList.toggle('open', on); $('.vr-row', li).setAttribute('aria-expanded', on); $('.vr-options', li).inert = !on })
    const g = id && group(id); if (g) options(g); if (id && phone.matches) { const r = $(`[data-id=${id}] .vr-row`, list), s = r.parentElement.parentElement; s.scrollTo({ left: r.offsetLeft - 20, behavior: 'smooth' }) }
  }
  function options (g) {
    const c = vr.room.pick[side][g.id], into = $(`[data-id=${g.id}] .vr-inner`, list), K = kindsOf(g), k = kindOf(g, c), was = into.dataset.kind; into.textContent = ''; into.dataset.kind = k.id
    if (K.length > 1) { const t = el('div', 'vr-kinds'); for (const q of K) { const b = el('button', '', q.name); b.type = 'button'; b.setAttribute('aria-pressed', q === k); b.addEventListener('click', () => q !== k && choose(g, { p: q.products[0], f: like(q.products[0], c.f), size: 1 })); t.append(b) } into.append(t) }
    if (k.products.length > 1) into.append(tiles(k.products.map(p => ({ c: { p, f: p === c.p ? c.f : like(p, c.f) }, label: goods[p].name, on: p === c.p })), g, 'designs'))
    const F_ = goods[c.p].finishes; if (F_.length > 1 || k.products.length === 1) into.append(tiles(F_.map(f => ({ c: { p: c.p, f: f.id }, label: f.name, on: f.id === c.f })), g, k.products.length > 1 ? 'ways' : 'finishes'))
    if (F.patterned[c.p]) { const s = el('label', 'vr-slide', `<span>Pattern size</span><input type="range" min="60" max="300" step="20" value="${(c.size || 1) * 100}">`), r = $('input', s); r.addEventListener('input', () => { fillOf(r); clearTimeout(r.t); r.t = setTimeout(() => choose(g, { ...vr.room.pick[side][g.id], size: r.value / 100 }, true), 60) }); fillOf(r); into.append(s) }
    if (!goods[c.p].extra) { const a = el('a', 'button line small', 'See the product'); a.href = `${root}products/#${c.p}`; into.append(a) }
  }
  const like = (p, f) => (goods[p].finishes.find(q => q.id === f) || goods[p].finishes[0]).id
  function tiles (L, g, cls) {
    const w = el('div', `vr-tiles ${cls}`); w.setAttribute('role', 'group')
    for (const q of L) { const b = el('button', '', `${patch(q.c)}<span>${q.label}</span>`); b.type = 'button'; b.setAttribute('aria-pressed', q.on); b.addEventListener('click', () => { const now = vr.room.pick[side][g.id]; if (now.p === q.c.p && now.f === q.c.f) return; choose(g, { ...q.c, size: now.p === q.c.p ? now.size : 1 }) }); w.append(b) }
    return w
  }
  let tried = false                                       // something was chosen by hand on the second side: it is kept when the comparison ends
  function choose (g, c, same) {
    tried = true
    vr.set(side, { [g.id]: c }, false, vr.last); vr.last = null; name(g); const into = $(`[data-id=${g.id}] .vr-inner`, list), at = document.activeElement, back = into.contains(at) ? [...$$('button, input', into)].indexOf(at) : -1
    if (!same) { options(g); if (back >= 0) { const b = $$('button, input', into)[back]; if (b) b.focus({ preventScroll: true }) } } marks(); added(false)
  }
  function take (i) { tried = true; const L = vr.room.spec.looks[i][1], c = {}; for (const k in L) c[k] = parse(L[k]); vr.set(side, c); vr.room.spec.groups.forEach(name); if (open && group(open)) options(group(open)); marks(); added(false) }
  const same = (a, b) => a.p === b.p && a.f === b.f && (a.size || 1) === (b.size || 1)
  function marks () { const p = vr.room.pick[side]; $$('button', looks).forEach((b, i) => { const L = vr.room.spec.looks[i][1]; b.setAttribute('aria-pressed', Object.keys(L).every(k => same(parse(L[k]), p[k]))) }) }

  // ---------------------------------------------------------------- the scene settings: light and picture of the room (js/scene.js). On phones they take the place of the materials
  const knob = $('[data-scene]'), scene = new KE.ScenePanel(box, [knob], (on) => { html.classList.toggle('vr-scene', on); if (on && phone.matches) { scene.back_ = !panel.classList.contains('away'); fold(false) } else if (!on && scene.back_) { scene.back_ = false; fold(true) } if (vr) aside() })
  const light = () => { const n = vr.room.name, on = KE.scenes.button && KE.scenes.has(n); knob.hidden = !on; if (on) scene.show(n); else scene.open(false) }

  // ---------------------------------------------------------------- the quotation list
  const foot = $('.vr-foot'), more = $('.button.line', foot)
  function added (on) { foot.classList.toggle('done', on); $('button span', foot).textContent = on ? 'Added to my quote' : 'Add to my quote'; more.hidden = !(window.Quote && Quote.list().length) }
  function quote () {
    const p = vr.room.pick[side]; let n = 0; for (const g of vr.room.spec.groups) { const c = p[g.id], q = goods[c.p]; if (q.extra) continue; const f = finishOf(c); n++; Quote.add({ id: `${q.id}/${f.id}`, product: q.id, name: q.name, kind: kinds[q.cat], choice: vr.room.spec.size ? `${f.name}, ${KE.VR.own.area(vr.room, g.id) ? `about ${square(KE.VR.own.area(vr.room, g.id))}, ` : ''}for a room of ${measure()}` : `${f.name}, seen in the ${vr.room.spec.title}`, image: `assets/images/products/small/${q.picture}-${f.id}.webp`, link: `products/#${q.id}` }) }
    added(true); say(`${n} materials are in your quotation list.`)
  }

  // ---------------------------------------------------------------- two looks side by side
  function compare (on) {
    vr.compare = on; $('[data-do=compare]').setAttribute('aria-pressed', on); split.hidden = !on; $('.vr-sides').hidden = !on; html.classList.toggle('vr-two', on)
    if (on) { vr.copy(0, 1); line(.5); pressSide(1); take(vr.room.spec.looks.findIndex(([, L]) => !Object.keys(L).every(k => same(parse(L[k]), vr.room.pick[1][k])))); tried = false; say('Drag the line. Change either side.') } else { if (side === 1 && tried) vr.copy(1, 0); side = 0; rows() }
    vr.need = true
  }
  function pressSide (k) { side = k; $$('.vr-sides button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.side === k)); vr.room.spec.groups.forEach(name); if (open && group(open)) options(group(open)); marks(); added(false) }
  function line (x) { vr.split = Math.min(.96, Math.max(.04, x)); split.style.setProperty('--x', vr.split); $('button', split).setAttribute('aria-valuenow', Math.round(vr.split * 100)); vr.need = true }

  // ---------------------------------------------------------------- the rooms
  const url = () => { const p = vr.room.pick[side], q = Object.entries(p).map(([k, c]) => [k, c.p, c.f, ...(c.size && c.size !== 1 ? [c.size] : [])].join('.')).join('~'); return `${location.origin}${location.pathname}?room=${vr.room.name}&look=${q}${vr.room.spec.size ? '&size=' + vr.room.spec.size.map(v => +v.toFixed(2)).join('x') : ''}` }
  const fromUrl = (spec, s) => { const out = {}; for (const part of (s || '').split('~')) { const [id, p, f, a, b] = part.split('.'), g = spec.groups.find(q => q.id === id); if (!g || !goods[p] || !kindsOf(g).some(k => k.products.includes(p)) || !goods[p].finishes.some(q => q.id === f)) continue; out[id] = { p, f, size: Math.min(3, Math.max(.6, +(b ? `${a}.${b}` : a) || 1)) } } return out }
  async function enter (name_, look) {
    const spec = ROOMS[name_]; if (vr.compare) compare(false); html.classList.add('vr-loading'); $('strong', load).textContent = spec.title; $$('.vr-rooms button').forEach(b => b.setAttribute('aria-pressed', b.dataset.room === name_)); const bar = $('b', load); if (!vr.rooms[name_]) bar.style.setProperty('--p', .04)
    const first = !vr.rooms[name_], room = await vr.load(name_); if (busy !== name_) return; vr.room = room; if (first) { const c = {}; for (const k in spec.looks[0][1]) c[k] = parse(spec.looks[0][1][k]); vr.set(0, c, true); vr.set(1, c, true) } if (look) vr.set(0, look, true)
    await vr.show(name_); if (busy !== name_) return; side = 0; rows(); light(); stand(); vr.need = true; await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); bar.style.setProperty('--p', 1); html.classList.remove('vr-loading'); added(false); if (phone.matches) { const b = $(`.vr-rooms [data-room=${name_}]`), s = b.parentElement; s.scrollLeft = b.offsetLeft - s.firstElementChild.offsetLeft - 20 }
    history.replaceState(null, '', `?room=${name_}`)
  }
  let busy = ''; const go = (n, look) => { if (busy === n) return; busy = n; enter(n, look).catch(e => { console.error(e); busy = ''; $('span', load).textContent = 'The room could not be loaded. Please try again'; $('strong', load).innerHTML = `<a class="button line" href="${root}products/">See the products</a>` }) }

  // ---------------------------------------------------------------- places to stand
  function stand () {
    spots.textContent = places.textContent = ''; vr.room.spec.stand.forEach((s, i) => {
      const a = el('button', 'vr-spot', '<i></i>'); a.type = 'button'; a.tabIndex = -1; a.addEventListener('click', () => vr.go(i)); spots.append(a)
      const b = el('button', '', String(i + 1)); b.type = 'button'; b.setAttribute('aria-label', `Stand in place ${i + 1}`); b.setAttribute('aria-pressed', i === vr.at); b.addEventListener('click', () => vr.go(i)); places.append(b)
    })
  }
  const low = { own: 1.6, auditorium: 1.62, theatre: 1.62, office: 1.6, classroom: 1.68 }
  /** a ring on the floor that the table hides */
  const below = ([x, y, z]) => { const t = vr.room.spec.table; if (!t) return false; const k = (vr.eye.y - t[4]) / (vr.eye.y - y), a = vr.eye.x + (x - vr.eye.x) * k, b = vr.eye.z + (z - vr.eye.z) * k; return a > t[0] - .12 && a < t[1] + .12 && b > t[2] - .12 && b < t[3] + .12 }
  function dots () {
    $$('.vr-spot', spots).forEach((a, i) => {
      const [e] = vr.room.spec.stand[i], y = e[1] - low[vr.room.name], d = Math.hypot(e[0] - vr.eye.x, e[2] - vr.eye.z), p = vr.place([e[0], y, e[2]]), on = p && d > .9 && p[0] > -40 && p[0] < vr.w + 40 && p[1] < vr.h + 20 && p[1] > 0 && !below([e[0], y, e[2]])
      a.hidden = !on; if (on) { const s = Math.min(1.5, 2.6 / d * (58 / vr.fov) + .25), tilt = Math.max(.16, Math.min(1, (vr.eye.y - y) / d)); a.style.transform = `translate(${p[0].toFixed(1)}px, ${p[1].toFixed(1)}px)`; a.style.setProperty('--s', s.toFixed(3)); a.style.setProperty('--t', tilt.toFixed(3)) }
    })
  }

  // ---------------------------------------------------------------- hands and keys
  function hands () {
    const down = new Map(); let far = 0, gap = 0, last = 0, speed = [0, 0]
    canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); down.set(e.pointerId, [e.clientX, e.clientY]); far = down.size > 1 ? 99 : 0; gap = 0; vr.spin = [0, 0]; speed = [0, 0]; last = performance.now(); html.classList.add('vr-touched') })
    canvas.addEventListener('pointermove', e => {
      const was = down.get(e.pointerId); if (!was) return; const dx = e.clientX - was[0], dy = e.clientY - was[1]; down.set(e.pointerId, [e.clientX, e.clientY]); far += Math.abs(dx) + Math.abs(dy)
      if (down.size === 2) { const [a, b] = [...down.values()], g = Math.hypot(a[0] - b[0], a[1] - b[1]); if (gap) vr.zoom(gap / g); gap = g; return }
      if (far < 5) return; vr.turn(dx, dy); const now = performance.now(), dt = Math.max(.008, (now - last) / 1000); last = now; speed = [speed[0] * .6 + .4 * dx / dt, speed[1] * .6 + .4 * dy / dt]
    })
    const up = (e) => {
      if (!down.delete(e.pointerId)) return; gap = 0; if (down.size) return
      if (far < 6 && e.type === 'pointerup') { const r = canvas.getBoundingClientRect(), u = vr.under(e.clientX - r.left, e.clientY - r.top); if (u.group) { if (bare()) return; if (vr.compare && u.side !== side) pressSide(u.side); fold(true); unfold(u.group.id); vr.glow(u.group.id) } } else if (performance.now() - last < 60 && !KE.reduced) vr.spin = speed.map(v => Math.max(-1800, Math.min(1800, v)))
    }
    canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('wheel', e => { e.preventDefault(); vr.zoom(Math.exp(Math.max(-60, Math.min(60, e.deltaY)) * .0022)) }, { passive: false })
    canvas.addEventListener('keydown', e => { const k = { ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 45], ArrowDown: [0, -45] }[e.key]; if (k) { e.preventDefault(); vr.turn(...k) } else if (/^[1-4]$/.test(e.key)) vr.go(e.key - 1); else if (e.key === '+' || e.key === '=') vr.zoom(.9); else if (e.key === '-') vr.zoom(1.1) })
    const h = $('button', split); h.addEventListener('pointerdown', e => { h.setPointerCapture(e.pointerId); h.on = true }); h.addEventListener('pointermove', e => { if (h.on) line(e.clientX / vr.w) }); for (const n of ['pointerup', 'pointercancel']) h.addEventListener(n, () => { h.on = false })
    h.addEventListener('keydown', e => { const d = { ArrowLeft: -.03, ArrowRight: .03 }[e.key]; if (d) { e.preventDefault(); line(vr.split + d) } })
    $$('.vr-sides button').forEach(b => b.addEventListener('click', () => { pressSide(+b.dataset.side); tried = true }))
  }
  function aside (quick) {                                 // the middle of the picture goes to where nothing covers it
    const away = panel.classList.contains('away'), low = panel.offsetWidth > box.clientWidth * .8, right = scene.on ? scene.box.offsetWidth + 20 : 0; if (bare()) vr.aside(0, 0, quick)
    else if (low) vr.aside(0, (scene.on ? scene.box.offsetHeight : away ? 0 : panel.offsetHeight) * .46, quick); else vr.aside((right - (away ? 0 : panel.offsetWidth + panel.offsetLeft)) * .42, 0, quick)
  }
  /** the panel in and out. The focus goes along: to the small button that stays, and back into the panel */
  function fold (on, byHand) { if (panel.classList.contains('away') !== on) return; panel.classList.toggle('away', !on); html.classList.toggle('vr-folded', !on); aside(); for (const b of $$('.vr-fold:not(.ar-fold), .vr-open:not(.ar-open)')) b.setAttribute('aria-expanded', on); if (byHand) $(on ? '.vr-fold:not(.ar-fold)' : '.vr-open:not(.ar-open)').focus({ preventScroll: true }) }
  /** the bare room: nothing but the picture and one small button, which fades while nobody moves */
  let still = 0; const awake = () => { if (!bare()) return; html.classList.remove('vr-still'); clearTimeout(still); still = setTimeout(() => html.classList.add('vr-still'), 2600) }, bare = () => html.classList.contains('vr-bare')
  function strip (on, byHand) { if (bare() === on) return; html.classList.toggle('vr-bare', on); html.classList.remove('vr-still'); clearTimeout(still); aside(); if (on) awake(); if (byHand) $(on ? '.vr-show:not(.ar-show)' : '[data-do=hide]').focus({ preventScroll: true }) }
  const DO = {
    compare: () => compare(!vr.compare), quote, hide: () => strip(true, true), show: () => strip(false, true),
    share: async () => { const u = url(); try { await navigator.clipboard.writeText(u); say('Link copied. It opens this room with these materials.') } catch (e) { prompt_(u) } },
    full: () => { if (document.fullscreenElement) document.exitFullscreen(); else if (html.requestFullscreen) html.requestFullscreen().catch(() => {}) }
  }
  const prompt_ = (u) => { note.innerHTML = '<input readonly aria-label="Link to this look">'; const i = $('input', note); i.value = u; note.classList.add('on'); i.focus(); i.select(); clearTimeout(noteTimer); i.addEventListener('blur', () => note.classList.remove('on')) }

  // ---------------------------------------------------------------- start
  const q = new URLSearchParams(location.search), first = ROOMS[q.get('room')] ? q.get('room') : 'own'
  for (const n of ['own', ...Object.keys(ROOMS).filter(n => n !== 'own')]) { const b = el('button', '', ROOMS[n].title); b.type = 'button'; b.dataset.room = n; b.addEventListener('click', () => { go(n); b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }) }); $('.vr-rooms').append(b) }
  document.addEventListener('click', e => { const b = e.target.closest('[data-do]'); if (b && DO[b.dataset.do]) DO[b.dataset.do]() })
  $('.vr-fold:not(.ar-fold)').addEventListener('click', () => fold(false, true)); $('.vr-open:not(.ar-open)').addEventListener('click', () => fold(true, true))
  for (const n of ['pointermove', 'pointerdown', 'keydown']) addEventListener(n, awake, { passive: true })
  addEventListener('keydown', e => { if (html.classList.contains('vr-camera')) return; if (e.key === 'Escape' && bare() && !document.fullscreenElement) strip(false, true); else if ((e.key === 'h' || e.key === 'H') && !e.metaKey && !e.ctrlKey && !e.altKey && !/INPUT|TEXTAREA/.test(e.target.tagName)) strip(!bare(), true) })
  // the cross always leads to the homepage, also out of the full screen and from a copy on the own computer
  $('[data-do=leave]').addEventListener('click', e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); const home = new URL(location.protocol === 'file:' ? root + 'index.html' : root || './', location.href).href, off = document.fullscreenElement ? document.exitFullscreen().catch(() => {}) : Promise.resolve(); off.then(() => location.assign(home)) })
  if (!html.requestFullscreen) $('[data-do=full]').remove()
  document.addEventListener('fullscreenchange', () => { const on = !!document.fullscreenElement; $('[data-do=full]').setAttribute('aria-pressed', on); $('[data-do=full] span').textContent = on ? 'Small screen' : 'Full screen' })
  try { vr = window.vr = new Viewer(canvas) } catch (e) { html.classList.remove('vr-loading'); html.classList.add('vr-none'); box.append(el('p', 'vr-plain', `This device cannot show rooms in 3D. <a class="button line" href="${root}products/">See the products</a>`)); return }
  KE.scenes.watch((room, values) => vr.tune(room, values))
  const fit = () => { vr.size(box.clientWidth, box.clientHeight); aside(true) }; fit(); new ResizeObserver(fit).observe(box); new ResizeObserver(() => aside()).observe(panel); phone.addEventListener('change', () => { if (vr.room) unfold(open || vr.room.spec.groups[0].id) })
  KE.assets.onProgress(p => { if (html.classList.contains('vr-loading')) $('b', load).style.setProperty('--p', .04 + .9 * p) })
  vr.on('frame', dots); vr.on('go', i => $$('button', places).forEach((b, j) => b.setAttribute('aria-pressed', i === j))); hands(); if (window.Quote) Quote.on(() => added(foot.classList.contains('done')))
  let before = 0; const tick = (t) => { requestAnimationFrame(tick); const dt = (t - before) / 1000; before = t; if (!document.hidden && !html.classList.contains('vr-camera')) vr.frame(dt) }; requestAnimationFrame(tick)
  const wish = (q.get('size') || '').split('x').map(Number); if (wish.length === 3 && wish.every(v => v > 0)) ROOMS.own.size = wish.map((v, i) => Math.min(ROOMS.own.limit[i][1], Math.max(ROOMS.own.limit[i][0], v)))
  go(first, q.get('look') && fromUrl(ROOMS[first], q.get('look')))
})()
