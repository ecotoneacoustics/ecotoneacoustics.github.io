'use client'

import type { ShopCatalogue } from '@/types/content'
import { mountProductsPage } from '@/features/products/products-page'
import { mountInnerPage } from '@/features/inner-page'
import { usePage } from '@/hooks/use-page'

/** The scripts of the Products page */
export function ProductsControls({ catalogue }: { catalogue: ShopCatalogue }) {
  usePage((scope) => mountInnerPage(scope, { last: [(s) => mountProductsPage(s, catalogue)] }))
  return null
}
