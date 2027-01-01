/* VR page: the room builder. The list of materials on the left (at the bottom on phones), the rooms above, the line between two looks,
   the places to stand, and the way into the quotation list. */

import { exactSize } from '@/engine/core/device'
import { finish as F } from '@/engine/materials/finishes'
import { freshCanvas } from '@/engine/core/thread'
import { openViewer, type RoomView } from '@/engine/vr/open-viewer'
import { area } from '@/engine/vr/own-size'
import { startVrWorker } from '@/engine/vr/remote-viewer'
import { ROOMS } from '@/engine/vr/room-list'
import { lookAddress, lookFrom } from '@/features/vr/address'
import { parseChoice, sameChoice, type RoomGoods } from '@/features/vr/goods'
import { mountHands } from '@/features/vr/hands'
import { quote } from '@/features/quote/quote-store'
import { chevronDown, rulerMeasure } from '@/icons/paths'
import { iconMarkup } from '@/icons/markup'
import { publicUrl } from '@/lib/asset-url'
import { $, $$ } from '@/lib/dom'
import type { Scope } from '@/lib/scope'

const html = document.documentElement
const ICON = { down: iconMarkup(chevronDown), ruler: iconMarkup(rulerMeasure) }
const el = (tag: string, cls: string, text?: string): any => {
  const e = document.createElement(tag)
  if (cls) e.className = cls
  if (text !== undefined) e.innerHTML = text
  return e
}

