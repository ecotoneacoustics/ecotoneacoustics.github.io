import { publicUrl } from '@/lib/asset-url'

/** the picture that stands in a chapter of the film when the film cannot play */
export function Still({ name, alt }: { name: string; alt: string }) {
  return (
    <img
      className="still"
      src={publicUrl(`assets/images/stills/${name}.webp`)}
      alt={alt}
      width={1600}
      height={900}
      decoding="async"
      loading="lazy"
    />
  )
}
