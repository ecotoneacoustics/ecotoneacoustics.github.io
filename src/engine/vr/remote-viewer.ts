/* The same viewer for the page, with the work done in vr.worker.ts. It answers to the same names as the Viewer in viewer.ts,
   and keeps what the buttons have to know: the room, what was chosen in it, and where the visitor stands. */

import { canUseThread, greet } from '@/engine/core/thread'
import { onScreen } from '@/engine/vr/on-screen'
import { resize } from '@/engine/vr/own-size'
import { ROOMS } from '@/engine/vr/room-list'
import type { Dict } from '@/engine/types'

type Listener = (...a: any[]) => void

export class RemoteViewer {
  room: any
  rooms: Record<string, any> = {}
  /** the place on which the visitor stands or to which the way leads */
  at = 0
  w = 0
  h = 0
  eye = { x: 0, y: 0, z: 0 }
  fov = 58
  private seen: number[] = []
  private asked = 0
  private answers = new Map<number, [(v: any) => void, (e: Error) => void]>()
  private listen: Record<string, Listener[]> = {}
  /** something has changed, or still changes, so pictures are asked for */
  private awake = true
  private waiting = false
  private passed = 0
  private looks = { compare: false, split: 1 }

  constructor(
    canvas: HTMLCanvasElement,
    private worker: Worker,
  ) {
    worker.onmessage = (e) => this.hear(e.data)
    const there = canvas.transferControlToOffscreen()
    worker.postMessage({ k: 'start', canvas: there }, [there])
  }
  private hear(m: Dict): void {
    if (m.k === 'drawn') {
      this.waiting = false
      if (m.more) this.awake = true
      if (!m.drew) return
      ;[this.eye.x, this.eye.y, this.eye.z] = m.eye
      this.fov = m.fov
      this.seen = m.seen
      this.tell('frame')
    } else if (m.k === 'progress') this.tell('progress', m.p)
    else if (m.k === 'wake') this.need = true
    else if (m.k === 'error' && !this.answers.has(m.id)) console.error(m.text)
    else {
      const [ok, no] = this.answers.get(m.id)!
      this.answers.delete(m.id)
      if (m.k === 'error') no(new Error(m.text))
      else ok(m.with)
    }
  }
  private say(k: string, more?: object): void {
    this.worker.postMessage({ k, ...more })
    this.awake = true
  }
  private ask<T>(k: string, more?: object): Promise<T> {
    const id = ++this.asked
    return new Promise((ok, no) => {
      this.answers.set(id, [ok, no])
      this.say(k, { id, ...more })
    })
  }
  private pass(k: string, ...values: unknown[]): void {
    this.say(k, { with: values })
  }
  on(name: string, f: Listener): void {
    ;(this.listen[name] ??= []).push(f)
  }
  private tell(name: string, ...a: unknown[]): void {
    for (const f of this.listen[name] || []) f(...a)
  }
  onProgress = (f: (p: number) => void): (() => void) => {
    this.on('progress', f)
    return () => {
      this.listen.progress = this.listen.progress.filter((g) => g !== f)
    }
  }
  set need(v: boolean) {
    if (v) this.say('put', { values: { need: true } })
  }
  set spin(v: number[]) {
    this.say('put', { values: { spin: v } })
  }
  get compare(): boolean {
    return this.looks.compare
  }
  set compare(v: boolean) {
    this.looks.compare = v
    this.say('put', { values: { compare: v, need: true } })
  }
  get split(): number {
    return this.looks.split
  }
  set split(v: number) {
    this.looks.split = v
    this.say('put', { values: { split: v, need: true } })
  }
  size(w: number, h: number): void {
    this.w = w
    this.h = h
    this.say('size', { w, h, dpr: devicePixelRatio })
  }
  async load(name: string): Promise<any> {
    const spec = ROOMS[name]
    if (!this.rooms[name]) {
      await this.ask('load', { name, size: spec.size })
      if (spec.size) resize(spec, spec.size)
      this.rooms[name] ??= { name, spec, pick: [{}, {}], ...(spec.wall && { wall: 0 }) }
    }
    return this.rooms[name]
  }
  use(name: string): void {
    this.room = this.rooms[name]
    this.pass('use', name)
  }
  async show(name: string): Promise<void> {
    this.room = this.rooms[name]
    this.at = 0
    await this.ask('show', { name })
  }
  /** answers when a new picture is on the screen: the answer to the next one says that this one is finished */
  async picture(): Promise<void> {
    for (let i = 0; i < 2; i++) {
      this.need = true
      await new Promise<void>((ok) => {
        const f = () => {
          this.listen.frame = this.listen.frame.filter((g) => g !== f)
          ok()
        }
        this.on('frame', f)
      })
    }
  }
  set(side: number, choices: Dict, quick?: boolean): void {
    for (const id in choices)
      if (this.room.spec.groups.some((g: Dict) => g.id === id)) this.room.pick[side][id] = { ...choices[id] }
    this.say('set', { side, choices, quick })
  }
  copy(from: number, to: number): void {
    this.room.pick[to] = structuredClone(this.room.pick[from])
    this.pass('copy', from, to)
  }
  fit(size: number[]): void {
    resize(this.room.spec, size)
    this.pass('fit', size)
  }
  partition(v: number): void {
    this.room.wall = v
    this.pass('partition', v)
  }
  go(i: number): void {
    this.at = i
    this.pass('go', i)
    this.tell('go', i)
  }
  turn(dx: number, dy: number): void {
    this.pass('turn', dx, dy)
  }
  zoom(by: number): void {
    this.pass('zoom', by)
  }
  aside(x: number, y: number, quick?: boolean): void {
    this.pass('aside', x, y, quick)
  }
  glow(id: string): void {
    this.pass('glow', id)
  }
  async under(x: number, y: number): Promise<{ group: any; side: number }> {
    const { group, side } = await this.ask<{ group?: string; side: number }>('under', { x, y })
    return { group: this.room.spec.groups.find((g: Dict) => g.id === group), side }
  }
  place(p: number[]): [number, number] | null {
    return onScreen(this.seen, p, this.w, this.h)
  }
  /** one picture at a time: a slow device skips pictures instead of falling behind */
  frame(dt: number): void {
    this.passed += dt
    if (this.waiting) return
    if (this.awake) {
      this.awake = false
      this.waiting = true
      this.worker.postMessage({ k: 'frame', dt: this.passed })
    }
    this.passed = 0
  }
  /** the page is left: the thread ends, and with it everything on the graphics chip */
  dispose(): void {
    this.worker.onmessage = null
    this.worker.terminate()
    this.answers.clear()
    this.listen = {}
  }
}

/** called first of all, so that the thread is ready when the page is. Null when this browser cannot draw in a worker */
export function startVrWorker(): Worker | null {
  if (!canUseThread()) return null
  try {
    return new Worker(new URL('./vr.worker.ts', import.meta.url), { type: 'module' })
  } catch {
    return null
  }
}

/** the viewer in the background thread, or null when the thread finds out that it cannot draw */
export const openRemoteViewer = async (canvas: HTMLCanvasElement, worker: Worker): Promise<RemoteViewer | null> =>
  (await greet(worker)) ? new RemoteViewer(canvas, worker) : null
