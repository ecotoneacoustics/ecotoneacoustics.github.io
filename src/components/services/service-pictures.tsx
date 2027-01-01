import { publicUrl } from '@/lib/asset-url'
import { srcSet } from '@/lib/src-set'
import { getPhotoBook } from '@/services/photos'
import type { Service } from '@/types/content'

interface SceneProps {
  service: Service
  sizes?: string
  /** other words than those of the service, or none */
  alt?: string
  first?: boolean
}

/** the wide picture of a service */
export async function ServiceScene({ service, sizes = '100vw', alt = service.alt, first }: SceneProps) {
  const name = service.scene ?? service.id
  const [width, height] = (await getPhotoBook()).scenes[name]
  const file = `assets/images/services/scene/${name}`
  return (
    <img
      src={publicUrl(`${file}.webp`)}
      srcSet={srcSet({ 1100: `${file}-m.webp`, [width]: `${file}.webp` })}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      fetchPriority={first ? 'high' : undefined}
      loading={first ? undefined : 'lazy'}
      decoding="async"
    />
  )
}

/** the smaller picture on its card */
export const ServiceCard = ({ service }: { service: Service }) => (
  <img
    src={publicUrl(`assets/images/services/card/${service.pic ?? service.id}.webp`)}
    alt=""
    width={880}
    height={620}
    loading="lazy"
    decoding="async"
  />
)
