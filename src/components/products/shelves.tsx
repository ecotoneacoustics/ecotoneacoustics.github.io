import type { CSSProperties } from 'react'
import { GoodsPicture } from '@/components/products/goods-picture'
import { firstFinish, getCategories, getMakers, getProducts } from '@/services/products'
import type { Maker, Product } from '@/types/content'

const SIZES = '(max-width: 760px) 82vw, (max-width: 1000px) 47vw, 31vw'

/** a product: picture, name, maker, finishes to choose from, and the button for the quotation list. features/products/product-cards makes it work */
function ProductCard({ product, maker }: { product: Product; maker?: Maker }) {
  const { id, name, line, fact, finishes } = product
  const first = firstFinish(product)
  return (
    <li className="good" id={id} data-finish={first.id}>
      <div className="good-pic">
        <GoodsPicture product={product} finish={first} sizes={SIZES} alt={`${name}, ${first.name}`} />
      </div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 pt-4.5">
        <h3>{name}</h3>
        {maker && <span className="text-small text-deep font-medium">{maker.name}</span>}
      </div>
      <p className="text-ink-soft mt-1.5 leading-[1.45]">{line}</p>
      {fact && <p className="text-small mt-1.5 leading-[1.45]">{fact}</p>}
      <div className="good-do">
        {finishes.length > 1 ? (
          <div className="good-finish" role="group" aria-label="Colour or finish">
            {finishes.map((f) => (
              <button
                key={f.id}
                type="button"
                data-finish={f.id}
                aria-pressed={f === first}
                aria-label={f.name}
                title={f.name}
                style={{ '--c': f.colour } as CSSProperties}
              />
            ))}
          </div>
        ) : (
          <span />
        )}
        <button type="button" className="button small" data-add="">
          <span>Add to quote</span>
        </button>
      </div>
    </li>
  )
}

/** all products, category by category */
export async function Shelves() {
  const [categories, makers, products] = await Promise.all([getCategories(), getMakers(), getProducts()])
  return categories.map(({ id, name, line }) => (
    <section key={id} className="shelf wrap" id={id} data-cat={id} aria-labelledby={`${id}-title`}>
      <header className="head shelf-head">
        <h2 id={`${id}-title`}>{name}</h2>
        <p className="lead">{line}</p>
      </header>
      <ul className="goods">
        {products
          .filter((p) => p.cat === id)
          .map((p) => (
            <ProductCard key={p.id} product={p} maker={makers.find((m) => m.id === p.maker)} />
          ))}
      </ul>
    </section>
  ))
}
