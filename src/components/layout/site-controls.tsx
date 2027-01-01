'use client'

import { useRouter } from 'next/navigation'
import { mountCursor } from '@/features/cursor/cursor'
import { mountHeader } from '@/features/navigation/header'
import { mountLinks } from '@/features/navigation/links'
import { mountQuoteBadge } from '@/features/quote/quote-badge'
import { useScope } from '@/hooks/use-scope'

/** What stays while one goes from page to page: the menu, the links, the cursor and the number on the quotation list */
export function SiteControls() {
  const router = useRouter()
  useScope(
    (scope) => {
      mountHeader(scope)
      mountLinks(scope, router)
      mountQuoteBadge(scope)
      mountCursor(scope)
    },
    [router],
  )
  return null
}
