/* The products: the range on the Products page, and what the VR page can show of it. */

import type { Finish, Maker, Product, ProductCategory, Range, RoomCatalogue, ShopCatalogue } from '@/types/content'
import { readContent } from '@/services/source'

const getRange = () => readContent('products') as Promise<Range>

export const getCategories = async (): Promise<ProductCategory[]> => (await getRange()).categories
export const getMakers = async (): Promise<Maker[]> => (await getRange()).makers

/** everything that is offered on the Products page */
export const getProducts = async (): Promise<Product[]> => (await getRange()).products.filter((p) => p.only !== 'vr')

/** products by id, in the given order */
export async function getProductsById(ids: string[]): Promise<Product[]> {
  const all = (await getRange()).products
  return ids.flatMap((id) => all.find((p) => p.id === id) ?? [])
}
/** the finish that is shown first */
export const firstFinish = (p: Product): Finish => p.finishes.find((f) => f.id === p.first) ?? p.finishes[0]

/** makers with at least one product on the page */
export async function getMakersOnShow(): Promise<(Maker & { count: number })[]> {
  const products = await getProducts()
  return (await getMakers())
    .map((m) => ({ ...m, count: products.filter((p) => p.maker === m.id).length }))
    .filter((m) => m.count)
}
/** what the script of the Products page needs, and nothing else: it is sent to the browser */
export async function getShopCatalogue(): Promise<ShopCatalogue> {
  const { categories, makers } = await getRange()
  return {
    kind: Object.fromEntries(categories.map((c) => [c.id, c.name])),
    makers: Object.fromEntries(makers.map((m) => [m.id, m.name])),
    products: (await getProducts()).map(({ id, cat, name, picture, finishes, texture, maker, use, pattern }) => ({
      ...{ id, cat, name, picture, finishes, texture, maker, use, pattern },
    })),
  }
}
/** the same for the VR page */
export async function getRoomCatalogue(): Promise<RoomCatalogue> {
  const { categories, makers, products } = await getRange()
  return {
    categories: categories.map(({ id, name }) => ({ id, name })),
    makers: makers.map(({ id, name }) => ({ id, name })),
    products: products
      .filter((p) => p.room !== false)
      .map(({ id, cat, name, picture, finishes, line, maker }) => ({ id, cat, name, picture, finishes, line, maker })),
  }
}
