import { getCategories, getProducts } from '@/services/products'

/** one button for each category of products, with the number of products in it */
export async function CategoryTabs() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()])
  const tabs = [
    { id: '', name: 'All', count: products.length },
    ...categories.map(({ id, name }) => ({ id, name, count: products.filter((p) => p.cat === id).length })),
  ]
  return tabs.map(({ id, name, count }) => (
    <button key={id} type="button" className="chip" data-cat={id} aria-pressed={id === ''}>
      {name} <small>{count}</small>
    </button>
  ))
}
