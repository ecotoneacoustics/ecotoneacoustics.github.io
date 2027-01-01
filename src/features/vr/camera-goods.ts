/* What can be laid on the walls, the ceiling and the floor of a real room in the camera mode. */

import { YARNS } from '@/engine/materials/finishes'
import { extraGood, type Good } from '@/features/vr/goods'
import type { RoomCatalogue } from '@/types/content'

const SIDES = [
  {
    id: 'wall',
    name: 'Wall',
    from: [
      'slatted-timber',
      'fabric-panel',
      'grooved-timber',
      'perforated-timber',
      'felt-panel',
      'woodwool-board',
      'paint',
    ],
  },
  {
    id: 'ceiling',
    name: 'Ceiling',
    from: ['mineral-tile', 'metal-tile', 'perforated-gypsum', 'felt-baffle', 'slatted-timber', 'woodwool-board'],
  },
  { id: 'floor', name: 'Floor', from: ['carpets', 'laminate-floor'] },
]
/** short names, for the small pictures */
export const CAMERA_NAMES: Record<string, string> = {
  'slatted-timber': 'Slatted',
  'fabric-panel': 'Fabric',
  'grooved-timber': 'Grooved',
  'perforated-timber': 'Perforated',
  'felt-panel': 'Felt',
  'woodwool-board': 'Woodwool',
  paint: 'Colour',
  'mineral-tile': 'Mineral',
  'metal-tile': 'Metal',
  'perforated-gypsum': 'Gypsum',
  'felt-baffle': 'Baffles',
  'laminate-floor': 'Laminate',
}

export function cameraGoods(range: RoomCatalogue) {
  const goods: Record<string, Good> = Object.fromEntries(range.products.map((p) => [p.id, p]))
  goods.paint = { ...extraGood('paint'), name: 'Wall colour' }
  const kinds: Record<string, string> = Object.fromEntries(range.categories.map((c) => [c.id, c.name]))
  /** every carpet that the camera can draw */
  const carpets = range.products.filter((p) => p.cat === 'carpets' && YARNS.has(p.id)).map((p) => p.id)
  const sides = SIDES.map((s) => ({
    ...s,
    from: s.from.flatMap((p) => (p === 'carpets' ? carpets : [p])).filter((p) => goods[p]),
  }))
  return { goods, kinds, sides }
}
