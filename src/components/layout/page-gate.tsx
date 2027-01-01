'use client'

import { use, type ReactNode } from 'react'
import { pageAllowed } from '@/features/navigation/page-change'

/** Around every page: holds it back until the browser has a picture of the page that is left, see page-change.ts.
    It stands outside of everything else, so that React does not build a page twice. */
export function PageGate({ children }: { children: ReactNode }) {
  const allowed = pageAllowed()
  if (allowed) use(allowed)
  return children
}
