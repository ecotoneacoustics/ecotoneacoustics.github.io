/* By what one can filter the products. Everything that is offered comes from the products themselves. */

import type { ShopCatalogue, ShopProduct } from '@/types/content'

export interface FilterSet {
  /** on the button */
  name: string
  of(): string[]
  say(value: string): string
  /** color of the dot before the name */
  dot?(value: string): string
  test(p: ShopProduct, value: string): boolean
}

// the colours one can filter by, and which finishes count to each of them
const TONES: [string, string, string[]][] = [
  ['Light', '#E4DFD2', ['white', 'sand', 'ash', 'natural', 'stone', 'mist', 'silver', 'mineral', 'ivory']],
  ['Timber', '#A9733F', ['oak', 'walnut', 'ash']],
  ['Grey and black', '#3A4146', ['graphite', 'grey', 'black', 'stone', 'silver']],
  ['Blue and green', '#2F6D78', ['petrol', 'navy', 'moss', 'sage']],
  ['Warm', '#8E3244', ['wine', 'rust', 'ochre']],
]
export const tone = (v) => TONES.find((t) => t[0] === v)!
const uniq = (a: (string | undefined)[]): string[] => [...new Set(a.filter((v): v is string => !!v))]
// each filter: its name on the button, what it offers, and the test
export const filterSets = (R: ShopCatalogue): Record<string, FilterSet> => ({
  maker: { name: 'Maker', of: () => Object.keys(R.makers), say: (v) => R.makers[v], test: (p, v) => p.maker === v },
  colour: {
    name: 'Colour',
    of: () => TONES.map((t) => t[0]),
    say: (v) => v,
    dot: (v) => tone(v)[1],
    test: (p, v) =>
      p.finishes.some((f) => tone(v)[2].includes(f.id)) && (v !== 'Timber' || !['velour', 'linen'].includes(p.id)),
  },
  surface: {
    name: 'Surface',
    of: () => uniq(R.products.map((p) => p.texture)).sort(),
    say: (v) => v,
    test: (p, v) => p.texture === v,
  },
  use: { name: 'Use', of: () => uniq(R.products.map((p) => p.use)).sort(), say: (v) => v, test: (p, v) => p.use === v },
})