/** Gives back a function that says which 3D view there is: none before it is ready, and where the device cannot draw it */
export function mountRoomBuilder(scope: Scope, C: RoomGoods): () => RoomView | undefined {
  const box = $('.vr'),
    worker = startVrWorker(),
    canvas = freshCanvas($('#view')),
    panel = $('.vr-panel'),
    list = $('.vr-groups'),
    looks = $('.vr-looks'),
    split = $('.vr-split'),
    spots = $('.vr-spots'),
    places = $('.vr-places'),
    note = $('.vr-note'),
    load = $('.vr-load'),
    phone = matchMedia('(max-width: 760px), (max-height: 520px)')
  let vr!: RoomView,
    side = 0,
    open = '',
    noteTimer = 0
  const say = (t) => {
    note.textContent = t
    note.classList.add('on')
    html.classList.add('vr-touched')
    clearTimeout(noteTimer)
    noteTimer = scope.delay(() => note.classList.remove('on'), 3600)
  }
  const group = (id) => vr.room.spec.groups.find((g) => g.id === id)
  // ---------------------------------------------------------------- the list of materials
  function rows() {
    const spec = vr.room.spec
    list.textContent = ''
    looks.textContent = ''
    spec.looks.forEach(([name], i) => {
      const b = el('button', '', name)
      b.type = 'button'
      b.addEventListener('click', () => take(i))
      looks.append(b)
    })
    for (const g of spec.groups) {
      const c = vr.room.pick[side][g.id],
        li = el('div', 'vr-group')
      li.dataset.id = g.id
      const b = el('button', 'vr-row')
      b.type = 'button'
      b.setAttribute('aria-expanded', 'false')
      b.innerHTML = `${C.patch(c)}<span><b>${g.name}</b><small></small></span>${ICON.down}`
      const o = el('div', 'vr-options')
      o.append(el('div', 'vr-inner'))
      li.append(b, o)
      list.append(li)
      b.addEventListener('click', () => {
        const on = open !== g.id
        unfold(on ? g.id : phone.matches ? g.id : '')
        if (on) vr.glow(g.id)
      })
      name(g)
    }
    if (spec.size) sizes(spec)
    if (spec.wall) {
      const li = el('div', 'vr-group')
      li.dataset.id = 'wall'
      li.innerHTML = `<button type="button" class="vr-row" aria-expanded="false"><i class="patch"><img src="${publicUrl('assets/images/products/small/partition-oak.webp')}" alt=""></i><span><b>Sliding partition</b><small>One room or two</small></span>${ICON.down}</button><div class="vr-options"><div class="vr-inner"></div></div>`
      $('.vr-row', li).addEventListener('click', () => unfold(open === 'wall' && !phone.matches ? '' : 'wall'))
      list.append(li)
      const s = el(
          'label',
          'vr-slide',
          `<span>Close the wall</span><input type="range" min="0" max="100" value="${vr.room.wall * 100}">`,
        ),
        a = el('a', 'button line small', 'Ask about partitions'),
        r = $('input', s)
      a.href = publicUrl('contact/?for=partitions')
      r.addEventListener('input', () => {
        vr.partition(r.value / 100)
        fillOf(r)
      })
      $('.vr-inner', li).append(s, a)
      fillOf(r)
    }
    unfold(phone.matches || !open ? (spec.size ? 'size' : spec.groups[0].id) : open)
    marks()
  }
  // the size of the visitor's own room, in metres or feet
  let feet = false
  try {
    feet = localStorage.getItem('khushnuma-feet') === '1'
  } catch (e) {}
  const FT = 3.28084,
    shown = (v) => (feet ? Math.round(v * FT * 2) / 2 : Math.round(v * 10) / 10),
    unit = () => (feet ? 'ft' : 'm'),
    square = (v) => (feet ? `${Math.round(v * FT * FT)} sq ft` : `${v.toFixed(v < 10 ? 1 : 0)} m²`),
    measure = () => vr.room.spec.size.map(shown).join(' × ') + ' ' + unit()
  function sizes(spec) {
    const li = el('div', 'vr-group vr-size')
    li.dataset.id = 'size'
    li.innerHTML =
      '<button type="button" class="vr-row" aria-expanded="false"><i class="patch ruler">' +
      ICON.ruler +
      '</i><span><b>Size of your room</b><small></small></span>' +
      ICON.down +
      '</button><div class="vr-options"><div class="vr-inner"></div></div>'
    $('.vr-row', li).addEventListener('click', () => unfold(open === 'size' && !phone.matches ? '' : 'size'))
    list.prepend(li)
    const into = $('.vr-inner', li),
      sum = el('p', 'vr-sum'),
      all: any[] = []
    const tell = () => {
      $('small', li).textContent = measure()
      sum.textContent = `Floor ${square(area(spec, 'floor'))}, feature wall ${square(area(spec, 'walls'))}`
      all.forEach((f) => f())
    }
    const change = (i, v) => {
      const s = [...spec.size]
      s[i] = v
      vr.fit(s)
      tell()
      added(false)
    }
    for (const [i, n] of ['Length', 'Width', 'Height'].entries()) {
      const [a, b] = spec.limit[i],
        s = el(
          'div',
          'vr-slide',
          `<span>${n}</span><input type="range" min="${a}" max="${b}" step=".05" aria-label="${n}"><input type="number" inputmode="decimal" aria-label="${n}, exact"><em></em>`,
        ),
        [r, x] = $$('input', s)
      into.append(s)
      r.addEventListener('input', () => change(i, +r.value))
      x.addEventListener('change', () => {
        if (+x.value) change(i, +x.value / (feet ? FT : 1))
        else tell()
      })
      all.push(() => {
        r.value = spec.size[i]
        r.setAttribute('aria-valuetext', `${shown(spec.size[i])} ${feet ? 'feet' : 'metres'}`)
        fillOf(r)
        x.value = shown(spec.size[i])
        x.step = feet ? 0.5 : 0.1
        $('em', s).textContent = unit()
      })
    }
    const u = el('div', 'vr-kinds')
    u.setAttribute('role', 'group')
    u.setAttribute('aria-label', 'Unit')
    for (const [k, t] of [
      [false, 'Metres'],
      [true, 'Feet'],
    ] as [boolean, string][]) {
      const b = el('button', '', t)
      b.type = 'button'
      b.addEventListener('click', () => {
        feet = k
        try {
          localStorage.setItem('khushnuma-feet', k ? '1' : '0')
        } catch (e) {}
        tell()
      })
      all.push(() => b.setAttribute('aria-pressed', feet === k))
      u.append(b)
    }
    const a = el('a', 'button line small', 'Send us your plan')
    a.href = publicUrl('contact/')
    into.append(u, sum, a)
    tell()
  }
  const fillOf = (r) => r.style.setProperty('--p', (r.value - r.min) / (r.max - r.min))
  function name(g) {
    const c = vr.room.pick[side][g.id],
      li = $(`[data-id=${g.id}]`, list),
      q = C.goods[c.p]
    $('small', li).textContent = q.extra ? C.finishOf(c).name : `${q.name}, ${C.finishOf(c).name}`
    const p = $('.patch', li)
    p.outerHTML = C.patch(c)
  }
  function unfold(id) {
    if (id && !$(`[data-id=${id}]`, list)) id = vr.room.spec.groups[0].id
    open = id
    $$('.vr-group', list).forEach((li) => {
      const on = li.dataset.id === id
      li.classList.toggle('open', on)
      $('.vr-row', li).setAttribute('aria-expanded', on)
      $('.vr-options', li).inert = !on
    })
    const g = id && group(id)
    if (g) options(g)
    if (id && phone.matches) {
      const r = $(`[data-id=${id}] .vr-row`, list),
        s = r.parentElement.parentElement
      s.scrollTo({ left: r.offsetLeft - 20, behavior: 'smooth' })
    }
  }
  function options(g) {
    const c = vr.room.pick[side][g.id],
      into = $(`[data-id=${g.id}] .vr-inner`, list),
      K = C.kindsOf(g),
      k = C.kindOf(g, c)
    into.textContent = ''
    into.dataset.kind = k.id
    if (K.length > 1) {
      const t = el('div', 'vr-kinds')
      for (const q of K) {
        const b = el('button', '', q.name)
        b.type = 'button'
        b.setAttribute('aria-pressed', q === k)
        b.addEventListener(
          'click',
          () => q !== k && choose(g, { p: q.products[0], f: C.like(q.products[0], c.f), size: 1 }),
        )
        t.append(b)
      }
      into.append(t)
    }
    if (k.products.length > 1)
      into.append(
        tiles(
          k.products.map((p) => ({
            c: { p, f: p === c.p ? c.f : C.like(p, c.f) },
            label: C.goods[p].name,
            on: p === c.p,
          })),
          g,
          'designs',
        ),
      )
    const F_ = C.goods[c.p].finishes
    if (F_.length > 1 || k.products.length === 1)
      into.append(
        tiles(
          F_.map((f) => ({ c: { p: c.p, f: f.id }, label: f.name, on: f.id === c.f })),
          g,
          k.products.length > 1 ? 'ways' : 'finishes',
        ),
      )
    if (F.patterned[c.p]) {
      const s = el(
          'label',
          'vr-slide',
          `<span>Pattern size</span><input type="range" min="60" max="300" step="20" value="${(c.size || 1) * 100}">`,
        ),
        r = $('input', s)
      r.addEventListener('input', () => {
        fillOf(r)
        clearTimeout(r.t)
        r.t = scope.delay(() => choose(g, { ...vr.room.pick[side][g.id], size: r.value / 100 }, true), 60)
      })
      fillOf(r)
      into.append(s)
    }
    if (!C.goods[c.p].extra) {
      const a = el('a', 'button line small', 'See the product')
      a.href = publicUrl(`products/#${c.p}`)
      into.append(a)
    }
  }
  function tiles(L, g, cls) {
    const w = el('div', `vr-tiles ${cls}`)
    w.setAttribute('role', 'group')
    for (const q of L) {
      const b = el('button', '', `${C.patch(q.c)}<span>${q.label}</span>`)
      b.type = 'button'
      b.setAttribute('aria-pressed', q.on)
      b.addEventListener('click', () => {
        const now = vr.room.pick[side][g.id]
        if (now.p === q.c.p && now.f === q.c.f) return
        choose(g, { ...q.c, size: now.p === q.c.p ? now.size : 1 })
      })
      w.append(b)
    }
    return w
  }
  let tried = false // something was chosen by hand on the second side: it is kept when the comparison ends
  function choose(g, c, same?) {
    tried = true
    vr.set(side, { [g.id]: c })
    name(g)
    const into = $(`[data-id=${g.id}] .vr-inner`, list),
      at = document.activeElement,
      back = into.contains(at) ? [...$$('button, input', into)].indexOf(at) : -1
    if (!same) {
      options(g)
      if (back >= 0) {
        const b = $$('button, input', into)[back]
        if (b) b.focus({ preventScroll: true })
      }
    }
    marks()
    added(false)
  }
  function take(i) {
    tried = true
    const L = vr.room.spec.looks[i][1],
      c: Record<string, any> = {}
    for (const k in L) c[k] = parseChoice(L[k])
    vr.set(side, c)
    vr.room.spec.groups.forEach(name)
    if (open && group(open)) options(group(open))
    marks()
    added(false)
  }
  function marks() {
    const p = vr.room.pick[side]
    $$('button', looks).forEach((b, i) => {
      const L = vr.room.spec.looks[i][1]
      b.setAttribute(
        'aria-pressed',
        Object.keys(L).every((k) => sameChoice(parseChoice(L[k]), p[k])),
      )
    })
  }

  // ---------------------------------------------------------------- the quotation list
  const foot = $('.vr-foot'),
    more = $('.button.line', foot)
  function added(on) {
    foot.classList.toggle('done', on)
    $('button span', foot).textContent = on ? 'Added to my quote' : 'Add to my quote'
    more.hidden = !quote.list().length
  }
  function toQuote() {
    const p = vr.room.pick[side]
    let n = 0
    for (const g of vr.room.spec.groups) {
      const c = p[g.id],
        q = C.goods[c.p]
      if (q.extra) continue
      const f = C.finishOf(c)
      n++
      quote.add({
        id: `${q.id}/${f.id}`,
        product: q.id,
        name: q.name,
        kind: C.kinds[q.cat!],
        choice: vr.room.spec.size
          ? `${f.name}, ${area(vr.room.spec, g.id) ? `about ${square(area(vr.room.spec, g.id))}, ` : ''}for a room of ${measure()}`
          : `${f.name}, seen in the ${vr.room.spec.title}`,
        image: `assets/images/products/small/${q.picture}-${f.id}.webp`,
        link: `products/#${q.id}`,
      })
    }
    added(true)
    say(`${n} materials are in your quotation list.`)
  }

  // ---------------------------------------------------------------- two looks side by side
  function compare(on) {
    vr.compare = on
    $('[data-do=compare]').setAttribute('aria-pressed', on)
    split.hidden = !on
    $('.vr-sides').hidden = !on
    html.classList.toggle('vr-two', on)
    if (on) {
      vr.copy(0, 1)
      line(0.5)
      pressSide(1)
      take(
        vr.room.spec.looks.findIndex(
          ([, L]) => !Object.keys(L).every((k) => sameChoice(parseChoice(L[k]), vr.room.pick[1][k])),
        ),
      )
      tried = false
      say('Drag the line. Change either side.')
    } else {
      if (side === 1 && tried) vr.copy(1, 0)
      side = 0
      rows()
    }
    vr.need = true
  }
  function pressSide(k) {
    side = k
    $$('.vr-sides button').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.side === k))
    vr.room.spec.groups.forEach(name)
    if (open && group(open)) options(group(open))
    marks()
    added(false)
  }
  function line(x) {
    vr.split = Math.min(0.96, Math.max(0.04, x))
    split.style.setProperty('--x', vr.split)
    $('button', split).setAttribute('aria-valuenow', Math.round(vr.split * 100))
    vr.need = true
  }

  // ---------------------------------------------------------------- the rooms
  async function enter(name_, look) {
    const spec = ROOMS[name_]
    if (vr.compare) compare(false)
    html.classList.add('vr-loading')
    $('strong', load).textContent = spec.title
    $$('.vr-rooms button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.room === name_))
    const bar = $('b', load)
    if (!vr.rooms[name_]) bar.style.setProperty('--p', 0.04)
    const first = !vr.rooms[name_]
    await scope.hold(vr.load(name_))
    if (busy !== name_) return
    vr.use(name_)
    if (first) {
      const c: Record<string, any> = {}
      for (const k in spec.looks[0][1]) c[k] = parseChoice(spec.looks[0][1][k])
      vr.set(0, c, true)
      vr.set(1, c, true)
    }
    if (look) vr.set(0, look, true)
    await scope.hold(vr.show(name_))
    if (busy !== name_) return
    side = 0
    rows()
    stand()
    await scope.hold(vr.picture())
    bar.style.setProperty('--p', 1)
    html.classList.remove('vr-loading')
    added(false)
    if (phone.matches) {
      const b = $(`.vr-rooms [data-room=${name_}]`),
        s = b.parentElement
      s.scrollLeft = b.offsetLeft - s.firstElementChild.offsetLeft - 20
    }
    history.replaceState(null, '', `?room=${name_}`)
  }
  scope.end(() => worker?.terminate())
  const opened = scope.hold(
    openViewer(canvas, worker).then((view) => {
      if (!scope.alive) view.dispose()
      return view
    }),
  )
  let busy = ''
  const go = (n, look?) => {
    if (busy === n) return
    busy = n
    opened
      .then(() => enter(n, look))
      .catch((e) => {
        console.error(e)
        busy = ''
        $('span', load).textContent = 'The room could not be loaded. Please try again'
        $('strong', load).innerHTML = `<a class="button line" href="${publicUrl('products/')}">See the products</a>`
      })
  }

  // ---------------------------------------------------------------- places to stand
  function stand() {
    spots.textContent = places.textContent = ''
    vr.room.spec.stand.forEach((s, i) => {
      const a = el('button', 'vr-spot', '<i></i>')
      a.type = 'button'
      a.tabIndex = -1
      a.addEventListener('click', () => vr.go(i))
      spots.append(a)
      const b = el('button', '', String(i + 1))
      b.type = 'button'
      b.setAttribute('aria-label', `Stand in place ${i + 1}`)
      b.setAttribute('aria-pressed', i === vr.at)
      b.addEventListener('click', () => vr.go(i))
      places.append(b)
    })
  }
  const low = { own: 1.6, auditorium: 1.62, theatre: 1.62, office: 1.6, classroom: 1.68 }
  /** a ring on the floor that the table hides */
  const below = ([x, y, z]) => {
    const t = vr.room.spec.table
    if (!t) return false
    const k = (vr.eye.y - t[4]) / (vr.eye.y - y),
      a = vr.eye.x + (x - vr.eye.x) * k,
      b = vr.eye.z + (z - vr.eye.z) * k
    return a > t[0] - 0.12 && a < t[1] + 0.12 && b > t[2] - 0.12 && b < t[3] + 0.12
  }
  function dots() {
    $$('.vr-spot', spots).forEach((a, i) => {
      const [e] = vr.room.spec.stand[i],
        y = e[1] - low[vr.room.name],
        d = Math.hypot(e[0] - vr.eye.x, e[2] - vr.eye.z),
        p = vr.place([e[0], y, e[2]]),
        on = p && d > 0.9 && p[0] > -40 && p[0] < vr.w + 40 && p[1] < vr.h + 20 && p[1] > 0 && !below([e[0], y, e[2]])
      a.hidden = !on
      if (on) {
        const s = Math.min(1.5, (2.6 / d) * (58 / vr.fov) + 0.25),
          tilt = Math.max(0.16, Math.min(1, (vr.eye.y - y) / d))
        a.style.transform = `translate(${p[0].toFixed(1)}px, ${p[1].toFixed(1)}px)`
        a.style.setProperty('--s', s.toFixed(3))
        a.style.setProperty('--t', tilt.toFixed(3))
      }
    })
  }

  function aside(quick?) {
    if (!vr) return
    // the middle of the picture goes to where nothing covers it
    const away = panel.classList.contains('away'),
      low = panel.offsetWidth > box.clientWidth * 0.8
    if (bare()) vr.aside(0, 0, quick)
    else if (low) vr.aside(0, (away ? 0 : panel.offsetHeight) * 0.46, quick)
    else vr.aside(-(away ? 0 : panel.offsetWidth + panel.offsetLeft) * 0.42, 0, quick)
  }
  /** the panel in and out. The focus goes along: to the small button that stays, and back into the panel */
  function fold(on, byHand?) {
    if (panel.classList.contains('away') !== on) return
    panel.classList.toggle('away', !on)
    html.classList.toggle('vr-folded', !on)
    aside()
    for (const b of $$('.vr-fold:not(.ar-fold), .vr-open:not(.ar-open)')) b.setAttribute('aria-expanded', on)
    if (byHand) $(on ? '.vr-fold:not(.ar-fold)' : '.vr-open:not(.ar-open)').focus({ preventScroll: true })
  }
  /** the bare room: nothing but the picture and one small button, which fades while nobody moves */
  let still = 0
  const awake = () => {
      if (!bare()) return
      html.classList.remove('vr-still')
      clearTimeout(still)
      still = scope.delay(() => html.classList.add('vr-still'), 2600)
    },
    bare = () => html.classList.contains('vr-bare')
  function strip(on, byHand) {
    if (bare() === on) return
    html.classList.toggle('vr-bare', on)
    html.classList.remove('vr-still')
    clearTimeout(still)
    aside()
    if (on) awake()
    if (byHand) $(on ? '.vr-show:not(.ar-show)' : '[data-do=hide]').focus({ preventScroll: true })
  }
  const DO = {
    compare: () => compare(!vr.compare),
    quote: toQuote,
    hide: () => strip(true, true),
    show: () => strip(false, true),
    share: async () => {
      const u = lookAddress(vr.room, vr.room.pick[side])
      try {
        await navigator.clipboard.writeText(u)
        say('Link copied. It opens this room with these materials.')
      } catch (e) {
        prompt_(u)
      }
    },
    full: () => {
      if (document.fullscreenElement) document.exitFullscreen()
      else if (html.requestFullscreen) html.requestFullscreen().catch(() => {})
    },
  }
  const prompt_ = (u) => {
    note.innerHTML = '<input readonly aria-label="Link to this look">'
    const i = $('input', note)
    i.value = u
    note.classList.add('on')
    i.focus()
    i.select()
    clearTimeout(noteTimer)
    i.addEventListener('blur', () => note.classList.remove('on'))
  }

  // ---------------------------------------------------------------- start
  const rooms = $('.vr-rooms'),
    q = new URLSearchParams(location.search),
    first = ROOMS[q.get('room') ?? ''] ? q.get('room')! : 'own'
  for (const n of ['own', ...Object.keys(ROOMS).filter((n) => n !== 'own')]) {
    const b = el('button', '', ROOMS[n].title)
    b.type = 'button'
    b.dataset.room = n
    b.addEventListener('click', () => {
      go(n)
      b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
    })
    rooms.append(b)
  }
  scope.on(document, 'click', (e) => {
    const b = e.target.closest('[data-do]')
    if (!b || !DO[b.dataset.do]) return
    if (vr?.room || ['hide', 'show', 'full'].includes(b.dataset.do)) DO[b.dataset.do]()
  })
  scope.on($('.vr-fold:not(.ar-fold)'), 'click', () => fold(false, true))
  scope.on($('.vr-open:not(.ar-open)'), 'click', () => fold(true, true))
  for (const n of ['pointermove', 'pointerdown', 'keydown']) scope.on(window, n, awake, { passive: true })
  scope.on(window, 'keydown', (e) => {
    if (html.classList.contains('vr-camera')) return
    if (e.key === 'Escape' && bare() && !document.fullscreenElement) strip(false, true)
    else if (
      (e.key === 'h' || e.key === 'H') &&
      !e.metaKey &&
      !e.ctrlKey &&
      !e.altKey &&
      !/INPUT|TEXTAREA/.test(e.target.tagName)
    )
      strip(!bare(), true)
  })
  // the cross always leads to the homepage, also out of the full screen and from a copy on the own computer
  scope.on($('[data-do=leave]'), 'click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    const off = document.fullscreenElement ? document.exitFullscreen().catch(() => {}) : Promise.resolve()
    off.then(() => location.assign(publicUrl('')))
  })
  if (!html.requestFullscreen) $('[data-do=full]').hidden = true
  scope.on(document, 'fullscreenchange', () => {
    const on = !!document.fullscreenElement
    $('[data-do=full]').setAttribute('aria-pressed', on)
    $('[data-do=full] span').textContent = on ? 'Small screen' : 'Full screen'
  })
  function start(view: RoomView) {
    vr = view
    scope.end(() => vr.dispose())
    const fit = () => {
      vr.size(...exactSize(box))
      aside(true)
    }
    fit()
    scope.size(box, fit)
    scope.watch(new ResizeObserver(() => aside())).observe(panel)
    scope.on(phone, 'change', () => {
      if (vr.room) unfold(open || vr.room.spec.groups[0].id)
    })
    scope.end(
      vr.onProgress((p) => {
        if (html.classList.contains('vr-loading')) $('b', load).style.setProperty('--p', 0.04 + 0.9 * p)
      }),
    )
    vr.on('frame', dots)
    vr.on('go', (i) => $$('button', places).forEach((b, j) => b.setAttribute('aria-pressed', i === j)))
    mountHands(scope, {
      canvas,
      vr,
      split,
      /** a tap on something that can be changed opens its materials */
      tap(u) {
        if (bare()) return
        if (vr.compare && u.side !== side) pressSide(u.side)
        fold(true)
        unfold(u.group.id)
        vr.glow(u.group.id)
      },
      line,
    })
    $$('.vr-sides button').forEach((b) =>
      scope.on(b, 'click', () => {
        pressSide(+b.dataset.side)
        tried = true
      }),
    )
    scope.end(quote.on(() => added(foot.classList.contains('done'))))
    let before = 0
    const tick = (t) => {
      scope.frame(tick)
      const dt = (t - before) / 1000
      before = t
      if (!document.hidden && !html.classList.contains('vr-camera')) vr.frame(dt)
    }
    scope.frame(tick)
    const wish = (q.get('size') || '').split('x').map(Number)
    if (wish.length === 3 && wish.every((v) => v > 0))
      ROOMS.own.size = wish.map((v, i) => Math.min(ROOMS.own.limit[i][1], Math.max(ROOMS.own.limit[i][0], v)))
    if (!busy) go(first, q.get('look') && lookFrom(C, ROOMS[first], q.get('look')))
  }
  opened.then(start).catch((e) => {
    console.error(e)
    html.classList.remove('vr-loading')
    html.classList.add('vr-none')
    box.append(
      el(
        'p',
        'vr-plain',
        `This device cannot show rooms in 3D. <a class="button line" href="${publicUrl('products/')}">See the products</a>`,
      ),
    )
  })

  // what the script has put in goes again
  scope.end(() => {
    for (const e of [list, looks, spots, places, rooms]) e.textContent = ''
  })
  return () => vr
}
