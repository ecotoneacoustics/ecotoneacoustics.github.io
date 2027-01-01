import { Board } from '@/components/products/board'
import { SectionHead } from '@/components/ui/section-head'

/** Samples on a table */
export function ProductsOpen() {
  return (
    <section className="slate pd-open" data-tone="dark">
      <div className="wrap phone:grid-cols-[1fr] phone:gap-10 grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center gap-[clamp(30px,4vw,80px)]">
        <SectionHead
          level={1}
          eyebrow="Products"
          title="Every surface, up&nbsp;close."
          lead="Find what you need by kind, maker or colour, choose a finish, and put it on your quotation&nbsp;list."
        />
        <ul className="board" aria-label="Some of our materials">
          <Board />
        </ul>
      </div>
    </section>
  )
}
