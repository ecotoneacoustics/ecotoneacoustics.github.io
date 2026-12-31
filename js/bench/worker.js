/* Draws the material models in a thread of its own, so that loading and drawing never hold up scrolling.
   The page sends what a model should look like (js/bench.js), this side answers with the finished picture. */
'use strict'
importScripts('engine.js', 'files.js')
let bench = null
/* a laptop that changes its graphics chip, or wakes up, can lose all pictures and models: then everything is made anew and the page asks for its pictures again */
const make = (m) => { const c = new OffscreenCanvas(16, 16); c.addEventListener('webglcontextlost', () => setTimeout(() => { try { bench = make(m); say('again') } catch (e) {} }, 400)); return new EcoBench(c, ecoFiles(m.base, m.version)) }
const say = (k, more, give) => postMessage({ k, ...more }, give || [])
const does = {
  async start (m) { try { bench = make(m); say('ready') } catch (e) { say('none', { text: String(e) }) } },
  async load (m) { try { const M = await bench.load(m.name); say('loaded', { name: m.name, head: M.head }) } catch (e) { say('failed', { name: m.name, text: String(e && e.stack || e) }) } },
  async draw (m) {
    const model = await bench.load(m.o.name), spots = bench.draw({ ...m.o, model }), im = bench.canvas.transferToImageBitmap(); say('drawn', { id: m.id, spots, im }, [im])
  }
}
onmessage = (e) => does[e.data.k](e.data)
