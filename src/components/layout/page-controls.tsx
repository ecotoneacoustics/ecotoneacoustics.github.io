'use client'

import { mountInnerPage } from '@/features/inner-page'
import { usePage } from '@/hooks/use-page'

/** The scripts of a page that only has what all pages have */
export function PageControls() {
  usePage((scope) => mountInnerPage(scope))
  return null
}
