/* 3D in a thread of its own: what the scene of the homepage and the rooms of the VR page have in common. */

import { describeDevice, device } from '@/engine/core/device'

/** can this browser draw in a worker at all? */
export const canUseThread = (): boolean =>
  'WebGL2RenderingContext' in window &&
  'Worker' in window &&
  'transferControlToOffscreen' in HTMLCanvasElement.prototype &&
  !device.steady

/** a canvas can only be handed to a thread once. When a page starts again with the same elements, it gets a new one */
export function freshCanvas(canvas: HTMLCanvasElement): HTMLCanvasElement {
  if (!canvas.dataset.used) {
    canvas.dataset.used = '1'
    return canvas
  }
  const copy = canvas.cloneNode() as HTMLCanvasElement
  canvas.replaceWith(copy)
  return copy
}

/** Tells a worker on what kind of screen it is, and asks whether it can draw. If it cannot, it is closed */
export const greet = (worker: Worker): Promise<boolean> =>
  new Promise((ok) => {
    const no = () => {
      worker.terminate()
      ok(false)
    }
    worker.onerror = no
    worker.onmessage = (e) => {
      if (e.data.k !== 'hello') return
      if (!e.data.able) return no()
      worker.onerror = (x) => console.error(x.message)
      ok(true)
    }
    worker.postMessage({ k: 'host', host: describeDevice() })
  })

/** the answer of the worker */
export const canDrawHere = (): boolean => !!(self.OffscreenCanvas && new OffscreenCanvas(8, 8).getContext('webgl2'))

/** In the worker. The graphics chip may be one picture behind, never more: f runs once the picture before the last one is finished */
export function onePictureBehind(): (gl: WebGL2RenderingContext, f: () => void) => void {
  let before: WebGLSync | null = null
  return (gl, f) => {
    const wait = before
    const since = performance.now()
    before = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
    gl.flush()
    const look = () => {
      if (
        wait &&
        !gl.isContextLost() &&
        gl.clientWaitSync(wait, 0, 0) === gl.TIMEOUT_EXPIRED &&
        performance.now() - since < 1500
      )
        return setTimeout(look, 1)
      if (wait) gl.deleteSync(wait)
      f()
    }
    look()
  }
}
