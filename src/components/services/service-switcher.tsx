import { ServiceIndex } from '@/components/services/service-index'

/** Goes from service to service (features/services/service-switcher) */
export function ServiceSwitcher() {
  return (
    <div className="where" data-tone="dark">
      <button type="button" aria-expanded="false" aria-controls="where-list">
        <span>Services</span>
        <i />
      </button>
      <div className="where-list" id="where-list">
        <div>
          <ul>
            <ServiceIndex />
          </ul>
        </div>
      </div>
    </div>
  )
}
