import { publicUrl } from '@/lib/asset-url'
import { srcSet } from '@/lib/src-set'
import { getLanding } from '@/services/company'

/** one room in several finishes, side by side: pictures taken on the VR page, and the lines between them */
export async function RoomSlices() {
  const { rooms } = await getLanding()
  return (
    <>
      {rooms.map((alt, i) => {
        const file = `assets/images/vr/cut-${i + 1}`
        return (
          <img
            key={file}
            src={publicUrl(`${file}.webp`)}
            srcSet={srcSet({ 960: `${file}-m.webp`, 1920: `${file}.webp` })}
            sizes="100vw"
            alt={alt}
            width={1920}
            height={1080}
            loading="lazy"
            decoding="async"
          />
        )
      })}
      {rooms.slice(1).map((alt) => (
        <i key={alt} aria-hidden="true" />
      ))}
    </>
  )
}
