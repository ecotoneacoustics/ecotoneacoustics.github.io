import { publicUrl } from '@/lib/asset-url'
import { srcSet } from '@/lib/src-set'

/** square photos for one of the two moving columns. They are there twice, so that the movement never ends */
export function PhotoColumn({ names }: { names: string[] }) {
  return (
    <ul>
      {names.map((name) => {
        const file = `assets/images/projects/${name}-sq`
        return (
          <li key={name}>
            <img
              src={publicUrl(`${file}-s.webp`)}
              srcSet={srcSet({ 480: `${file}-s.webp`, 800: `${file}-m.webp` })}
              sizes="(max-width: 900px) 46vw, 17vw"
              alt=""
              width={480}
              height={480}
              loading="lazy"
              decoding="async"
            />
          </li>
        )
      })}
    </ul>
  )
}
