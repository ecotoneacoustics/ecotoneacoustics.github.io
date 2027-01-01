/* What kind of screen and device this is, and how sharp a 3D picture has to be on it.
   The page looks at the device. A worker cannot, so it gets the answers from the page (configureDevice). */

export interface Device {
  /** the main pointer is a finger */
  touch: boolean
  /** a small touch screen: only there the light on the walls comes in smaller pictures. A narrow window on a laptop gets everything */
  phone: boolean
  /** gigabytes, as far as the browser tells */
  memory?: number
  /** less movement is wanted, or ?still is in the address */
  reduced: boolean
  /** ?direct: draw in the page instead of a worker, and never lower the sharpness. For tests */
  steady: boolean
  /** points of the screen for one CSS pixel. Only set in a worker, the page asks the window */
  dpr?: number
}

let known: Device | null = null

function look(): Device {
  const touch = matchMedia('(pointer: coarse)').matches
  return {
    touch,
    phone: touch && Math.min(screen.width, screen.height) < 760,
    memory: (navigator as Navigator & { deviceMemory?: number }).deviceMemory,
    reduced: matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]still/.test(location.search),
    steady: /[?&]direct/.test(location.search),
  }
}
const read = (): Device => (known ??= look())

/** a worker passes what the page told it; the page passes nothing when a new page opens, and the device is looked at again */
export const configureDevice = (given: Device | null = null): void => {
  known = given
}
export const describeDevice = (): Device => ({ ...read(), dpr: devicePixelRatio })

/** read only when asked, so that this module can be loaded on the server too */
export const device = {
  get touch() {
    return read().touch
  },
  get phone() {
    return read().phone
  },
  get reduced() {
    return read().reduced
  },
  get steady() {
    return read().steady
  },
  /** width of the surface pictures: smaller ones only on phones with very little memory */
  get textureSize(): 512 | 1024 {
    const { phone, memory } = read()
    return phone && memory !== undefined && memory < 3 ? 512 : 1024
  },
  set dpr(v: number | undefined) {
    read().dpr = v
  },
}

export const pixelRatio = (): number => read().dpr || self.devicePixelRatio || 1

interface Sharpness {
  /** at most so many points, by default a whole 4K screen */
  area?: number
  /** does this graphics chip smooth the edges by itself? If not, the picture is drawn larger than it is shown, which does the same */
  smooth?: boolean
  /** there is time to spare: draw larger for finer edges */
  rich?: boolean
}
/** How many points a 3D picture has for one CSS pixel. It is what the screen can show, up to 2, and never less, also on a slow device */
export const sharpness = (
  w: number,
  h: number,
  { area = 8.9e6, smooth = true, rich = false }: Sharpness = {},
): number => {
  const most = Math.sqrt(area / (w * h))
  const own = Math.min(pixelRatio(), 2, most)
  return smooth && !rich ? own : Math.max(own, Math.min(most, smooth ? 1.5 : Math.min(2, own * 1.5)))
}

const points = new WeakMap<Element, [number, number] | null>()

/** the exact size of a box, so that one point of the picture is one point of the screen, also at 125 or 150 percent, where a box can end between two CSS pixels */
export const exactSize = (el: HTMLElement): [number, number] => {
  const a: [number, number] = [el.clientWidth, el.clientHeight]
  const b = points.get(el)?.map((v) => v / devicePixelRatio) as [number, number] | undefined
  return b && Math.abs(a[0] - b[0]) < 1.5 && Math.abs(a[1] - b[1]) < 1.5 ? b : a
}

/** f runs when the size of a box changes, and also when the window moves to a screen with another sharpness. Gives back a function that ends it */
export const watchSize = (el: HTMLElement, f: () => void): (() => void) => {
  const ended = new AbortController()
  const sizes = new ResizeObserver((entries) => {
    const b = entries[entries.length - 1].devicePixelContentBoxSize
    points.set(el, b?.[0] ? [b[0].inlineSize, b[0].blockSize] : null)
    f()
  })
  try {
    sizes.observe(el, { box: 'device-pixel-content-box' })
  } catch {
    sizes.observe(el) // Safari does not know the exact size
  }
  const other = () =>
    matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener(
      'change',
      () => {
        other()
        f()
      },
      { once: true, signal: ended.signal },
    )
  other()
  return () => {
    sizes.disconnect()
    ended.abort()
  }
}
