/* The 3D of the homepage runs here, in its own thread, so that loading and drawing never hold up scrolling.
   The page sends the numbers of the film (remote-stage.ts); this side answers when the picture is drawn. */

import { assets } from '@/engine/core/assets'
import { configureDevice, device } from '@/engine/core/device'
import { canDrawHere, onePictureBehind } from '@/engine/core/thread'
import { Stage } from '@/engine/film/stage'
import { filmStore } from '@/engine/film/state'

const say = (k: string, more?: object) => self.postMessage({ k, ...more })
const fail = (e: any) => say('error', { text: String((e && e.stack) || e) })

assets.ahead(['assets/scene.json', 'assets/blueprint.json']) // the blueprint of the opening

let stage: Stage
let next: { s: object; dt: number } | null = null
let asked = false
let begun = false

const finished = onePictureBehind()
const answer = (more: object) =>
  finished(stage.renderer.getContext() as WebGL2RenderingContext, () => say('drawn', more))

function draw() {
  asked = false
  if (!next) return
  const { s, dt } = next
  next = null
  Object.assign(filmStore.state, s)
  let drew = false
  try {
    drew = stage.frame(dt)
  } catch (e) {
    fail(e)
  }
  if (!drew) say('drawn', { drew })
}

const does: Record<string, (m: any) => unknown> = {
  /** the page says on what kind of screen it is, and hears whether this browser can draw here */
  host: ({ host }) => {
    configureDevice(host)
    say('hello', { able: canDrawHere() })
  },
  start: async ({ canvas, w, h, s, plan }) => {
    Object.assign(filmStore.state, s)
    begun = true
    stage = new Stage(canvas)
    stage.onDraw = (split, spots, gates) => answer({ drew: true, split, spots, gates })
    assets.onProgress((p) => say('progress', { p }))
    stage.size(w, h)
    if (plan) stage.draft(plan)
    await stage.start()
    say('started')
  },
  size: ({ w, h, dpr }) => {
    device.dpr = dpr
    stage.size(w, h)
    if (begun) stage.frame(0)
  },
  frame: (m) => {
    next = m
    if (asked) return
    asked = true
    if ('requestAnimationFrame' in self) requestAnimationFrame(draw)
    else draw()
  },
  load: async () => {
    await stage.load()
    say('ready', { ms: stage.ms, ratio: stage.ratio })
  },
  loadShell: async () => {
    await stage.loadShell()
    say('shell')
  },
  loadRooms: async () => {
    await stage.loadRooms()
    say('rooms')
  },
  loadWays: async () => {
    await stage.loadWays()
    say('ways')
  },
  fit: ({ tops }) => stage.fit(tops),
  lean: ({ x, y, on }) => stage.lean(x, y, on),
  draft: ({ settings }) => stage.draft(settings),
  point: ({ x, y }) => stage.point(x, y),
}

self.onmessage = (e: MessageEvent) => {
  try {
    const r = does[e.data.k](e.data)
    if (r instanceof Promise) r.catch(fail)
  } catch (x) {
    fail(x)
  }
}
