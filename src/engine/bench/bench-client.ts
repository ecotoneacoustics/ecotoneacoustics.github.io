/* The side of the page of the material models: hands the work to the worker, or draws here where the browser has no worker with a canvas.
   All places of a page share it, and the next page finds the models still loaded. When nobody has used it for a while, it gives its memory back. */

import { device } from '@/engine/core/device'

/** where the named numbers of a model are in its picture, as parts of the width and height */
export type Spots = { i: number; x: number; y: number }[]

export interface BenchEngine {
  /** loads a model and tells what is known about it: parts, faces, the view it brings along */
  load(name: string): Promise<any>
  /** asks for a picture. The answer comes to `show` of the place with this id */
  draw(id: number, order: any): void
}
export interface BenchPlace {
  show(picture: any, spots: Spots): void
  /** the graphics chip was lost and is back: the picture has to be asked for again */
  again(): void
}

const places = new Map<number, BenchPlace>()
let next = 0
let engine: Promise<BenchEngine> | null = null
let release: () => void = () => {}
let idle = 0

async function inWorker(): Promise<BenchEngine | null> {
  if (!window.Worker || !window.OffscreenCanvas || device.steady) return null
  const w = await new Promise<Worker | null>((ok) => {
    try {
      const w = new Worker(new URL('./bench.worker.ts', import.meta.url), { type: 'module' })
      w.onerror = () => ok(null)
      w.onmessage = (e) => ok(e.data.k === 'ready' ? w : null)
      w.postMessage({ k: 'start' })
    } catch {
      ok(null)
    }
  })
  if (!w) return null
  release = () => w.terminate()
  const waits: Record<string, [(head: any) => void, (e: Error) => void]> = {}
  w.onmessage = ({ data: m }) => {
    if (m.k === 'loaded') waits[m.name][0](m.head)
    else if (m.k === 'failed') waits[m.name][1](new Error(m.text))
    else if (m.k === 'again') places.forEach((p) => p.again())
    else if (m.k === 'drawn') {
      const p = places.get(m.id)
      if (p) p.show(m.im, m.spots)
      else m.im.close() // the page was left in the meantime
    }
  }
  return {
    load: (name) =>
      new Promise((ok, no) => {
        waits[name] = [ok, no]
        w.postMessage({ k: 'load', name })
      }),
    draw: (id, o) => w.postMessage({ k: 'draw', id, o }),
  }
}

async function inPage(): Promise<BenchEngine> {
  const [{ Bench }, { benchFile }] = await Promise.all([
    import('@/engine/bench/renderer'),
    import('@/engine/bench/files'),
  ])
  const canvas = document.createElement('canvas')
  const bench = new Bench(canvas, benchFile)
  const ready: Record<string, any> = {}
  release = () => bench.gl.getExtension('WEBGL_lose_context')?.loseContext()
  return {
    load: async (name) => (ready[name] = await bench.load(name)).head,
    draw: (id, o) => {
      const spots = bench.draw({ ...o, model: ready[o.name] })
      places.get(id)?.show(canvas, spots as Spots)
    },
  }
}

/** a place on the page joins. Gives its number */
export function joinBench(place: BenchPlace): number {
  clearTimeout(idle)
  places.set(next, place)
  return next++
}
/** and leaves again. The last one switches off the light, after a while */
export function leaveBench(id: number): void {
  places.delete(id)
  clearTimeout(idle)
  if (!places.size)
    idle = window.setTimeout(() => {
      release()
      release = () => {}
      engine = null
    }, 20_000)
}
export const benchEngine = (): Promise<BenchEngine> => (engine ??= inWorker().then((e) => e ?? inPage()))
