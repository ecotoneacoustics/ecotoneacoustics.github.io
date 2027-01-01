/* Opens the 3D of the homepage for a canvas: in a thread of its own where the browser can draw there, otherwise in the page. */

import { openRemoteStage, type RemoteStage } from '@/engine/film/remote-stage'
import type { Stage } from '@/engine/film/stage'

export type FilmStage = RemoteStage | Stage

/** worker: from startFilmWorker(), which is called first of all so that the first files are on their way early.
    inPage is called when the picture has to be drawn in the page itself */
export async function openStage(
  canvas: HTMLCanvasElement,
  worker: Worker | null,
  inPage: () => void,
): Promise<FilmStage> {
  const remote = worker && (await openRemoteStage(canvas, worker))
  if (remote) return remote
  inPage()
  const { Stage } = await import('@/engine/film/stage')
  return new Stage(canvas)
}
