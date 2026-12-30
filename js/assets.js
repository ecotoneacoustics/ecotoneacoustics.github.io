/* Loads every file with one shared progress number.
   On a web server the files are fetched. When index.html is opened by double click the browser blocks that,
   so the same files are read from assets/offline.js instead.
   Files that end in .gz are packed, which makes the models half as large on every server, also on one that does not compress them. They are unpacked here.
   ?v= is the version of the 3D files (tools/make-offline.py writes it into index.html), so browsers can keep them for a year and still get new ones after a change. */
(function () {
  'use strict'
  const offline = location.protocol === 'file:'
  const sizes = {}, got = {}, listeners = [], early = self.ECO_EARLY || {}, version = self.document ? '?v=' + document.documentElement.dataset.version : self.location.search
  const packs = {}
  const report = () => {
    let a = 0, b = 0
    for (const k in sizes) { a += Math.min(got[k] || 0, sizes[k]); b += sizes[k] }
    for (const f of listeners) f(b ? a / b : 0)
  }
  const openPack = (name, files) => packs[name] || (packs[name] = new Promise((ok, no) => {
    const s = document.createElement('script')
    s.src = `${document.documentElement.dataset.root || ''}assets/${name}.js`; s.onload = () => ok(window[files]); s.onerror = () => no(new Error(`assets/${name}.js is missing`))
    document.head.appendChild(s)
  }))
  async function bytes(path, size) {
    if (size) { sizes[path] = size; got[path] = 0 }
    if (offline) {
      let files = await openPack('offline', 'ECO_FILES'); if (!(path in files)) files = await openPack('offline-vr', 'ECO_VR_FILES'); const s = atob(files[path]), out = new Uint8Array(s.length)
      for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i)
      got[path] = sizes[path]; report(); return out.buffer
    }
    const ready = early[path]; delete early[path]; const r = await (ready || fetch(ECO.base + path + version))
    if (!r.ok) throw new Error(path + ' ' + r.status)
    if (!r.body || !size) { const b = await r.arrayBuffer(); got[path] = sizes[path]; report(); return b }
    const reader = r.body.getReader(), parts = []; let n = 0
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      parts.push(value); n += value.length; got[path] = n; report()
    }
    const out = new Uint8Array(n); let k = 0
    for (const p of parts) { out.set(p, k); k += p.length }
    got[path] = sizes[path]; report(); return out.buffer
  }
  /** opens a .gz file. A server may have opened it already: then the two bytes at its start are missing */
  async function open (data) {
    const head = new Uint8Array(data, 0, 2); if (head[0] !== 31 || head[1] !== 139) return data
    if (self.DecompressionStream) return new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
    if (!self.ECO_GUNZIP) { if (self.importScripts) importScripts('../vendor/gunzip.min.js'); else await new Promise((ok, no) => document.head.appendChild(Object.assign(document.createElement('script'), { src: 'vendor/gunzip.min.js', onload: ok, onerror: no }))) }       // Safari before 16.4
    const out = self.ECO_GUNZIP(new Uint8Array(data)); return out.buffer.byteLength === out.length ? out.buffer : out.slice().buffer
  }
  const packed = async (path, size) => open(await bytes(path + '.gz', size))
  const type = (p) => p.endsWith('.webp') ? 'image/webp' : p.endsWith('.png') ? 'image/png' : 'image/jpeg'
  async function bitmap(path, size, flip = false) {
    const blob = new Blob([await bytes(path, size)], { type: type(path) })
    return createImageBitmap(blob, { colorSpaceConversion: 'none', premultiplyAlpha: 'none', imageOrientation: flip ? 'flipY' : 'from-image' })
  }
  let gltf
  async function model(path, size) {
    const data = await packed(path, size)
    if (!gltf) { gltf = new THREE.GLTFLoader(); gltf.setMeshoptDecoder(THREE.MeshoptDecoder) }
    return new Promise((ok, no) => gltf.parse(data, '', ok, no))
  }
  ECO.assets = {
    bytes, packed, bitmap, model, onProgress: (f) => listeners.push(f),
    json: async (path, size) => JSON.parse(new TextDecoder().decode(await bytes(path, size))),
    /** lets the page answer clicks and scrolling between two heavy steps */
    breathe: () => new Promise(r => (self.scheduler && scheduler.yield) ? scheduler.yield().then(r) : setTimeout(r, 0))
  }
})()
