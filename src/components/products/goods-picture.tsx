import { publicUrl } from '@/lib/asset-url'
import { srcSet } from '@/lib/src-set'
import type { Finish, Product } from '@/types/content'

interface Props {
  product: Product
  finish: Finish
  sizes: string
  alt?: string
  /** it is on the first screen */
  early?: boolean
}

/** a product in one of its finishes */
export function GoodsPicture({ product, finish, sizes, alt = '', early }: Props) {
  const file = `${product.picture}-${finish.id}.webp`
  const card = `assets/images/products/card/${file}`
  return (
    <img
      src={publicUrl(card)}
      srcSet={srcSet({ 640: card, 1120: `assets/images/products/large/${file}` })}
      sizes={sizes}
      alt={alt}
      width={640}
      height={480}
      loading={early ? undefined : 'lazy'}
      decoding="async"
    />
  )
}
