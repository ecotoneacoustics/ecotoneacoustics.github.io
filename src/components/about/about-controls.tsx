'use client'

import { mountGalleryWall } from '@/features/about/gallery-wall'
import { mountAboutReveals } from '@/features/about/reveals'
import { mountSlats, type Shot } from '@/features/about/slats'
import { mountInnerPage } from '@/features/inner-page'
import { usePage } from '@/hooks/use-page'

/** The scripts of About Us */
export function AboutControls({ shots }: { shots: Shot[] }) {
  usePage((scope) =>
    mountInnerPage(scope, { first: [(s) => mountSlats(s, shots), mountGalleryWall], parts: [mountAboutReveals] }),
  )
  return null
}
