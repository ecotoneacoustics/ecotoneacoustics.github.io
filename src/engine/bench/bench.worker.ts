/* Draws the material models in a thread of its own, so that loading and drawing never hold up scrolling.
   The page sends what a model should look like (features/bench), this side answers with the finished picture. */

import { benchFile } from '@/engine/bench/files'
import { Bench } from '@/engine/bench/renderer'

const say = (k: string, more?: object, give: Transferable[] = []) =>
  self.postMessage({ k, ...more }, { transfer: give })

let bench: Bench

/* a laptop that changes its graphics chip, or wakes up, can lose all pictures and models: then everything is made anew and the page asks for its pictures again */
const make = (): Bench => {
  const canvas = new OffscreenCanvas(16, 16)
  canvas.addEventListener('webglcontextlost', () =>
    setTimeout(() => {
      try {
        bench = make()
        say('again')
      } catch {
        // no graphics chip: the pictures of the models stay
      }
    }, 400),
  )
  return new Bench(canvas, benchFile)
}

const does: Record<string, (m: any) => unknown> = {
  start() {
    try {
      bench = make()
      say('ready')
    } catch (e) {
      say('none', { text: String(e) })
    }
  },
  async load({ name }) {
    try {
      const M = await bench.load(name)
      say('loaded', { name, head: M.head })
    } catch (e: any) {
      say('failed', { name, text: String((e && e.stack) || e) })
    }
  },
  async draw({ id, o }) {
    const model = await bench.load(o.name)
    const spots = bench.draw({ ...o, model })
    const im = (bench.canvas as OffscreenCanvas).transferToImageBitmap()
    say('drawn', { id, spots, im }, [im])
  },
}

self.onmessage = (e: MessageEvent) => does[e.data.k](e.data)
