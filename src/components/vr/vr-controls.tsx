'use client'

import { useScope } from '@/hooks/use-scope'
import type { RoomCatalogue } from '@/types/content'

/** The scripts of the VR page: the room builder and the camera mode */
export function VrControls({ range }: { range: RoomCatalogue }) {
  useScope((scope) => {
    scope.after(import('@/features/vr/vr-page'), ({ mountVrPage }) => mountVrPage(scope, range))
  })
  return null
}
