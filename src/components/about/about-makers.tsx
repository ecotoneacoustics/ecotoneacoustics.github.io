import { ReadMore } from '@/components/ui/read-more'
import { SectionHead } from '@/components/ui/section-head'
import { publicUrl } from '@/lib/asset-url'
import { srcSet } from '@/lib/src-set'
import { getMakers } from '@/services/products'

/** The logos of the makers in a gallery. Their lamps go on when the wall is seen (features/about/gallery-wall) */
export async function AboutMakers() {
  const names = (await getMakers()).map((m) => m.name)
  const framed = `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`

  return (
    <section className="a-wall" id="makers" data-tone="dark" aria-labelledby="wall-title">
      <div className="a-wall-stay">
        <picture className="a-wall-pic">
          <source
            media="(max-aspect-ratio: 9/10)"
            srcSet={srcSet({
              720: 'assets/images/about/gallery-tall-m.webp',
              1080: 'assets/images/about/gallery-tall.webp',
            })}
            sizes="100vw"
            width={1080}
            height={2106}
          />
          <img
            src={publicUrl('assets/images/about/gallery.webp')}
            srcSet={srcSet({ 1400: 'assets/images/about/gallery-m.webp', 2400: 'assets/images/about/gallery.webp' })}
            sizes="100vw"
            alt={`Room with walls of walnut. Eight golden frames hang in it, each below its own brass lamp, with one logo in each: ${framed}. A bench stands in front of them`}
            width={2400}
            height={1440}
            loading="lazy"
            decoding="async"
          />
        </picture>
        <div className="wrap a-wall-text">
          <SectionHead
            lines={false}
            id="wall-title"
            twoLines
            eyebrow="Materials and partners"
            title={
              <>
                The makers behind
                <br />
                the rooms we build.
              </>
            }
          />
          <ReadMore id="makers-text" fades>
            Makers whose boards, wool, panels and floors we build with. For USG Boral, Anutone, U.P. Twiga, Rockwool
            (India) and Everest we are channel partners in&nbsp;Gujarat.
          </ReadMore>
        </div>
      </div>
    </section>
  )
}
