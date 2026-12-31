/* The 3D runs here, in its own thread, so that loading and drawing never hold up scrolling.
   The page sends the numbers of the film; this side answers when the picture is drawn. */
'use strict'
self.window = self
const V = self.location.search, SCRIPTS = ['vendor/three.min.js', 'js/config.js', 'js/assets.js', 'js/materials.js', 'js/hall.js', 'js/strokes.js', 'js/blueprint-settings.js', 'js/blueprint.js', 'js/construction.js', 'js/stories.js', 'js/camera.js', 'js/acoustics.js', 'js/soak.js', 'js/shell.js', 'js/rooms.js', 'js/model.js', 'js/stage.js']
const get = (path) => { const r = fetch('../' + path).then(r => { if (!r.ok) throw new Error(path + ' ' + r.status); return r }); r.catch(() => {}); return r }
/* All files are asked for at once: with importScripts alone they would come one after the other, and every one costs a trip to the server and back. */
const scripts = SCRIPTS.map(get).map(r => r.then(r => r.text())); for (const s of scripts) s.catch(() => {})
self.KE_EARLY = {}; for (const path of ['assets/scene.json', 'assets/blueprint.json']) KE_EARLY[path] = get(path + V)       // the blueprint of the opening, taken by js/assets.js
let stage, next = null, asked = false
const say = (k, more) => postMessage({ k, ...more })
const fail = (e) => say('error', { text: String(e && e.stack || e) })
/* The graphics chip may be one picture behind, never more: the page only gets its answer once the picture before is finished. */
let before = null
function answer (more) {
  const gl = stage.renderer.getContext(), wait = before, since = performance.now(); before = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush()
  const look = () => {
    if (wait && !gl.isContextLost() && gl.clientWaitSync(wait, 0, 0) === gl.TIMEOUT_EXPIRED && performance.now() - since < 1500) return setTimeout(look, 1)
    if (wait) gl.deleteSync(wait); say('drawn', more)
  }
  look()
}
function draw () {
  asked = false; if (!next) return
  const { s, dt } = next; next = null; Object.assign(KE.state, s); let drew = false
  try { drew = stage.frame(dt) } catch (e) { fail(e) }
  if (!drew) say('drawn', { drew })
}
const does = {
  /** the page says on what kind of screen it is; then the scripts run, and the page hears whether this browser can draw here */
  host: async ({ host }) => {
    self.KE_HOST = host
    try { const parts = await Promise.all(scripts), url = URL.createObjectURL(new Blob(parts.flatMap(p => [p, '\n;\n']), { type: 'text/javascript' })); importScripts(url); URL.revokeObjectURL(url) } catch (e) { return say('hello', { able: false }) }
    KE.state = {}; say('hello', { able: !!(self.OffscreenCanvas && new OffscreenCanvas(8, 8).getContext('webgl2')) })
  },
  start: async ({ canvas, w, h, s, plan }) => {
    Object.assign(KE.state, s); stage = new KE.Stage(canvas); stage.onDraw = (split, spots, gates) => answer({ drew: true, split, spots, gates }); KE.assets.onProgress((p) => say('progress', { p }))
    stage.size(w, h); if (plan) stage.draft(plan); await stage.start(); say('started')
  },
  size: ({ w, h, dpr }) => { KE.host.dpr = dpr; stage.size(w, h); if (KE.state.t !== undefined) stage.frame(0) },
  frame: (m) => { next = m; if (!asked) { asked = true; self.requestAnimationFrame ? requestAnimationFrame(draw) : draw() } },
  load: async () => { await stage.load(); say('ready', { ms: stage.ms, ratio: stage.ratio }) },
  loadShell: async () => { await stage.loadShell(); say('shell') },
  loadRooms: async () => { await stage.loadRooms(); say('rooms') },
  loadWays: async () => { await stage.loadWays(); say('ways') },
  fit: ({ tops }) => stage.fit(tops), lean: ({ x, y, on }) => stage.lean(x, y, on), draft: ({ settings }) => stage.draft(settings), tune: ({ room, values }) => stage.tune(room, values), point: ({ x, y }) => stage.point(x, y)
}
onmessage = (e) => { try { const r = does[e.data.k](e.data); if (r) r.catch(fail) } catch (x) { fail(x) } }
