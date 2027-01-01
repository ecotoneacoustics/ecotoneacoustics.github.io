/* Opens the 3D rooms for a canvas: in a thread of its own where the browser can draw there, otherwise in the page. */

import { openRemoteViewer, type RemoteViewer } from '@/engine/vr/remote-viewer'
import type { Viewer } from '@/engine/vr/viewer'

export type RoomView = RemoteViewer | Viewer

/** worker: from startVrWorker(). Fails where the device cannot draw 3D at all */
export async function openViewer(canvas: HTMLCanvasElement, worker: Worker | null): Promise<RoomView> {
  const remote = worker && (await openRemoteViewer(canvas, worker))
  if (remote) return remote
  const { Viewer } = await import('@/engine/vr/viewer')
  return new Viewer(canvas)
}
