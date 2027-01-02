/* The same Stage for the page, with the work done in film.worker.ts. It answers to the same names as the Stage in stage.js. */

import { canUseThread, greet } from '@/engine/core/thread'
import { filmStore, signature } from '@/engine/film/state'

const names = Object.keys(filmStore.state),
  own = (o) => {
    if (!o) return null
    const c: Record<string, any> = {}
    for (const k in o) if (k !== '_gsap') c[k] = o[k]
    return c
  } // GSAP keeps a note of its own on what it moves
const numbers = () => {
  const o: Record<string, any> = {}
  for (const k of names) o[k] = filmStore.state[k]
  o.B = own(o.B)
  return o
}
export class RemoteStage {
  worker: any
  ready!: boolean
  awake: any
  /** pictures the thread has been asked for and has not drawn yet, when the last one was asked for, and whether the thread answers quickly */
  waiting!: number
  private asked: number[] = []
  private quick = false
  dt!: number
  wait!: Record<string, any>
  canvas: any
  onDraw: any
  onProgress: any
  w: any
  h: any
  begun!: boolean
  plan: any
  tops: any
  ms: any
  ratio: any
  shell!: boolean
  rooms!: boolean
  ways!: boolean
  drawn!: string

  constructor(canvas, worker) {
    this.worker = worker
    this.ready = false
    this.awake = true
    this.waiting = 0
    this.dt = 0
    this.wait = {}
    this.canvas = canvas
    worker.onmessage = (e) => {
      const m = e.data
      if (m.k === 'drawn') {
        this.waiting -= m.count
        const since = this.asked.splice(0, m.count)[0]
        this.quick = performance.now() - since < 40
        this.awake = m.drew
        if (m.drew && this.onDraw) this.onDraw(m.split, m.spots, m.gates)
      } else if (m.k === 'progress') {
        if (this.onProgress) this.onProgress(m.p)
      } else if (m.k === 'error') {
        console.error(m.text)
        for (const k in this.wait) this.wait[k][1](new Error(m.text))
      } else if (this.wait[m.k]) {
        this.wait[m.k][0](m)
        delete this.wait[m.k]
        this.awake = true
      }
    }
  }
  say(k, more?, give?) {
    this.worker.postMessage({ k, ...more }, give || [])
  }
  answer(k) {
    return new Promise((ok, no) => {
      this.wait[k] = [ok, no]
    })
  }
  size(w, h) {
    this.w = w
    this.h = h
    if (this.begun) {
      this.say('size', { w, h, dpr: devicePixelRatio })
      this.awake = true
    }
  }
  start() {
    const c = this.canvas.transferControlToOffscreen()
    this.begun = true
    this.say('start', { canvas: c, w: this.w, h: this.h, s: numbers(), plan: this.plan }, [c])
    if (this.tops) this.fit(this.tops)
    return this.answer('started')
  }
  async load() {
    this.say('load')
    const m: any = await this.answer('ready')
    this.ms = m.ms
    this.ratio = m.ratio
    this.ready = true
  }
  async loadShell() {
    if (this.shell) return
    this.say('loadShell')
    await this.answer('shell')
    this.shell = true
  }
  async loadRooms() {
    if (this.rooms) return
    this.say('loadRooms')
    await this.answer('rooms')
    this.rooms = true
  }
  async loadWays() {
    if (this.ways) return
    this.say('loadWays')
    await this.answer('ways')
    this.ways = true
  }
  fit(tops) {
    this.tops = tops
    if (this.begun) {
      this.say('fit', { tops })
      this.awake = true
    }
  }
  lean(x, y, on) {
    this.say('lean', { x, y, on })
    this.awake = true
  }
  draft(settings) {
    if (this.begun) this.say('draft', { settings })
    else this.plan = { ...this.plan, ...settings }
    this.awake = true
  }
  point(x, y) {
    this.say('point', { x, y })
    this.awake = true
  }
  /** the page is left: the thread ends, and with it everything on the graphics chip */
  dispose() {
    this.worker.onmessage = null
    this.worker.terminate()
    for (const k in this.wait) delete this.wait[k]
  }
  /** A slow device gets one picture at a time: it skips pictures instead of falling behind. A quick one is asked for the next picture while it still draws the last:
      it draws when the screen is refreshed, so if the page waited for the answer, only every second refresh would bring a new picture */
  frame(dt) {
    const drawn = signature(filmStore.state)
    this.dt += dt
    if (!this.begun || this.waiting >= (this.quick ? 2 : 1)) return false
    if (!this.awake && drawn === this.drawn) {
      this.dt = 0
      return false
    }
    this.drawn = drawn
    this.waiting++
    this.asked.push(performance.now())
    this.say('frame', { s: numbers(), dt: Math.min(this.dt, 0.1) })
    this.dt = 0
    return true
  }
}
/** null when this browser cannot draw in a worker */
export function startFilmWorker(): Worker | null {
  if (!canUseThread()) return null
  try {
    return new Worker(new URL('./film.worker.ts', import.meta.url), { type: 'module' })
  } catch {
    return null
  }
}

/** the stage in the background thread, or null when the thread finds out that it cannot draw */
export const openRemoteStage = async (canvas: HTMLCanvasElement, worker: Worker): Promise<RemoteStage | null> =>
  (await greet(worker)) ? new RemoteStage(canvas, worker) : null
