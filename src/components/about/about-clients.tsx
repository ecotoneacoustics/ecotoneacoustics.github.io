import { ReadMore } from '@/components/ui/read-more'
import { SectionHead } from '@/components/ui/section-head'
import { publicUrl } from '@/lib/asset-url'
import { srcSet } from '@/lib/src-set'

/** The clients whose logos hang in the picture, in the order of the frames: public/assets/images/about/clients*.webp */
const CLIENTS = [
  'Gujarat Police',
  'Connplex Cinemas',
  'Coconut Cinema',
  'Suraj Cineplex',
  '7 Star Cinema',
  'Time Cinema',
  'Apple Multiplex',
  'A World Multiplex',
]
const framed = `${CLIENTS.slice(0, -1).join(', ')} and ${CLIENTS.at(-1)}`

/** The logos of our clients in a gallery. Their lamps go on when the wall is seen (features/about/gallery-wall) */
export function AboutClients() {
  return (
    <section className="a-wall" id="clients" data-tone="dark" aria-labelledby="wall-title">
      <div className="a-wall-stay">
        <picture className="a-wall-pic">
          <source
            media="(max-aspect-ratio: 9/10)"
            srcSet={srcSet({
              720: 'assets/images/about/clients-tall-m.webp',
              1080: 'assets/images/about/clients-tall.webp',
            })}
            sizes="100vw"
            width={1080}
            height={2106}
          />
          <img
            src={publicUrl('assets/images/about/clients.webp')}
            srcSet={srcSet({ 1400: 'assets/images/about/clients-m.webp', 2400: 'assets/images/about/clients.webp' })}
            sizes="100vw"
            alt={`Room with walls of walnut. Eight golden frames hang in it, each below its own brass lamp, with the logo of one client in each: ${framed}. A bench stands in front of them`}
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
            eyebrow="Our clients"
            title={
              <>
                The clients behind
                <br />
                the rooms we build.
              </>
            }
          />
          <ReadMore id="clients-text" fades>
            Cinemas, multiplexes and public institutions that have trusted us with their rooms. From Connplex Cinemas
            and Coconut Cinema to Gujarat Police, every frame holds a client we have worked&nbsp;for.
          </ReadMore>
        </div>
      </div>
    </section>
  )
}
