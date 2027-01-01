import { CategoryTabs } from '@/components/products/category-tabs'
import { MakerButtons } from '@/components/products/maker-buttons'
import { Shelves } from '@/components/products/shelves'

/** Filters, makers and all products. features/products brings them to life */
export function ProductsShop() {
  return (
    <div className="pd-shop paper" data-tone="light">
      <div className="pd-bar">
        <div className="wrap">
          <div className="pd-cats" role="group" aria-label="Kind of product">
            <CategoryTabs />
          </div>
          <div className="pd-more" role="group" aria-label="Filter by" />
        </div>
      </div>
      <section className="pd-makers" aria-label="Makers">
        <div className="wrap">
          <p className="eyebrow">Makers we work with</p>
        </div>
        <div className="maker-strip" role="group" aria-label="Choose a maker">
          <ul>
            <MakerButtons />
          </ul>
        </div>
      </section>
      <div className="pd-shelves">
        <Shelves />
        <div className="wrap pd-none" hidden>
          <h2>Nothing matches these&nbsp;filters.</h2>
          <button type="button" className="button" data-clear="">
            Clear the filters
          </button>
        </div>
        <p className="wrap fine pd-note">
          Pictures show examples of colours and finishes. What is available depends on the maker. Figures come from the
          makers&rsquo; data&nbsp;sheets.
        </p>
      </div>
    </div>
  )
}
