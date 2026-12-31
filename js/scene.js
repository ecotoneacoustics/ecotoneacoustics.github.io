/* Scene settings: light and picture of the auditorium, the mini theatre, the office and the classroom, tuned by hand while one looks at the room.
   KE.scenes keeps the values: first those of js/scene-settings.js, on top of them what was changed in this browser. The homepage (js/page.js) and the VR page
   (js/vr-panel.js) both ask it, so a room looks the same in both. KE.scenes.watch(fn) hears of every change, KE.ScenePanel is the panel with the sliders. */
(function () {
  'use strict'
  const BASE = self.KE_SCENES, KEEP = 'khushnuma-scenes-1', TITLES = { auditorium: 'Auditorium', theatre: 'Mini Theatre', office: 'Office', classroom: 'Classroom' }
  // key, name, icon, from, to, step, unit
  const PICTURE = [['exposure', 'Exposure', 'aperture', -2, 2, .1, ''], ['brightness', 'Brightness', 'brightness-up', -50, 50, 1, ''], ['contrast', 'Contrast', 'contrast', 50, 150, 1, '%'], ['colour', 'Colour', 'palette', 0, 200, 1, '%'], ['warmth', 'Warmth', 'temperature', -50, 50, 1, '']]
  const LIGHT = [['light', 'Light intensity', 'bulb', 0, 200, 1, '%']], lamp = (i, name) => ['lamp' + i, name, 'lamp', 0, 200, 1, '%'], AROUND = [['fill', 'Soft light', 'circle-half-2', 0, 100, 1, '%'], ['reflections', 'Reflections', 'droplet', 0, 250, 1, '%']], OUTSIDE = ['outside', 'View outside', 'window', 0, 200, 1, '%']
  const GROUPS = {
    auditorium: [['Picture', PICTURE], ['Light', [...LIGHT, lamp(0, 'Hall'), lamp(1, 'Walls'), lamp(2, 'Ceiling'), lamp(3, 'Stage')]], ['Surroundings', AROUND]],
    theatre: [['Picture', PICTURE], ['Light', [...LIGHT, lamp(0, 'Room'), lamp(3, 'Screen')]], ['Surroundings', AROUND]],
    office: [['Picture', PICTURE], ['Light', LIGHT], ['Surroundings', [OUTSIDE, ...AROUND]]]
  }; GROUPS.classroom = GROUPS.office
  const now = {}, heard = []; for (const r in TITLES) now[r] = { ...BASE[r] }
  try { const own = JSON.parse(localStorage.getItem(KEEP) || '{}'); for (const r in own) for (const k in own[r]) if (now[r] && k in now[r] && typeof own[r][k] === 'number') now[r][k] = own[r][k] } catch (e) { /* nothing kept */ }
  const same = (r) => Object.keys(now[r]).every(k => now[r][k] === BASE[r][k])
  const keep = () => { const own = {}; for (const r in now) for (const k in now[r]) if (now[r][k] !== BASE[r][k]) (own[r] = own[r] || {})[k] = now[r][k]; try { Object.keys(own).length ? localStorage.setItem(KEEP, JSON.stringify(own)) : localStorage.removeItem(KEEP) } catch (e) { /* private window: the change lasts until the page is closed */ } }
  const tell = (r) => heard.forEach(f => f(r, now[r]))
  KE.scenes = {
    titles: TITLES, has: (r) => r in TITLES, values: (r) => now[r], button: BASE.button || /[?&]tune/.test(location.search),
    set (r, k, v) { if (now[r][k] === v) return; now[r][k] = v; keep(); tell(r) },
    reset (r) { now[r] = { ...BASE[r] }; keep(); tell(r) },
    watch (f) { heard.push(f); for (const r in now) f(r, now[r]) },
    /** js/scene-settings.js with the values of now */
    file: () => `/* Light and picture of the rooms, for every visitor: on the homepage and in VR.\n   Tune a room on the page with "Scene settings", press "Save as a file" and put the downloaded file here in place of this one.\n   Percentages: 100 is as designed. Exposure (in stops), brightness, warmth and soft light: 0 is as designed. */\nself.KE_SCENES = {\n  button: ${BASE.button},             // false hides "Scene settings" from visitors; it still opens with ?tune at the end of the address\n\n${Object.keys(now).map(r => `  ${r}: { ${Object.entries(now[r]).map(([k, v]) => `${k}: ${v}`).join(', ')} }`).join(',\n')}\n}\n`
  }

  const el = (tag, cls, inside) => { const e = document.createElement(tag); if (cls) e.className = cls; if (inside !== undefined) e.innerHTML = inside; return e }
  KE.ScenePanel = class {
    /** into: where the panel is put. knobs: the buttons that open it */
    constructor (into, knobs, seen) {
      this.knobs = knobs; this.seen = seen; const box = this.box = el('section', 'scene-panel', `<header><div><h2>Scene settings</h2><p></p></div><button type="button" class="scene-shut" aria-label="Close the scene settings">${ICON.x}</button></header><div class="scene-body" data-lenis-prevent></div><footer><button type="button" class="button small line" data-reset>Reset</button><button type="button" class="button small" data-save>Save as a file</button><p role="status"></p></footer>`)
      box.id = 'scene-panel'; box.tabIndex = -1; box.inert = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Scene settings'); into.append(box); this.body = box.querySelector('.scene-body'); this.note = box.querySelector('footer p'); this.back = box.querySelector('[data-reset]')
      for (const k of knobs) { k.setAttribute('aria-controls', 'scene-panel'); k.setAttribute('aria-expanded', 'false'); k.addEventListener('click', () => this.open(!this.on, true)) }
      box.querySelector('.scene-shut').addEventListener('click', () => this.open(false, true)); this.back.addEventListener('click', () => { KE.scenes.reset(this.room); this.fill() }); box.querySelector('[data-save]').addEventListener('click', () => this.save())
      box.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); this.open(false, true) } })
      this.body.addEventListener('input', (e) => { const i = e.target, r = this.rows[i.dataset.k]; if (!r || i.type !== 'range') return; KE.scenes.set(this.room, i.dataset.k, +i.value); this.write(i.dataset.k) })
      this.body.addEventListener('change', (e) => { const i = e.target, r = this.rows[i.dataset.k]; if (!r || i.type !== 'number') return; const [, , , a, b] = r.spec; KE.scenes.set(this.room, i.dataset.k, i.value === '' || isNaN(+i.value) ? BASE[this.room][i.dataset.k] : Math.min(b, Math.max(a, +i.value))); this.write(i.dataset.k) })
      this.body.addEventListener('dblclick', (e) => { const l = e.target.closest('label'), k = l && l.dataset.k; if (k && e.target.type !== 'number') { KE.scenes.set(this.room, k, BASE[this.room][k]); this.write(k) } })
    }
    /** the room one looks at. Its own lamps and its own values appear */
    show (room) {
      if (room === this.room) return; this.room = room; this.rows = {}; this.box.querySelector('header p').textContent = TITLES[room]; this.body.textContent = ''; this.note.textContent = ''
      for (const [title, list] of GROUPS[room]) {
        const g = el('fieldset', '', `<legend>${title}</legend>`)
        for (const spec of list) { const [k, name, icon, a, b, step, unit] = spec, l = el('label', 'scene-row', `${ICON[icon] || ''}<span>${name}</span><input type="range" data-k="${k}" min="${a}" max="${b}" step="${step}" aria-label="${name}"><input type="number" inputmode="decimal" data-k="${k}" min="${a}" max="${b}" step="${step}" aria-label="${name}, exact value"><em>${unit}</em>`); l.dataset.k = k; g.append(l); this.rows[k] = { spec, range: l.children[2], exact: l.children[3] } }
        this.body.append(g)
      }
      this.fill()
    }
    write (k) { const r = this.rows[k], v = KE.scenes.values(this.room)[k], [, , , a, b] = r.spec; r.range.value = v; r.exact.value = v; const at = (v - a) / (b - a), base = (BASE[this.room][k] - a) / (b - a); r.range.style.setProperty('--from', Math.min(at, base)); r.range.style.setProperty('--to', Math.max(at, base)); this.back.disabled = same(this.room) }
    fill () { for (const k in this.rows) this.write(k) }
    open (on, byHand) {
      if (this.on === on || (on && !this.room)) return; this.on = on; this.box.classList.toggle('open', on); this.box.inert = !on; for (const k of this.knobs) k.setAttribute('aria-expanded', on); if (this.seen) this.seen(on)
      if (byHand) { const k = this.knobs.find(k => k.offsetParent); (on ? this.box : k || document.body).focus({ preventScroll: true }) } if (!on) this.note.textContent = ''
    }
    save () {
      const a = el('a'); a.href = URL.createObjectURL(new Blob([KE.scenes.file()], { type: 'text/javascript' })); a.download = 'scene-settings.js'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000)
      this.note.textContent = 'Saved as scene-settings.js. Put it into the folder js of the website and upload that, then every visitor sees these values.'
    }
  }
})()
