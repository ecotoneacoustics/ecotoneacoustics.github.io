/* Khushnuma Enterprise: shared settings and small helpers. Every file adds to the one global object KE. */
(function () {
  'use strict'
  // the page looks at the device; the background thread gets the answers from the page
  const host = self.KE_HOST || (() => {
    const touch = matchMedia('(pointer: coarse)').matches
    const phone = touch && Math.min(screen.width, screen.height) < 760
    return { touch, phone, memory: navigator.deviceMemory, small: matchMedia('(max-width: 760px)').matches || phone, reduced: matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]still/.test(location.search), base: '', steady: /[?&]direct/.test(location.search) }
  })()
  const { small, phone, touch } = host
  const KE = self.KE = {
    host, base: host.base,
    small, touch,
    phone,                                       // a small touch screen: only there the light on the walls comes in smaller pictures. A narrow window on a laptop gets everything
    reduced: host.reduced,
    dpr: () => host.dpr || self.devicePixelRatio || 1,
    /** Sharpness: how many points a 3D picture has for one CSS pixel. It is what the screen can show, up to 2, and never less, also on a slow device. area: at most so many points, here a whole 4K screen.
        smooth: does this graphics chip smooth the edges by itself? If not, or if there is time to spare (rich), the picture is drawn larger than it is shown, which does the same */
    sharp: (w, h, { area = 8.9e6, smooth = true, rich = false } = {}) => { const most = Math.sqrt(area / (w * h)), own = Math.min(KE.dpr(), 2, most); return smooth && !rich ? own : Math.max(own, Math.min(most, smooth ? 1.5 : Math.min(2, own * 1.5))) },
    /** the exact size of a box, so that one point of the picture is one point of the screen, also at 125 or 150 percent, where a box can end between two CSS pixels */
    box: (el) => { const a = [el.clientWidth, el.clientHeight], b = el.points && el.points.map(v => v / devicePixelRatio); return b && Math.abs(a[0] - b[0]) < 1.5 && Math.abs(a[1] - b[1]) < 1.5 ? b : a },
    /** f runs when the size of a box changes, and also when the window moves to a screen with another sharpness */
    onBox: (el, f) => {
      const o = new ResizeObserver((E) => { const b = E[E.length - 1].devicePixelContentBoxSize; el.points = b && b[0] ? [b[0].inlineSize, b[0].blockSize] : null; f() })
      try { o.observe(el, { box: 'device-pixel-content-box' }) } catch (e) { o.observe(el) }                                       // Safari does not know the exact size
      const other = () => matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener('change', () => { other(); f() }, { once: true }); other()
    },
    textureSize: phone && host.memory < 3 ? 512 : 1024,
    woods: [[.433, .184, .063], [.398, .173, .061], [.086, .035, .017]],   // mean colour of the first three wood pictures
    colors: { bg: '#20272D', accent: '#527D85', light: '#B5C5C2', text: '#F4F3EF' },
    clamp: (v, a = 0, b = 1) => v < a ? a : v > b ? b : v,
    lerp: (a, b, t) => a + (b - a) * t,
    smooth: (t) => { t = KE.clamp(t); return t * t * (3 - 2 * t) },
    smoother: (t) => { t = KE.clamp(t); return t * t * t * (t * (t * 6 - 15) + 10) },
    out: (t) => 1 - Math.pow(1 - KE.clamp(t), 3),
    /** progress of item i of n inside a staggered group; spread = how many items move at the same time */
    stagger: (p, i, n, spread) => KE.clamp((p * (n - 1 + spread) - i) / spread),
    /** what decides whether there is something new to draw */
    sign: (s) => [s.t, s.reel, s.split, s.draw, s.planGrid + s.planWalls + s.planCeiling + s.planSeats + s.planFine + s.planLight, s.dive, s.model, s.house, s.lit0, s.lit1, s.lit2, s.up0, s.up1, s.up2, s.up3, s.roof1, s.roof2, s.roof3, s.cutaway, s.table, s.near, s.part, s.peel + s.bay + s.layers + s.lid + s.slits + s.hang + s.disc + s.pull].join(),
    // the Blender file is z up with the stage towards +y; the web is y up
    v: (x, y, z) => new THREE.Vector3(x, z, -y)
  }
})()
