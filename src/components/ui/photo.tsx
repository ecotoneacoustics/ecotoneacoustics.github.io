import { getPhotoBook } from '@/services/photos'
import { publicUrl } from '@/lib/asset-url'
import { srcSet } from '@/lib/src-set'

interface Props {
  /** name in assets/images/projects */
  name: string
  alt?: string
  /** how wide it is on the page */
  sizes?: string
  /** the first picture of a page: it is fetched before everything else */
  first?: boolean
}

/** A photo of a project, in three sizes */
export async function Photo({ name, alt = '', sizes = '100vw', first }: Props) {
  const book = await getPhotoBook()
  const [width, height] = book.sizes[name]
  const focus = book.focus[name]
  const file = `assets/images/projects/${name}`
  const files: Record<number, string> = { 760: `${file}-s.webp`, [width]: `${file}.webp` }
  if (width > 1280) files[1280] = `${file}-m.webp`
  return (
    <img
      src={publicUrl(`${file}.webp`)}
      srcSet={srcSet(files)}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      style={focus ? { objectPosition: focus } : undefined}
      fetchPriority={first ? 'high' : undefined}
      loading={first ? undefined : 'lazy'}
      decoding="async"
    />
  )
}
