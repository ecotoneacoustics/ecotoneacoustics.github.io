/* The products as the VR page needs them: by name, with the kinds they are offered in and the picture of each finish. */

import { finish as F } from '@/engine/materials/finishes'
import { publicUrl } from '@/lib/asset-url'
import type { Finish, RoomCatalogue } from '@/types/content'

/** what was chosen for a surface: product, finish, size of its pattern */
export interface Choice {
  p: string
  f: string
  size?: number
}
export interface Good {
  id: string
  name: string
  finishes: Finish[]
  cat?: string
  picture?: string
  line?: string
  maker?: string
  /** no product: a wall colour, the covers of the seats */
  extra?: boolean
}
const SHORT: Record<string, string> = {
  'laminate-floor': 'Laminate',
  'grooved-timber': 'Grooved',
  'perforated-timber': 'Perforated',
  'fabric-panel': 'Fabric',
  'felt-panel': 'Felt',
  'woodwool-board': 'Woodwool',
  'slatted-timber': 'Slatted',
  'felt-baffle': 'Baffles',
  'mineral-tile': 'Mineral',
  'metal-tile': 'Metal',
  carpets: 'Carpet',
}
export const parseChoice = (s: string): Choice => {
  const [p, f, size] = s.split(' ')
  return { p, f, size: +size || 1 }
}
export const sameChoice = (a: Choice, b: Choice): boolean =>
  a.p === b.p && a.f === b.f && (a.size || 1) === (b.size || 1)

export const extraGood = (id: string): Good => ({
  id,
  name: F.EXTRA[id].name,
  extra: true,
  finishes: F.EXTRA[id].finishes.map(([id, name, colour]) => ({ id, name, colour })),
})

export function roomGoods(range: RoomCatalogue) {
  const goods: Record<string, Good> = Object.fromEntries(range.products.map((p) => [p.id, p]))
  const kinds: Record<string, string> = Object.fromEntries(range.categories.map((c) => [c.id, c.name]))
  for (const k in F.EXTRA) goods[k] = extraGood(k)
  const finishOf = (c: Choice): Finish => goods[c.p].finishes.find((f) => f.id === c.f) || goods[c.p].finishes[0]
  /** the kinds of a group: a whole category of products, or one product */
  const kindsOf = (g) =>
    g.from.map((k: string) => ({
      id: k,
      name: SHORT[k] || goods[k].name,
      products: kinds[k] ? range.products.filter((p) => p.cat === k).map((p) => p.id) : [k],
    }))
  return {
    range,
    goods,
    kinds,
    finishOf,
    kindsOf,
    kindOf: (g, c: Choice) => kindsOf(g).find((k) => k.products.includes(c.p)),
    /** the finish of another product that is most like this one */
    like: (p: string, f: string): string => (goods[p].finishes.find((q) => q.id === f) || goods[p].finishes[0]).id,
    patch: (c: Choice): string => {
      const f = finishOf(c),
        g = goods[c.p],
        src = g.extra ? '' : publicUrl(`assets/images/products/small/${g.picture}-${c.f}.webp`)
      return `<i class="patch " style="--c:${f.colour}">${src ? `<img src="${src}" alt="" width="160" height="160" decoding="async">` : ''}</i>`
    },
  }
}
export type RoomGoods = ReturnType<typeof roomGoods>
