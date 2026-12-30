/* The settings panel of the blueprint. It is only loaded when somebody presses the small settings button in the opening.
   Every control changes the drawing at once. Changes are remembered in this browser; "Save for everyone" downloads js/blueprint-settings.js. */
;(function () {
  'use strict'
  const { base } = ECO.look
  // label, key, kind or [least, most, step, unit]
  const GROUPS = [
    ['Blueprint visibility', [['Show blueprint', 'visible'], ['Overall opacity', 'opacity', [0, 200, 1, '%']], ['Main structure', 'mainOpacity', [0, 200, 1, '%']], ['Construction lines', 'secondaryOpacity', [0, 300, 1, '%']]]],
    ['Line appearance', [['Thickness', 'thickness', [.5, 3, .1, ' px']], ['Primary color', 'mainColor', 'color'], ['Secondary color', 'secondaryColor', 'color'], ['Line glow', 'glow', [0, 300, 1, '%']], ['Gradient highlight', 'highlight', [0, 200, 1, '%']]]],
    ['Animation', [['Moving highlights', 'trails'], ['Speed', 'speed', [10, 300, 1, '%']], ['Visible light trails', 'count', [0, 16, 1, '']], ['Trail length', 'length', [1, 16, .5, ' m']], ['Trail brightness', 'brightness', [0, 200, 1, '%']], ['Drawing speed', 'drawSpeed', [25, 300, 1, '%']], ['Pointer response', 'pointer'], ['Slow camera drift', 'drift']]],
    ['Architectural detail', [['Ceiling lines', 'ceiling', [0, 200, 1, '%']], ['Seating structure', 'seating', [0, 200, 1, '%']], ['Stage outline', 'stage', [0, 200, 1, '%']], ['Wall structure', 'walls', [0, 200, 1, '%']], ['Staircases', 'stairs', [0, 200, 1, '%']], ['Perspective grid', 'grid', [0, 300, 1, '%']]]],
    ['Position', [['Horizontal', 'x', [-40, 40, .5, '%']], ['Vertical', 'y', [-40, 40, .5, '%']], ['Overall scale', 'scale', [50, 180, 1, '%']], ['Perspective depth', 'depth', [50, 160, 1, '%']]]]
  ]
  // a preset changes the lines and the movement, never the place in the picture
  const PRESETS = {
    Minimal: { opacity: 80, mainOpacity: 78, secondaryOpacity: 58, thickness: 1, mainColor: '#CF9C63', secondaryColor: '#A8927B', glow: 30, highlight: 70, trails: true, speed: 70, count: 4, length: 7, brightness: 65, drawSpeed: 80, ceiling: 100, seating: 60, stage: 100, walls: 80, stairs: 60, grid: 40 },
    Balanced: { opacity: 100, mainOpacity: 100, secondaryOpacity: 100, thickness: 1.1, mainColor: '#EBA863', secondaryColor: '#BC9E7E', glow: 100, highlight: 100, trails: true, speed: 100, count: 9, length: 9, brightness: 100, drawSpeed: 100, ceiling: 100, seating: 100, stage: 100, walls: 100, stairs: 100, grid: 100 },
    Technical: { opacity: 105, mainOpacity: 110, secondaryOpacity: 165, thickness: 1.2, mainColor: '#F2B674', secondaryColor: '#C9AE90', glow: 60, highlight: 110, trails: true, speed: 110, count: 13, length: 9, brightness: 110, drawSpeed: 110, ceiling: 110, seating: 100, stage: 115, walls: 130, stairs: 130, grid: 170 }
  }
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e }
  const shown = {}, box = el('div', { id: 'blueprint-panel', className: 'tuner' }); box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Blueprint settings'); box.setAttribute('data-lenis-prevent', '')

  function row ([label, key, kind]) {
    const id = 'bp-' + key, name = el('label', { htmlFor: id, textContent: label }), line = el('div', { className: 'tuner-row' }, name)
    if (!kind) {
      const i = el('input', { id, type: 'checkbox', className: 'tuner-switch' }); i.setAttribute('role', 'switch'); i.addEventListener('change', () => change({ [key]: i.checked })); line.append(i); shown[key] = (v) => { i.checked = v }
    } else if (kind === 'color') {
      const i = el('input', { id, type: 'color' }), code = el('output', { htmlFor: id }); i.addEventListener('input', () => change({ [key]: i.value })); line.append(code, i); shown[key] = (v) => { i.value = v; code.value = v.toUpperCase() }
    } else {
      const [min, max, step, unit] = kind, i = el('input', { id, type: 'range', min, max, step }), n = el('output', { htmlFor: id }); line.classList.add('tuner-range'); line.append(n, i)
      i.addEventListener('input', () => change({ [key]: +i.value })); if (key === 'drawSpeed') i.addEventListener('change', () => ECO.look.draw())
      i.addEventListener('dblclick', () => change({ [key]: base[key] }))
      shown[key] = (v) => { i.value = v; n.value = `${+(+v).toFixed(1)}${unit}`; i.style.setProperty('--at', (v - min) / (max - min)); i.setAttribute('aria-valuetext', n.value) }
    }
    return line
  }
  const picks = Object.entries(PRESETS).map(([name, values]) => { const b = el('button', { type: 'button', textContent: name }); b.addEventListener('click', () => change(values)); return [b, values] })
  const close = el('button', { type: 'button', className: 'tuner-close' }, el('span', { className: 'sr', textContent: 'Close settings' })), head = el('div', { className: 'tuner-head' }, el('p', { textContent: 'Blueprint' }), close)
  const again = el('button', { type: 'button', className: 'tuner-text', textContent: 'Draw again' }), reset = el('button', { type: 'button', className: 'tuner-text', textContent: 'Reset to default' }), save = el('button', { type: 'button', className: 'tuner-save', textContent: 'Save for everyone' }), note = el('p', { className: 'tuner-note' }); note.setAttribute('role', 'status')
  const body = el('div', { className: 'tuner-body' }, ...GROUPS.map(([title, rows], i) => { const d = el('details', { open: i === 0, name: 'blueprint' }, el('summary', { textContent: title }), ...rows.map(row)); if (title === 'Animation') d.append(again); return d }))
  const presets = el('div', { className: 'tuner-presets' }, ...picks.map(p => p[0])); presets.setAttribute('role', 'group'); presets.setAttribute('aria-label', 'Presets')
  box.append(head, presets, body, el('div', { className: 'tuner-foot' }, reset, save), note)

  function show () { for (const k in shown) shown[k](ECO.look.now[k]); for (const [b, v] of picks) b.setAttribute('aria-pressed', Object.keys(v).every(k => v[k] === ECO.look.now[k])) }
  function change (values) { note.textContent = ''; ECO.look.set(values); show() }
  again.addEventListener('click', () => ECO.look.draw())
  reset.addEventListener('click', () => { ECO.look.reset(); show(); note.textContent = 'Back to the default look.' })
  save.addEventListener('click', () => {
    const v = ECO.look.now, q = (k) => `  ${k}: ${typeof v[k] === 'string' ? `'${v[k]}'` : v[k]}`
    const part = (title, ...keys) => `\n  // ${title}\n` + keys.map(k => q(k) + ',').join('\n') + '\n'
    const text = `/* Look of the blueprint in the opening, for every visitor.
   Tune it on the page with the small settings button, press "Save for everyone" and put the downloaded file here in place of this one.
   100 always means "as designed". */
self.ECO_BLUEPRINT = {
  button: ${base.button},             // false hides the settings button from visitors; it still opens with ?tune at the end of the address
${part('visibility: all lines, main structure, construction lines (%)', 'visible', 'opacity', 'mainOpacity', 'secondaryOpacity')}${part('lines: thickness in pixels, soft light around the lines (%), ivory in the head of a light trail (%)', 'thickness', 'mainColor', 'secondaryColor', 'glow', 'highlight')}${part('movement: speeds and brightness in %, trails at the same time, their length in metres of the hall', 'trails', 'speed', 'count', 'length', 'brightness', 'drawSpeed', 'pointer', 'drift')}${part('parts of the hall (%)', 'ceiling', 'seating', 'stage', 'walls', 'stairs', 'grid')}${part('place in the picture: right and up in % of the picture, size and strength of the perspective in %', 'x', 'y', 'scale', 'depth')}}
`.replace(/,\n}\n$/, '\n}\n')
    const a = el('a', { href: URL.createObjectURL(new Blob([text], { type: 'text/javascript' })), download: 'blueprint-settings.js' }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000)
    note.textContent = 'Put the downloaded blueprint-settings.js in the js folder of the site.'
  })

  // the panel can be moved by its top edge, so it never hides what is being tuned
  let from = null, dx = 0, dy = 0
  head.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; from = [e.clientX - dx, e.clientY - dy]; head.setPointerCapture(e.pointerId) })
  head.addEventListener('pointermove', (e) => {
    if (!from) return; const r = box.getBoundingClientRect(), x = e.clientX - from[0], y = e.clientY - from[1]
    dx += Math.max(8 - r.left, Math.min(innerWidth - 8 - r.right, x - dx)); dy += Math.max(8 - r.top, Math.min(innerHeight - 48 - r.top, y - dy)); box.style.translate = `${dx}px ${dy}px`
  })
  for (const n of ['pointerup', 'pointercancel']) head.addEventListener(n, () => { from = null })

  const button = document.querySelector('.tune')
  function open (on, focus = true) {
    if (box.classList.contains('open') === on) return
    box.classList.toggle('open', on); box.inert = !on; button.setAttribute('aria-expanded', on); if (on) { show(); if (focus) close.focus({ preventScroll: true }) } else if (focus) button.focus({ preventScroll: true })
  }
  close.addEventListener('click', () => open(false)); box.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); open(false) } })
  gsap.ticker.add(() => { if (ECO.state.t > .3) open(false, false) })                 // it belongs to the opening
  box.inert = true; document.querySelector('.view').append(box); show()
  ECO.look.panel = () => open(!box.classList.contains('open')); ECO.look.presets = PRESETS
})()
