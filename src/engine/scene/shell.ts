/* The hall before any finish: cast concrete and work lamps, with its own baked light. From Blender (blender/web/shell.py). */

import * as THREE from 'three'
import { assets } from '@/engine/core/assets'
import { device } from '@/engine/core/device'
import { Hall } from '@/engine/scene/hall'
import { Glow } from '@/engine/scene/strokes'
import { clamp, smooth } from '@/lib/math'
import type { Uniforms } from '@/engine/types'

export class Shell {
  hall!: Hall
  group!: THREE.Group<THREE.Object3DEventMap>
  glow!: Glow
  bare: any
  keys!: any[]

  async load(texture, pixels) {
    const A = assets,
      K = 1024,
      n = device.textureSize,
      lite = device.phone ? '-small' : ''
    const own: Uniforms = { uTiles: { value: null } },
      hall = (this.hall = new Hall({ shell: 62 }, ['shell'], own))
    const [, data, concrete, light, which] = await Promise.all([
      hall.load(),
      A.json('assets/shell.json', K),
      A.bitmap(`assets/textures/concrete-${n}.webp`, 21 * K),
      A.bitmap(`assets/light/shell${lite}.webp`, 100 * K),
      A.bitmap('assets/light/shell-lamps.webp', 20 * K),
    ])
    const t = (own.uTiles.value = new THREE.DataArrayTexture(pixels(concrete, n, n), n, n, 1))
    t.colorSpace = THREE.SRGBColorSpace
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.generateMipmaps = true
    t.minFilter = THREE.LinearMipmapLinearFilter
    t.magFilter = THREE.LinearFilter
    t.anisotropy = 8
    t.needsUpdate = true
    await hall.build({ shell: { all: texture(light), which: texture(which) } })
    this.group = new THREE.Group()
    this.group.name = 'Bare_Hall'
    this.glow = new Glow(data.led, own, 0)
    this.glow.mesh.renderOrder = 6
    this.group.add(hall.group, this.glow.mesh)
    this.group.visible = false
    this.bare = hall.match(/^Bare_/)
    this.keys = []
  }
  set(s, k) {
    const h = this.hall
    h.use(k)
    this.group.visible = s.shell > 0
    if (!this.group.visible) return
    this.glow.mesh.visible = s.shell > 0.02 && s.house > 0.02
    this.glow.u.uGain.value = 1.3 * smooth((s.shell - 0.55) / 0.4)
    const key = s.shell.toFixed(4)
    if (key === this.keys[k]) return
    this.keys[k] = key
    for (const p of this.bare) h.put(p, 0, 0, 0, clamp(s.shell))
    h.flush()
  }
}
