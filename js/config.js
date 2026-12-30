/* Khushnuma Enterprise: shared settings and small helpers. Every file adds to the one global object ECO. */
(function () {
  'use strict'
  // the page looks at the device; the background thread gets the answers from the page
  const host = self.ECO_HOST || (() => {
    const touch = matchMedia('(pointer: coarse)').matches
    return { touch, small: matchMedia('(max-width: 760px)').matches || (touch && Math.min(screen.width, screen.height) < 760), reduced: matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]still/.test(location.search), base: '', steady: /[?&]direct/.test(location.search) }
  })()
  const { small, touch } = host
  const ECO = self.ECO = {
    host, base: host.base,
    small, touch,
    reduced: host.reduced,
    // sharpness: measured at the start. After that it only goes down, in small steps, if a device cannot keep up (watch() in js/stage.js)
    pixelRatio: () => Math.min(host.dpr || self.devicePixelRatio || 1, small ? 2 : 1.75),
    textureSize: small ? 512 : 1024,
    woods: [[.433, .184, .063], [.398, .173, .061], [.086, .035, .017]],   // mean colour of the first three wood pictures
    colors: { bg: '#20272D', accent: '#527D85', light: '#B5C5C2', text: '#F4F3EF' },
    clamp: (v, a = 0, b = 1) => v < a ? a : v > b ? b : v,
    lerp: (a, b, t) => a + (b - a) * t,
    smooth: (t) => { t = ECO.clamp(t); return t * t * (3 - 2 * t) },
    smoother: (t) => { t = ECO.clamp(t); return t * t * t * (t * (t * 6 - 15) + 10) },
    out: (t) => 1 - Math.pow(1 - ECO.clamp(t), 3),
    /** progress of item i of n inside a staggered group; spread = how many items move at the same time */
    stagger: (p, i, n, spread) => ECO.clamp((p * (n - 1 + spread) - i) / spread),
    /** what decides whether there is something new to draw */
    sign: (s) => [s.t, s.reel, s.split, s.draw, s.planGrid + s.planWalls + s.planCeiling + s.planSeats + s.planFine + s.planLight, s.dive, s.model, s.house, s.lit0, s.lit1, s.lit2, s.up0, s.up1, s.up2, s.up3, s.roof1, s.roof2, s.roof3, s.cutaway, s.table, s.near, s.part, s.peel + s.bay + s.layers + s.lid + s.slits + s.hang + s.disc + s.pull].join(),
    // the Blender file is z up with the stage towards +y; the web is y up
    v: (x, y, z) => new THREE.Vector3(x, z, -y)
  }
})()
