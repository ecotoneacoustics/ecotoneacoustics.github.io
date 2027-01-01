import type { ReactNode } from 'react'
import { PageGate } from '@/components/layout/page-gate'
import { JsonLd } from '@/components/ui/json-ld'
import '@/styles/pages.css'

interface Props {
  name: string
  children: ReactNode
  /** for the page itself: of a project, of a service */
  mainClass?: string
  /** the scripts of the page. They come first, so that they stop before the page is taken away */
  controls: ReactNode
  /** beside the main part: the switcher of the Services page, the quotation list */
  beside?: ReactNode
  after?: ReactNode
  /** for search engines, from lib/structured-data.ts */
  facts?: object[]
}

/** Every page behind the landing page. The box around it has no size of its own, it only gives the styles their place */
export const InnerPage = ({ name, children, mainClass, controls, beside, after, facts }: Props) => (
  <PageGate>
    <div className={`inner page-${name}`} style={{ display: 'contents' }}>
      {controls}
      {beside}
      <main id="start" className={mainClass}>
        {children}
      </main>
      {after}
      {facts && <JsonLd data={facts} />}
    </div>
  </PageGate>
)
