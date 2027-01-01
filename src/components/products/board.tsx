import { GoodsPicture } from '@/components/products/goods-picture'
import { getProductsById } from '@/services/products'

/** the samples on the table: product and finish */
const SAMPLES = [
  ['slatted-timber', 'oak'],
  ['arcs', 'petrol'],
  ['fabric-panel', 'sand'],
  ['grooved-timber', 'walnut'],
  ['woodwool-board', 'natural'],
  ['metal-tile', 'graphite'],
  ['velour', 'wine'],
  ['felt-panel', 'mist'],
  ['grid', 'sand'],
]

/** samples lying on a table, on the first screen of the Products page */
export async function Board() {
  const products = await getProductsById(SAMPLES.map(([id]) => id))
  return products.map((product) => {
    const wanted = SAMPLES.find(([id]) => id === product.id)![1]
    const finish = product.finishes.find((f) => f.id === wanted) ?? product.finishes[0]
    return (
      <li key={product.id}>
        <a href={`#${product.id}`}>
          <GoodsPicture product={product} finish={finish} sizes="(max-width: 760px) 40vw, 20vw" early />
          <span>{product.name}</span>
        </a>
      </li>
    )
  })
}
