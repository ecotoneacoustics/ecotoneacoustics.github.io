import '@/styles/products.css'
import { ProductsOpen } from '@/components/products/products-open'
import { ProductsShop } from '@/components/products/products-shop'
import { ProductsControls } from '@/components/products/products-controls'
import { QuoteTray } from '@/components/products/quote-tray'
import { getProducts, getShopCatalogue } from '@/services/products'
import { InnerPage } from '@/components/layout/inner-page'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbData, productsData } from '@/lib/structured-data'

export const metadata = pageMetadata({
  title: 'Products',
  text: 'Wall panels, ceilings, boards, insulation, access flooring and carpet by Khushnuma Enterprise. Filter by kind, maker and colour and ask for a quotation.',
  path: '/products/',
})

export default async function ProductsPage() {
  const facts = [productsData(await getProducts()), breadcrumbData({ name: 'Products', path: '/products/' })]
  const catalogue = await getShopCatalogue()
  return (
    <InnerPage
      name="products"
      controls={<ProductsControls catalogue={catalogue} />}
      after={<QuoteTray />}
      facts={facts}
    >
      <ProductsOpen />
      <ProductsShop />
    </InnerPage>
  )
}
