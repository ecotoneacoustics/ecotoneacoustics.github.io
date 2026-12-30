/* The product brochure: six pages made from the product list. The Products page binds them into a book that can be leafed through,
   tools/brochures.mjs prints the same pages into the PDF files in assets/brochures. */
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]), num = v => typeof v === 'number' || /^[\d.]+$/.test(v)
  const root = document.documentElement.dataset.root || '', pic = (p, f, size = 'large') => `${root}assets/images/products/${size}/${p.picture}-${f.id}.webp`
  const img = (p, f, alt = '') => `<img src="${pic(p, f)}" alt="${esc(alt)}" width="1120" height="840" decoding="async">`
  const values = o => o.values.join(', ') + (o.unit ? ' ' + o.unit : '')
  /* ---- the layers of a product, drawn apart. A layer is as thick as it is, thin ones a little more so that they can be seen */
  const TONES = [[/fleece|felt|membrane|dark/i, '#23292D'], [/woodwool/i, '#CDBE9C'], [/wool/i, '#D3C08C'], [/batten|frame and|timber/i, '#BE935F'], [/backing/i, '#4C565A'], [/underlay/i, '#7C9294'], [/steel|grid|rail|metal/i, '#AEB7B9'], [/core|board/i, '#C7AE86'], [/wire|air/i, ''], [/slab|wall|screed|floor/i, '#BFC3BE'], [/./, '#E3E2DC']]
  const shade = (h, k) => '#' + [1, 3, 5].map(i => Math.max(0, Math.min(255, Math.round(parseInt(h.slice(i, i + 2), 16) * k))).toString(16).padStart(2, '0')).join('')
  function build (p, f) {
    const L = p.layers, above = p.cat === 'ceilings', own = L.findIndex(l => l.name === { 'mineral-tile': 'Mineral tile', 'stretch-ceiling': 'Skin', 'insulation-wool': 'Wool', 'sound-barrier': 'Membrane' }[p.id]), face = own >= 0 ? own : above ? L.length - 1 : 0, A = 25, B = 13.4, cx = 29, thick = L.map(l => Math.min(11, Math.max(1.1, l.mm * .15))), free = 112 - B * 2 - thick.reduce((a, b) => a + b, 0), gap = Math.min(17, free / Math.max(1, L.length - 1)); let y = B + (free - gap * (L.length - 1)) / 2 + 1, out = '', text = ''
    const uid = 'b' + Math.random().toString(36).slice(2, 7), at = []
    L.forEach((l, i) => { at.push(y); y += thick[i] + gap })
    out += `<path d="M${cx - A} ${at[0]}V${at[L.length - 1] + thick[L.length - 1]}M${cx + A} ${at[0]}V${at[L.length - 1] + thick[L.length - 1]}M${cx} ${at[0] + B}V${at[L.length - 1] + thick[L.length - 1] + B}" stroke="#527D85" stroke-width=".18" stroke-dasharray=".8 .8" fill="none"/>`
    for (let i = L.length - 1; i >= 0; i--) {
      const l = L[i], y0 = at[i], t = thick[i], tone = i === face ? f.colour : TONES.find(q => q[0].test(l.name))[1], top = `M${cx} ${y0 - B}L${cx + A} ${y0}L${cx} ${y0 + B}L${cx - A} ${y0}Z`
      if (!tone) out += `<path d="${top}" fill="none" stroke="#527D85" stroke-width=".25" stroke-dasharray="1.2 .9"/>`
      else {
        out += `<path d="M${cx - A} ${y0}L${cx} ${y0 + B}V${y0 + B + t}L${cx - A} ${y0 + t}Z" fill="${shade(tone, .84)}"/><path d="M${cx + A} ${y0}L${cx} ${y0 + B}V${y0 + B + t}L${cx + A} ${y0 + t}Z" fill="${shade(tone, .62)}"/><path d="${top}" fill="${tone}"/>`
        if (i === face) out += `<clipPath id="${uid}"><path d="${top}"/></clipPath><g clip-path="url(#${uid})"><image href="${pic(p, f)}" width="100" height="100" preserveAspectRatio="xMidYMid slice" transform="matrix(${A / 100} ${B / 100} ${-A / 100} ${B / 100} ${cx} ${y0 - B})"/></g>`
      }
      const ty = y0 + t / 2 + .4; text += `<path d="M${cx + A + 1} ${ty}H62" stroke="#252B30" stroke-width=".18"/><circle cx="${cx + A + 1}" cy="${ty}" r=".55" fill="#252B30"/><text x="64" y="${ty + .2}" class="n">${esc(l.name)}</text><text x="64" y="${ty + 4.4}" class="s">${/wall|slab|floor|air|wire|screed/i.test(l.name) ? '' : l.mm + ' mm'}</text>`
    }
    return `<svg viewBox="0 0 100 116" role="img" aria-label="${esc('Layers: ' + L.map(l => l.name).join(', '))}">${out}${text}</svg>`
  }
  function pages (p, f, info) {
    const others = p.finishes.filter(q => q !== f).slice(0, 2), show = others.length ? others : [f], leaf = (c, html) => `<section class="leaf ${c}"><div>${html}</div></section>`, logo = `${root}assets/images/logo.svg`
    return [
      leaf('lf-cover', `<div class="lf-top"><img src="${logo}" alt="Khushnuma Enterprise" width="180" height="62"><span>${esc(info.kind[p.cat])}</span></div><div class="lf-swatch">${img(p, f, `${p.name}, ${f.name}`)}</div><h2>${esc(p.name)}</h2><p>${esc(p.line)}</p>`),
      leaf('lf-pics' + (show.length < 2 ? ' one' : ''), show.map(q => `<figure>${img(p, q)}<figcaption>${esc(q.name)}</figcaption></figure>`).join('')),
      leaf('lf-facts', `<p class="big">${esc(p.text)}</p><dl>${p.specs.map(s => `<div><dt>${esc(s[0])}</dt><dd>${esc(s[1])}</dd></div>`).join('')}</dl>`),
      leaf('lf-build', `<h3>Taken apart</h3>${build(p, f)}`),
      leaf('lf-range' + (p.finishes.length === 1 ? ' one' : ''), `<h3>${p.finishes.length > 1 ? 'Finishes and sizes' : 'Sizes'}</h3><ul>${p.finishes.map(q => `<li><span>${img(p, q)}</span><b>${esc(q.name)}</b></li>`).join('')}</ul><table>${p.options.map(o => `<tr><th scope="row">${esc(o.label)}</th><td>${esc(values(o))}</td></tr>`).join('')}</table>`),
      leaf('lf-back', `<img class="logo-big" src="${logo}" alt="Khushnuma Enterprise" width="260" height="90"><p class="big">Ask for a sample and hold it in your own light.</p><div class="two"><address><b>${esc(info.phone)}</b>${esc(info.mail)}</address><address>Gallery, office and factory<br>Ahmedabad, India</address></div>${info.sample ? '<small>All figures are typical values. The binding ones come with your quotation.</small>' : ''}`)
    ]
  }
  window.Brochure = { pages, pic, esc, values, num }
})()
