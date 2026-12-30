/* Loads the files of the material models. On a server they are fetched. When a page is opened by double click the browser blocks that,
   and the same files are read from assets/models/bench/offline.js instead (made by tools/make-offline.py). */
self.ecoFiles = function (base, version) {
  'use strict'
  const folder = base + 'assets/models/bench/', script = (src) => new Promise((ok, no) => document.head.appendChild(Object.assign(document.createElement('script'), { src, onload: ok, onerror: () => no(new Error(src)) })))
  let pack = null
  async function open (data) {                                       // a server may have opened a .gz file already: then the two bytes at its start are missing
    const head = new Uint8Array(data, 0, 2); if (head[0] !== 31 || head[1] !== 139) return data
    if (self.DecompressionStream) return new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
    if (!self.ECO_GUNZIP) { if (self.importScripts) importScripts('../../vendor/gunzip.min.js'); else await script(base + 'vendor/gunzip.min.js') }       // Safari before 16.4
    return self.ECO_GUNZIP(new Uint8Array(data)).slice().buffer
  }
  return async (name) => {
    let data
    if (location.protocol === 'file:') { pack = pack || script(folder + 'offline.js'); await pack; const s = atob(self.ECO_BENCH_FILES[name]), out = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i); data = out.buffer } else {
      const r = await fetch(folder + name + '?v=' + version); if (!r.ok) throw new Error(name + ' ' + r.status); data = await r.arrayBuffer()
    }
    return name.endsWith('.gz') ? open(data) : data
  }
}
