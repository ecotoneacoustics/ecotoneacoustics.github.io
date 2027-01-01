/* The rooms of the VR page are loaded and drawn here, in a thread of their own, so that the page answers at once, also while a room is loading.
   The page says what was chosen and how the visitor turns (remote-viewer.ts); this side answers when the picture is drawn. */

import { assets } from '@/engine/core/assets'
import { configureDevice, device } from '@/engine/core/device'
import { canDrawHere, onePictureBehind } from '@/engine/core/thread'
import { ROOMS } from '@/engine/vr/room-list'
import { Viewer } from '@/engine/vr/viewer'

const say = (k: string, more?: object) => self.postMessage({ k, ...more })
const finished = onePictureBehind()

let view: Viewer

/** these only pass on what the page says, with the same names as in the Viewer */
const PASSED = ['use', 'copy', 'fit', 'partition', 'go', 'turn', 'aside', 'zoom', 'glow'] as const

const does: Record<string, (m: any) => unknown> = {
  host: ({ host }) => {
    configureDevice(host)
    say('hello', { able: canDrawHere() })
  },
  start: ({ canvas }) => {
    view = new Viewer(canvas)
    canvas.addEventListener('webglcontextrestored', () => say('wake'))
    assets.onProgress((p) => say('progress', { p }))
  },
  size: ({ w, h, dpr }) => {
    device.dpr = dpr
    view.size(w, h)
  },
  load: async ({ id, name, size }) => {
    if (size) ROOMS[name].size = size
    await view.load(name)
    say('done', { id })
  },
  show: async ({ id, name }) => {
    await view.show(name)
    say('done', { id })
  },
  set: ({ side, choices, quick }) => view.set(side, choices, quick),
  /** numbers of the picture: how fast it turns, the two looks side by side */
  put: ({ values }) => Object.assign(view, values),
  under: ({ id, x, y }) => {
    const { group, side } = view.under(x, y)
    say('done', { id, with: { group: group?.id, side } })
  },
  frame: ({ dt }) => {
    const drew = view.frame(dt)
    const answer = () =>
      say('drawn', { drew, more: view.busy, ...(drew && { eye: view.eye.toArray(), fov: view.fov, seen: view.view }) })
    if (drew) finished(view.renderer.getContext() as WebGL2RenderingContext, answer)
    else answer()
  },
}
for (const name of PASSED) does[name] = ({ with: values }) => (view[name] as (...v: unknown[]) => void)(...values)

self.onmessage = async (e: MessageEvent) => {
  const { k, id } = e.data
  try {
    await does[k](e.data)
  } catch (x: any) {
    say('error', { id, text: String(x?.stack || x) })
    if (k === 'frame') say('drawn', { drew: false, more: false })
  }
}
