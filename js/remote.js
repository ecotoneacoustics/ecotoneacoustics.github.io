/* The same Stage for the page, with the work done in js/worker.js. It answers to the same names as the Stage in stage.js. */
(function () {
  'use strict'
  const names = Object.keys(KE.state), own = (o) => { if (!o) return null; const c = {}; for (const k in o) if (k !== '_gsap') c[k] = o[k]; return c }       // GSAP keeps a note of its own on what it moves
  const numbers = () => { const o = {}; for (const k of names) o[k] = KE.state[k]; o.B = own(o.B); return o }
  class RemoteStage {
    constructor (canvas, worker) {
      this.worker = worker; this.ready = false; this.awake = true; this.waiting = false; this.dt = 0; this.wait = {}; this.canvas = canvas
      worker.onmessage = (e) => {
        const m = e.data
        if (m.k === 'drawn') { this.waiting = false; this.awake = m.drew; if (m.drew && this.onDraw) this.onDraw(m.split, m.spots, m.gates) }
        else if (m.k === 'progress') { if (this.onProgress) this.onProgress(m.p) }
        else if (m.k === 'error') { console.error(m.text); for (const k in this.wait) this.wait[k][1](new Error(m.text)) }
        else if (this.wait[m.k]) { this.wait[m.k][0](m); delete this.wait[m.k]; this.awake = true }
      }
    }
    say (k, more, give) { this.worker.postMessage({ k, ...more }, give || []) }
    answer (k) { return new Promise((ok, no) => { this.wait[k] = [ok, no] }) }
    size (w, h) { this.w = w; this.h = h; if (this.begun) { this.say('size', { w, h, dpr: devicePixelRatio }); this.awake = true } }
    start () { const c = this.canvas.transferControlToOffscreen(); this.begun = true; this.say('start', { canvas: c, w: this.w, h: this.h, s: numbers(), plan: this.plan }, [c]); if (this.tops) this.fit(this.tops); for (const q of this.tuned || []) this.tune(...q); return this.answer('started') }
    async load () { this.say('load'); const m = await this.answer('ready'); this.ms = m.ms; this.ratio = m.ratio; this.ready = true }
    async loadShell () { if (this.shell) return; this.say('loadShell'); await this.answer('shell'); this.shell = true }
    async loadRooms () { if (this.rooms) return; this.say('loadRooms'); await this.answer('rooms'); this.rooms = true }
    async loadWays () { if (this.ways) return; this.say('loadWays'); await this.answer('ways'); this.ways = true }
    fit (tops) { this.tops = tops; if (this.begun) { this.say('fit', { tops }); this.awake = true } }
    lean (x, y, on) { this.say('lean', { x, y, on }); this.awake = true }
    draft (settings) { if (this.begun) this.say('draft', { settings }); else this.plan = { ...this.plan, ...settings }; this.awake = true }
    tune (room, values) { if (this.begun) this.say('tune', { room, values }); else (this.tuned = this.tuned || []).push([room, values]); this.awake = true }
    point (x, y) { this.say('point', { x, y }); this.awake = true }
    /** one picture at a time: a slow device skips pictures instead of falling behind */
    frame (dt) {
      const drawn = KE.sign(KE.state); this.dt += dt; if (!this.begun || this.waiting) return false
      if (!this.awake && drawn === this.drawn) { this.dt = 0; return false }
      this.drawn = drawn; this.waiting = true; this.say('frame', { s: numbers(), dt: Math.min(this.dt, .1) }); this.dt = 0; return true
    }
  }
  /** the background thread if this browser can draw there, otherwise null */
  KE.remoteStage = (canvas) => new Promise((ok) => {
    const w = window.KE_3D, no = () => { if (w) w.terminate(); ok(null) }; if (!w) return ok(null)       // started in the head of index.html
    w.onerror = no; w.onmessage = (e) => { if (e.data.k !== 'hello') return; if (!e.data.able) return no(); w.onerror = (x) => console.error(x.message); ok(new RemoteStage(canvas, w)) }
    w.postMessage({ k: 'host', host: { ...KE.host, dpr: devicePixelRatio, base: '../' } })
  })
})()
