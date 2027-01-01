/* The VR page: the room builder, and the camera mode in front of it. */

import { mountCameraMode } from '@/features/vr/camera-mode'
import { roomGoods } from '@/features/vr/goods'
import { mountRoomBuilder } from '@/features/vr/room-builder'
import type { Scope } from '@/lib/scope'
import type { RoomCatalogue } from '@/types/content'

export function mountVrPage(scope: Scope, range: RoomCatalogue): void {
  const view = mountRoomBuilder(scope, roomGoods(range))
  const camera = mountCameraMode(scope, range, () => {
    const room = view()
    if (room) room.need = true
  })
  // for the automatic tests only, see README
  if (process.env.NEXT_PUBLIC_DEBUG)
    Object.defineProperties(window, {
      vr: { get: view, configurable: true },
      ar: { value: camera, configurable: true },
    })
}
