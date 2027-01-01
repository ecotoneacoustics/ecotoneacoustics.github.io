import type { ModelView } from '@/types/content'
import { publicUrl } from '@/lib/asset-url'

interface Props extends ModelView {
  /** name of the model in assets/models/bench */
  model: string
  id?: string
  alt: string
  className?: string
  dots?: boolean
  slider?: boolean
  /** words at the two ends of the slider, and what it does */
  from?: string
  to?: string
  does?: string
  width?: number
  height?: number
  first?: boolean
}
const VIEW = ['face', 'way', 'span', 'stops', 'yaw', 'pitch', 'zoom', 'shift', 'dark', 'p', 'sway', 'most'] as const

/** A place for a 3D model, with the picture that stands there until the model is loaded. features/bench brings it to life and explains the settings */
export function Bench({ model, id = model, alt, className = '', dots = true, slider = true, first, ...rest }: Props) {
  const { from = 'Together', to = 'Apart', does = 'Take the model apart', width = 1200, height = 900 } = rest
  const view = Object.fromEntries(VIEW.filter((k) => rest[k] !== undefined).map((k) => [`data-${k}`, rest[k]]))
  const still = `assets/images/bench/${model}${rest.face ? `-${rest.face}` : ''}.webp`
  return (
    <div className={`bench ${className}`} id={id} data-model={model} {...view}>
      <img
        className="bench-still"
        src={publicUrl(still)}
        alt={alt}
        width={width}
        height={height}
        fetchPriority={first ? 'high' : undefined}
        loading={first ? undefined : 'lazy'}
        decoding="async"
      />
      <canvas className="bench-view" aria-hidden="true" />
      {dots && <div className="bench-dots" aria-hidden="true" />}
      {slider && (
        <label className="bench-way">
          <span>{from}</span>
          <input type="range" min="0" max="100" defaultValue={rest.way === 'none' ? 0 : 100} aria-label={does} />
          <span>{to}</span>
        </label>
      )}
    </div>
  )
}
