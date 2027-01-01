'use client'

import { mountHeaderTone } from '@/features/navigation/header'
import { arrive } from '@/features/navigation/page-change'
import { mountReadMore } from '@/features/motion/read-more'
import { useScope } from '@/hooks/use-scope'
import type { Scope } from '@/lib/scope'

/** The scripts of one page: they start when it is shown, and everything they have begun ends when it is left */
export function usePage(start: (scope: Scope) => void): void {
  useScope((scope) =>
    arrive(() => {
      mountHeaderTone(scope)
      mountReadMore(scope)
      start(scope)
    }),
  )
}
