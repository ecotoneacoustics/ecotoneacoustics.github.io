/* VR page, camera mode: the camera, the surface one points at, and everything one can press.
   Camera picture -> engine/ar/see (where are the walls, how does the camera move) + public/assets/ar/worker.js (what is wall, ceiling, floor)
   -> engine/ar/draw (the materials). Everything happens on the device of the visitor. No picture is stored or sent.
   The network (2.4 MB) is only loaded when somebody opens the camera. */

import { ArDraw } from '@/engine/ar/draw'
import { attitude, flip, logs, mul, See } from '@/engine/ar/see'
import { finish as F } from '@/engine/materials/finishes'
import { quote } from '@/features/quote/quote-store'
import { CAMERA_NAMES, cameraGoods } from '@/features/vr/camera-goods'
import type { Choice } from '@/features/vr/goods'
import { mountSplitHandle } from '@/features/vr/hands'
import { assetUrl, publicUrl } from '@/lib/asset-url'
import { $ as find, $$ as findAll } from '@/lib/dom'
import type { Scope } from '@/lib/scope'
import type { RoomCatalogue } from '@/types/content'

/** closed: the camera was left, the room behind it has to be drawn again */
export function mountCameraMode(scope: Scope, range: RoomCatalogue, closed: () => void) {
  const box: HTMLElement = find('.ar')
  /** inside the camera part: the page has a room part with the same class names */
  const $ = (s: string, e: ParentNode = box): any => find(s, e),
    $$ = (s: string, e: ParentNode = box): any[] => findAll(s, e),
    html = document.documentElement,
    { goods, kinds, sides: SIDES } = cameraGoods(range)
  const el = (tag, cls?, t?) => {
      const e = document.createElement(tag)
      if (cls) e.className = cls
      if (t !== undefined) e.innerHTML = t
      return e
    },
    image = (p, f) => (p.extra ? '' : publicUrl(`assets/images/products/small/${p.picture}-${f}.webp`))
  const tool = (n) => find(`.ar-tools [data-ar=${n}]`),
    canvas = $('.ar-view'),
    video = $('.ar-video'),
    aim = $('.ar-aim'),
    found = $('.ar-found'),
    panel = $('.ar-panel'),
    start = $('.ar-start'),
    split = $('.ar-split'),
    pick = $('.ar-file'),
    opener = find('[data-do=camera]'),
    touch = matchMedia('(pointer: coarse)').matches,
    calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  const small = document.createElement('canvas'),
    sc = small.getContext('2d', { willReadFrequently: true }),
    mid = document.createElement('canvas'),
    mc = mid.getContext('2d', { willReadFrequently: true })
  const chosen: (Choice | null)[] = [null, null, null]
  let draw: ArDraw | null = null,
    see: See | null = null,
    worker: Worker | null = null,
    ready: any = null,
    stream: MediaStream | null = null,
    source: any = null,
    photo: (HTMLCanvasElement & { asked?: number }) | null = null,
    on = false,
    live = false,
    side = 0,
    only = -1,
    target = -1,
    targetWall = -1,
    seenFor = 0,
    touched = 0,
    clock = 0,
    raf = 0,
    busy = false,
    due = 0,
    asked = 0,
    netSize = 321,
    budget = touch ? 9e5 : 1.6e6,
    slow = 0,
    sensor: any[] = [],
    still: any = null,
    front = false,
    dark = 0,
    said = '',
    hold = 0,
    order = 0,
    last = 0

  // ---------------------------------------------------------------- the network, in a worker, so the picture never waits for it
  let way: any = null,
    lastAnswer: any = null
  function network(): Promise<void> {
    return (ready ??= new Promise<void>((ok, no) => {
      worker = new Worker(assetUrl('assets/ar/worker.js'))
      worker.onerror = (e) => {
        ready = null
        no(e)
      }
      worker.onmessage = ({ data }) => {
        if (data.ready) {
          way = data
          netSize = data.ms > 700 ? 257 : data.ms > 330 ? 321 : 385
          ok()
        } else if (data.failed && !data.id) {
          ready = null
          no(new Error(data.failed))
        } else answer(data)
      }
      worker.postMessage({
        start: new URL(publicUrl('assets/ar/'), location.href).href,
        only: new URLSearchParams(location.search).get('net') || undefined,
      })
    }))
  }
  scope.end(() => worker?.terminate())
  const odd = (v) => Math.max(33, Math.round((v - 1) / 8) * 8 + 1)
  function ask(now) {
    if (busy || !source || !see || !way || now < due) return
    const [w, h] = extent(),
      l = (photo ? Math.min(449, netSize + 64 * (photo.asked || 0)) : netSize) / Math.max(w, h),
      W = odd(w * l),
      H = odd(h * l)
    if (mid.width !== W || mid.height !== H) {
      mid.width = W
      mid.height = H
    }
    mc!.drawImage(source, 0, 0, W, H)
    const px = mc!.getImageData(0, 0, W, H).data
    busy = true
    asked = now
    still = { R: [...see.R], t: [...see.t], id: ++order, sensor: !!see.sensor, see }
    worker!.postMessage({ id: order, px, w: W, h: H }, [px.buffer])
  }
  function answer(a) {
    busy = false
    if (!still || a.id !== still.id || still.see !== see || !on) return
    const now = performance.now(),
      took = now - asked,
      was = still
    if (a.failed) {
      console.warn('camera mode:', a.failed)
      if (++slow > 4) tell('Surfaces cannot be recognised on this device', 'hold')
      due = now + 400
      return
    }
    if (a.ms > 620 && netSize > 257) netSize -= 64
    else if (a.ms < 110 && netSize < 385 && !photo) netSize += 64
    const before = [...see!.R]
    see!.surfaces(a.p, a.w, a.h, was.R, was.t, was.sensor)
    const bent = !was.sensor && Math.hypot(...logs(mul(flip(before), see!.R))) > 0.004
    if (bent) draw!.forget()
    draw!.learn(see!.answer, [see!.w / 2 / see!.f, see!.h / 2 / see!.f], see!.answers < 3 ? 0.7 : 0.42)
    draw!.stale = true
    lastAnswer = { ms: a.ms, took, w: a.w, h: a.h }
    if (photo) {
      photo.asked = (photo.asked || 0) + 1
      due = photo.asked < 3 ? now + 30 : Infinity
      draw!.need = true
    } else {
      const quiet = Math.hypot(...logs(mul(flip(was.R), see!.R))) < 0.02 && see!.answers > 8
      due = now + Math.max(50, quiet ? 700 - took : took * 0.45)
    } // little to do while nobody moves: the phone stays cool
  }

  // ---------------------------------------------------------------- the camera
  const extent = () => (photo ? [photo.width, photo.height] : [video.videoWidth, video.videoHeight])
  function motion(e) {
    if (e.beta === null || e.gamma === null) return
    const o = screen.orientation ? screen.orientation.angle : (window as any).orientation || 0
    sensor.push([performance.now(), attitude(e.alpha || 0, e.beta, e.gamma, o)])
    if (sensor.length > 24) sensor.shift()
  }
  /** the attitude at the moment the picture was taken, which is a little earlier than its arrival */
  const attitudeNow = () => {
    if (!sensor.length || front) return null
    const t = performance.now() - 45,
      n = sensor[sensor.length - 1]
    if (t - n[0] > 400) return null
    let b = n
    for (const s of sensor) if (Math.abs(s[0] - t) < Math.abs(b[0] - t)) b = s
    return b[1]
  }
  async function open() {
    if (on) return
    on = true
    html.classList.add('vr-camera')
    box.hidden = false
    opener.setAttribute('aria-pressed', true)
    void box.offsetWidth
    box.classList.add('on')
    size()
    const D: any = window.DeviceOrientationEvent,
      allow = D && D.requestPermission ? D.requestPermission().catch(() => 'denied') : Promise.resolve('granted') // iPhone and iPad ask for the motion sensor, and only right after a tap
    allow.then(() => window.addEventListener('deviceorientation', motion, { signal: scope.signal }))
    tool('rooms').focus({ preventScroll: true })
    await camera()
  }
  async function camera(facing?) {
    if (!painter()) return
    front = facing === 'user'
    if (location.protocol === 'file:')
      return stop(
        'The camera needs the website',
        'This is a copy on your own computer. Open the page on the website, and the camera works.',
      )
    if (!window.isSecureContext || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia)
      return stop(
        'This browser gives no camera',
        'Open the page in a current Chrome, Safari, Edge or Firefox, over https. Or show us a photo of your room.',
      )
    halt()
    wait(
      'Waiting for your camera',
      'Your browser asks for permission. The picture stays on this device: nothing is recorded or sent.',
    )
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: { ideal: facing || 'environment' },
          width: { ideal: 1280 },
          height: { ideal: 720 },
          frameRate: { ideal: 30, max: 30 },
        },
      })
    } catch (e: any) {
      const n = e && e.name
      const reason: [string, string] =
        n === 'NotAllowedError' || n === 'SecurityError'
          ? [
              'The camera is blocked',
              'Allow the camera for this website: press the sign beside the address, or open the settings of your browser. Then try again.',
            ]
          : n === 'NotFoundError' || n === 'OverconstrainedError'
            ? ['No camera was found', 'Take a photo of your room with your phone and open it here.']
            : n === 'NotReadableError' || n === 'AbortError'
              ? ['The camera is busy', 'Another app is using it. Close that app and try again.']
              : ['The camera did not start', 'Try again, or use a photo of your room.']
      return stop(...reason)
    }
    if (!on) return halt()
    photo = null
    video.srcObject = stream
    try {
      await video.play()
    } catch (e) {}
    const track = stream.getVideoTracks()[0],
      set = track.getSettings ? track.getSettings() : {}
    front = set.facingMode ? set.facingMode === 'user' : !touch && !facing
    track.addEventListener(
      'ended',
      () => on && stream && stop('The camera was switched off', 'Start it again, or use a photo of your room.'),
    )
    navigator.mediaDevices.enumerateDevices().then(
      (L) => {
        tool('turn').hidden = !touch || L.filter((d) => d.kind === 'videoinput').length < 2
      },
      () => {},
    )
    begin(video)
  }
  async function begin(from) {
    source = from
    see = new See({ long: photo ? 66 : touch ? 64 : 62, eye: touch || photo ? 1.45 : 1.15 })
    draw!.forget()
    draw!.heat = 0
    target = -1
    seenFor = 0
    still = null
    due = 0
    live = true
    size()
    html.classList.toggle('ar-photo', !!photo)
    start.hidden = true
    box.classList.add('live')
    frame(true)
    loop()
    tell('Getting ready to recognise your room')
    try {
      await network()
    } catch (e) {
      console.error(e)
      live = false
      return stop(
        'Surfaces cannot be recognised here',
        'This browser cannot run the recognition. A current Chrome, Safari or Edge can. You can still try every material in our rooms.',
      )
    }
    if (source === from && live) tell(photo ? 'Looking at your photo' : 'Point at a wall, the ceiling or the floor')
  }
  function halt() {
    live = false
    cancelAnimationFrame(raf)
    raf = 0
    if (stream) {
      const s = stream
      stream = null
      s.getTracks().forEach((t) => t.stop())
    }
    video.srcObject = null
    source = null
    box.classList.remove('live')
  }
  function close() {
    if (!on) return
    on = false
    halt()
    window.removeEventListener('deviceorientation', motion)
    sensor = []
    html.classList.remove('vr-camera', 'ar-photo', 'ar-bare')
    opener.setAttribute('aria-pressed', false)
    box.classList.remove('on')
    scope.delay(() => {
      if (!on) box.hidden = true
    }, 450)
    if (document.pictureInPictureElement) document.exitPictureInPicture()
    opener.focus({ preventScroll: true })
    closed()
  }
  function painter() {
    if (draw) return true
    try {
      draw = new ArDraw(canvas)
      draw
        .load()
        .then(() => {
          draw!.need = true
        })
        .catch((e) => console.error(e))
      scope.on(canvas, 'webglcontextlost', (e) => {
        e.preventDefault()
        draw = null
        if (on) {
          halt()
          stop('The picture was interrupted', 'Start the camera again.')
        }
      })
      return true
    } catch (e) {
      console.error(e)
      stop('This device cannot draw the materials', 'It needs WebGL 2, which every current browser has.')
      return false
    }
  }
  function wait(title, text) {
    start.hidden = false
    start.classList.add('waits')
    $('h2', start).textContent = title
    $('p', start).textContent = text
  }
  function stop(title, text) {
    halt()
    wait(title, text)
    start.classList.remove('waits')
    const b = $('button', start)
    if (on) b.focus({ preventScroll: true })
  }
  async function usePhoto(file) {
    if (!file || !painter()) return
    halt()
    wait('Opening your photo', 'It stays on this device.')
    try {
      const b = await createImageBitmap(file, { imageOrientation: 'from-image' }),
        l = Math.min(1, 1600 / Math.max(b.width, b.height)),
        c = document.createElement('canvas')
      c.width = Math.round(b.width * l)
      c.height = Math.round(b.height * l)
      c.getContext('2d')!.drawImage(b, 0, 0, c.width, c.height)
      photo = c
      begin(c)
    } catch (e) {
      stop('This file could not be opened', 'Choose a JPG, PNG or WebP photo of a room.')
    }
  }

  // ---------------------------------------------------------------- one picture after the other
  function size() {
    if (!draw || !on) return
    const w = box.clientWidth,
      h = box.clientHeight,
      k = Math.min(Math.min(devicePixelRatio || 1, 2), Math.sqrt(budget / (w * h))),
      [vw, vh] = source ? extent() : [16, 9]
    if (vw) {
      draw.size(Math.round(w * k), Math.round(h * k), vw, vh)
      draw.need = draw.stale = true
    }
    where()
  }
  /** the mark in the middle stands where the panel leaves room */
  const spot: [number, number] = [0.5, 0.5]
  function where() {
    const w = box.clientWidth,
      h = box.clientHeight,
      low = panel.offsetWidth > w * 0.8,
      away = panel.classList.contains('away') || html.classList.contains('ar-bare'),
      top = low ? 60 : 0
    spot[0] = low || away ? 0.5 : (panel.offsetLeft + panel.offsetWidth + w) / 2 / w
    spot[1] = low && !away ? (top + (h - panel.offsetHeight - top) / 2) / h : 0.5
    aim.style.left = spot[0] * 100 + '%'
    aim.style.top = spot[1] * 100 + '%'
    found.style.left = spot[0] * 100 + '%'
  }
  let mark = -1
  const fresh = () => {
    if (photo) return draw!.need
    const t = video.currentTime
    if (video.readyState < 2 || t === mark) return false
    mark = t
    return true
  }
  function frame(first?) {
    const [w, h] = extent()
    if (!w || !draw) return
    if (draw.vw !== w || draw.vh !== h) size()
    const l = 240 / Math.max(w, h),
      W = Math.round((w * l) / 2) * 2,
      H = Math.round((h * l) / 2) * 2
    if (small.width !== W || small.height !== H) {
      small.width = W
      small.height = H
    }
    if (!photo || first || !see!.w) {
      sc!.drawImage(source, 0, 0, W, H)
      const d = sc!.getImageData(0, 0, W, H).data,
        g = new Float32Array(W * H)
      let sum = 0
      for (let i = 0, k = 0; i < g.length; i++, k += 4) sum += g[i] = 0.299 * d[k] + 0.587 * d[k + 1] + 0.114 * d[k + 2]
      dark = dark * 0.9 + 0.1 * (sum / g.length)
      see!.frame(g, W, H, photo ? null : attitudeNow())
    }
  }
  function loop() {
    cancelAnimationFrame(raf)
    raf = scope.frame(loop)
    if (!live || !source || document.hidden || !draw) return
    const now = performance.now(),
      dt = Math.min(0.1, (now - (last || now)) / 1000)
    last = now
    const f = fresh()
    if (f) frame()
    if (!see || !see.w) return
    ask(now)
    point(dt)
    const moves = draw.spread.some((s) => s < 90) || Math.abs(draw.heat - want) > 0.01 || draw.since < 2
    draw.heat += (want - draw.heat) * Math.min(1, dt * 6)
    if (f || moves || draw.need) {
      draw.need = false
      const a = performance.now()
      draw.draw(source, see, dt, f)
      clock = clock * 0.95 + 0.05 * (performance.now() - a)
      if (f && !photo) pace(dt)
    }
  }
  let times: any[] = [],
    rest = 0
  function pace(dt) {
    times.push(dt)
    if (times.length < 45) return
    const m = times.sort((a, b) => a - b)[22]
    times = []
    if (rest-- > 0) return
    if (m > 0.052 && budget > 3.2e5) {
      budget *= 0.7
      rest = 1
      size()
    }
  } // a slower phone gets a slightly softer picture instead of a jerky one
  let want = 0
  /** which surface is in the middle */
  function under(x, y) {
    const [u, v] = draw!.under(x, y),
      d = see!.ray(u, v),
      h = see!.hit(d),
      s = see!.sureAt(d, h.k)
    return { ...h, d, sure: s, side: h.k < 0 ? -1 : h.k < 4 ? 0 : h.k - 3, at: d.map((q, i) => see!.t[i] + q * h.s) }
  }
  function point(dt) {
    if (!see!.answers) {
      want = 0
      return
    }
    const u = under(...spot),
      ok = u.sure > 0.5
    draw!.aim = u.at
    if (ok && u.side === target && (u.side || u.k === targetWall)) seenFor += dt
    else if (ok) {
      if (u.side !== target) draw!.since = 0
      target = u.side
      targetWall = u.k
      seenFor = 0
    } else {
      seenFor -= dt * 2
      if (seenFor < -0.4) target = -1
    }
    const now = performance.now()
    if (target >= 0 && seenFor > 0.25 && target !== side && now - touched > 4500) tab(target)
    const free = target >= 0 && !chosen[target]
    draw!.hot = target
    draw!.hotWall = target === 0 ? targetWall : -1
    want = target < 0 ? 0 : free ? 1 : draw!.since < 1.6 ? 0.5 : 0
    aim.classList.toggle('found', target >= 0)
    box.dataset.side = target < 0 ? '' : SIDES[target].id
    if (now < hold) return
    if (dark && dark < 16 && !photo) tell('It is too dark to see the room. Switch on a light')
    else if (see!.quality < 0.3 && !photo) tell('Lost the room. Hold still for a moment')
    else if (target < 0)
      tell(photo ? 'Tap a wall, the ceiling or the floor' : 'Point at a wall, the ceiling or the floor')
    else if (chosen[target]) {
      const c = chosen[target],
        p = goods[c!.p]
      tell(`<b>${SIDES[target].name}</b>${p.name}, ${p.finishes.find((f) => f.id === c!.f)!.name}`)
    } else if (target === 0 && !see!.known(targetWall) && seenFor > 2.5 && !photo)
      tell('<b>Wall found</b>Show where it meets the floor or the ceiling, so the size is right')
    else tell(`<b>${SIDES[target].name} found</b>Choose a material`)
  }
  function tell(t, keep?) {
    if (keep) hold = performance.now() + 2600
    if (t === said) return
    said = t
    found.innerHTML = t
    found.classList.toggle('on', !!t)
  }

  // ---------------------------------------------------------------- the materials
  const patch = (p, f) => {
    const src = image(p, f.id)
    return `<i class="patch" style="--c:${f.colour}">${src ? `<img src="${src}" alt="" width="160" height="160" loading="lazy" decoding="async">` : ''}</i>`
  }
  const tabs = $$('.ar-tabs [role=tab]'),
    list = $('.ar-goods'),
    ways = $('.ar-ways'),
    info = $('.ar-info')
  function tab(i) {
    side = i
    tabs.forEach((b, k) => b.setAttribute('aria-selected', k === i))
    goodsOf()
  }
  function goodsOf() {
    const c = chosen[side]
    list.textContent = ''
    for (const id of SIDES[side].from) {
      const p = goods[id],
        f = c && c.p === id ? p.finishes.find((q) => q.id === c.f) : p.finishes[0],
        b = el('button', '', `${patch(p, f)}<span>${CAMERA_NAMES[id] || p.name}</span>`)
      b.type = 'button'
      b.title = p.name
      b.dataset.p = id
      b.setAttribute('aria-pressed', !!c && c.p === id)
      b.addEventListener('click', () => lay({ p: id, f: f!.id, size: 1 }))
      list.append(b)
    }
    waysOf()
    const a = $('[aria-pressed=true]', list)
    if (a) list.scrollLeft = a.offsetLeft - list.clientWidth / 2 + a.offsetWidth / 2
    else list.scrollLeft = 0
  }
  function waysOf() {
    const c = chosen[side],
      p = c && goods[c.p]
    ways.textContent = ''
    panel.classList.toggle('chosen', !!c)
    tabs.forEach((b, i) => {
      const q = chosen[i],
        f = q && goods[q.p].finishes.find((x) => x.id === q.f)
      $('i', b).outerHTML = q ? patch(goods[q.p], f) : '<i class="patch none"></i>'
    })
    if (!c) {
      info.innerHTML = `<b>${SIDES[side].name}</b><span>${side === 1 ? 'Ceiling tiles, boards and baffles' : side ? 'Carpets and wood floors' : 'Panels, boards and colours'} from our range, at their real size.</span>`
      where()
      return
    }
    if (p!.finishes.length > 1)
      for (const f of p!.finishes) {
        const b = el('button', '', `${patch({ extra: true }, f)}<span>${f.name}</span>`)
        b.type = 'button'
        b.setAttribute('aria-pressed', f.id === c.f)
        b.addEventListener('click', () => lay({ ...c, f: f.id }))
        ways.append(b)
      }
    const maker = p!.maker && range.makers.find((m) => m.id === p!.maker)
    info.innerHTML = `<b>${p!.name}</b><span>${p!.line || 'Painted in the colour you choose.'}${maker ? ` By ${maker.name}.` : ''}</span>${p!.extra ? '' : `<a href="${publicUrl(`products/#${p!.id}`)}">See the product</a>`}`
    const r = $('.vr-slide input')
    r.value = (c.size ?? 1) * 100
    r.style.setProperty('--p', (r.value - r.min) / (r.max - r.min))
    const o = $('[data-ar=only]')
    o.hidden = side !== 0
    o.setAttribute('aria-pressed', only >= 0)
    $('[data-ar=quote]').hidden = !!p!.extra
    $('[data-ar=quote] span').textContent = 'Add to my quote'
    where()
  }
  function lay(c) {
    if (!draw) return
    const g = side,
      was = chosen[g]
    chosen[g] = c
    let at = draw.aim
    if (target !== g && see && see.w)
      at = see.t.map(
        (v, i) =>
          v +
          (g === 1 ? [0, see!.top, 0] : g === 2 ? [0, -see!.floor, 0] : see!.normal(0).map((q) => q * see!.walls[0].d))[
            i
          ],
      )
    draw.scale[g] = c && !F.patterned[c.p] ? 1 / c.size : 1
    draw.lay(g, c, calm ? null : at)
    draw.need = true
    hold = 0
    const f = document.activeElement,
      i = f && list.contains(f) ? $$('button', list).indexOf(f) : -1,
      j = f && ways.contains(f) ? $$('button', ways).indexOf(f) : -1
    if (!was || !c || was.p !== c.p) {
      for (const b of $$('button', list)) b.setAttribute('aria-pressed', !!c && b.dataset.p === c.p)
    }
    if (!was || !c || was.p !== c.p || was.f !== c.f) {
      const b = c && $(`[data-p="${c.p}"] .patch`, list)
      if (b)
        b.outerHTML = patch(
          goods[c.p],
          goods[c.p].finishes.find((q) => q.id === c.f),
        )
    }
    waysOf()
    if (i >= 0) $$('button', list)[i].focus({ preventScroll: true })
    if (j >= 0 && $$('button', ways)[j]) $$('button', ways)[j].focus({ preventScroll: true })
  }

  // ---------------------------------------------------------------- everything one can press
  const line = (x) => {
    draw!.split = Math.min(0.96, Math.max(0.04, x))
    split.style.setProperty('--x', draw!.split)
    $('button', split).setAttribute('aria-valuenow', Math.round(draw!.split * 100))
    draw!.need = true
  }
  function compare(go) {
    const b = tool('compare')
    if (go && !chosen.some(Boolean)) return tell('Choose a material first, then compare it with another one', 'hold')
    b.setAttribute('aria-pressed', go)
    split.hidden = !go
    box.classList.toggle('two', go)
    if (!draw) return
    if (go) {
      draw.pin()
      line(spot[0])
      tell('<b>Comparing</b>Choose another material. Drag the line', 'hold')
    } else {
      draw.split = 0
      draw.need = true
    }
  }
  const DO = {
    rooms: close,
    stop: close,
    photo: () => pick.click(),
    turn: () => camera(front ? 'environment' : 'user'),
    start: () => camera(),
    compare: () => compare(split.hidden),
    hide: () => {
      html.classList.add('ar-bare')
      where()
      $('.ar-show').focus({ preventScroll: true })
    },
    show: () => {
      html.classList.remove('ar-bare')
      where()
      tool('hide').focus({ preventScroll: true })
    },
    fold: () => {
      const a = panel.classList.toggle('away')
      $('.ar-open').setAttribute('aria-expanded', !a)
      $('.ar-fold').setAttribute('aria-expanded', !a)
      html.classList.toggle('ar-folded', a)
      where()
      ;(a ? $('.ar-open') : $('.ar-fold')).focus({ preventScroll: true })
    },
    only: () => {
      only = only >= 0 ? -1 : targetWall >= 0 && targetWall < 4 ? targetWall : 0
      draw!.walls = [0, 1, 2, 3].map((k) => (only < 0 || k === only ? 1 : 0))
      draw!.need = true
      $('[data-ar=only]').setAttribute('aria-pressed', only >= 0)
    },
    remove: () => {
      lay(null)
      tell(`<b>${SIDES[side].name}</b>Material removed`, 'hold')
    },
    reset: () => {
      const s = side
      for (let i = 0; i < 3; i++)
        if (chosen[i]) {
          side = i
          lay(null)
        }
      side = s
      goodsOf()
      if (!split.hidden) compare(false)
      only = -1
      if (draw) draw.walls = [1, 1, 1, 1]
      tell('All materials removed', 'hold')
    },
    quote: () => {
      const c = chosen[side],
        p = c && goods[c.p]
      if (!p || p.extra) return
      const f = p.finishes.find((q) => q.id === c.f)!
      quote.add({
        id: `${p.id}/${f.id}`,
        product: p.id,
        name: p.name,
        kind: kinds[p.cat!],
        choice: `${f.name}, seen on the ${SIDES[side].id} of your own room`,
        image: `assets/images/products/small/${p.picture}-${f.id}.webp`,
        link: `products/#${p.id}`,
      })
      $('[data-ar=quote] span').textContent = 'Added to my quote'
    },
    save: () => {
      if (!live || !see!.w) return
      const h = draw!.heat
      draw!.heat = 0
      draw!.draw(source, see, 0, false)
      draw!.heat = h
      canvas.toBlob(
        async (b) => {
          if (!b) return
          const name = 'my-room-khushnuma-enterprise.jpg',
            file = window.File && new File([b], name, { type: 'image/jpeg' })
          if (touch && file && navigator.canShare && navigator.canShare({ files: [file] })) {
            try {
              await navigator.share({ files: [file] })
              return
            } catch (e: any) {
              if (e.name === 'AbortError') return
            }
          }
          const a = el('a')
          a.href = URL.createObjectURL(b)
          a.download = name
          a.click()
          setTimeout(() => URL.revokeObjectURL(a.href), 9000)
          tell('The picture was saved', 'hold')
        },
        'image/jpeg',
        0.92,
      )
    },
  }
  scope.on(box, 'click', (e) => {
    const b = e.target.closest('[data-ar]')
    if (b) DO[b.dataset.ar]()
  })
  scope.on(opener, 'click', () => (on ? close() : open()))
  scope.on(pick, 'change', () => {
    usePhoto(pick.files[0])
    pick.value = ''
  })
  scope.on(find('.ar-tools'), 'click', (e) => {
    const b = e.target.closest('[data-ar]')
    if (b && !box.contains(b)) DO[b.dataset.ar]()
  })
  tabs.forEach((b, i) => {
    scope.on(b, 'click', () => {
      touched = performance.now()
      tab(i)
    })
    scope.on(b, 'keydown', (e) => {
      const d = { ArrowRight: 1, ArrowLeft: 2 }[e.key]
      if (d) {
        e.preventDefault()
        const k = (i + d) % 3
        tab(k)
        touched = performance.now()
        tabs[k].focus()
      }
    })
  })
  scope.on(panel, 'pointerdown', () => {
    touched = performance.now()
  })
  scope.on(panel, 'focusin', () => {
    touched = performance.now()
  })
  scope.on($('.vr-slide input'), 'input', (e) => {
    const r = e.target,
      c = chosen[side]
    r.style.setProperty('--p', (r.value - r.min) / (r.max - r.min))
    if (!c) return
    c.size = r.value / 100
    if (F.patterned[c.p]) {
      clearTimeout(r.t)
      r.t = scope.delay(() => {
        draw!.lay(side, c, null)
        draw!.need = true
      }, 60)
    } else {
      draw!.scale[side] = 1 / c.size
      draw!.need = true
    }
  })
  scope.on(canvas, 'click', (e) => {
    if (!live || !see!.answers) return
    const r = canvas.getBoundingClientRect(),
      u = under((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height)
    if (u.side < 0 || u.sure < 0.35)
      return tell('Something stands in front there. Tap the wall, the ceiling or the floor', 'hold')
    touched = performance.now()
    tab(u.side)
    target = u.side
    targetWall = u.k
    draw!.aim = u.at
    draw!.since = 0
    draw!.hot = target
    seenFor = 0.3
    if (only >= 0 && u.side === 0) {
      only = u.k
      draw!.walls = [0, 1, 2, 3].map((k) => (k === only ? 1 : 0))
    }
    if (photo) {
      const w = box.clientWidth,
        h = box.clientHeight
      spot[0] = (e.clientX - r.left) / w
      spot[1] = (e.clientY - r.top) / h
      aim.style.left = spot[0] * 100 + '%'
      aim.style.top = spot[1] * 100 + '%'
    }
    draw!.need = true
  })
  mountSplitHandle(
    scope,
    $('button', split),
    (e) => line(e.clientX / box.clientWidth),
    (by) => line(draw!.split + by),
  )
  scope.on(
    window,
    'keydown',
    (e) => {
      if (!on) return
      if (e.key === 'Escape' && !document.fullscreenElement) {
        e.stopImmediatePropagation()
        html.classList.contains('ar-bare') ? DO.show() : close()
      } else if (/^[hH]$/.test(e.key) && !e.metaKey && !e.ctrlKey && !/INPUT|TEXTAREA/.test(e.target.tagName)) {
        e.stopImmediatePropagation()
        html.classList.contains('ar-bare') ? DO.show() : DO.hide()
      }
    },
    { capture: true },
  )
  scope.on(document, 'visibilitychange', () => {
    last = 0
    if (!document.hidden && on && stream && video.paused) video.play().catch(() => {})
  })
  scope.watch(new ResizeObserver(size)).observe(box)
  scope.watch(new ResizeObserver(where)).observe(panel)
  scope.on(window, 'orientationchange', () => {
    if (see) see.sensor = null
  })
  tab(0)
  if (new URLSearchParams(location.search).has('camera')) opener.classList.add('calls')

  scope.end(() => {
    close()
    draw?.dispose()
    for (const e of [list, ways]) e.textContent = ''
  })
  return {
    open,
    close,
    get on() {
      return on
    },
    get see() {
      return see
    },
    get draw() {
      return draw
    },
    usePhoto,
    /** the last answer of the network, and how it is calculated here */
    get network() {
      return { way, last: lastAnswer }
    },
    lay: (g, p, f, size) => {
      side = g
      tab(g)
      lay(p ? { p, f, size: size || 1 } : null)
    },
    state: () => ({ target, side, said, live, clock, netSize, budget, chosen }),
  }
}
