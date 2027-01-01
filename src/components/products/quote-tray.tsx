import { ButtonLink } from '@/components/ui/button-link'
import { Icon } from '@/components/ui/icon'
import { chevronDown } from '@/icons/paths'

/** The quotation list at the bottom of the Products page (features/products/quote-tray) */
export function QuoteTray() {
  return (
    <>
      <aside className="tray slate" id="quote" aria-label="Quotation list" hidden>
        <div className="tray-list" id="tray-list" inert>
          <div>
            <div className="tray-head">
              <h2>Your quotation list</h2>
              <button type="button" className="button line small" data-empty="">
                Remove all
              </button>
            </div>
            <ul />
          </div>
        </div>
        <div className="phone:pl-side flex items-center justify-between gap-4.5 py-2.5 pr-2.5 pl-4.5">
          <button type="button" className="tray-open" aria-expanded="false" aria-controls="tray-list">
            <span className="tray-pics" aria-hidden="true" />
            <span className="tray-count" />
            <Icon drawing={chevronDown} />
          </button>{' '}
          <ButtonLink href="/contact/?from=products" look="prime" arrow>
            Submit Quote
          </ButtonLink>
        </div>
      </aside>
      {/* what the filters have changed, for screen readers */}
      <p className="sr" role="status" id="told" />
    </>
  )
}
