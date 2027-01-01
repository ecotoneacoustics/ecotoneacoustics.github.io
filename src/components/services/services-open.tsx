import { SectionHead } from '@/components/ui/section-head'
import { ServiceIndex } from '@/components/services/service-index'
import { publicUrl } from '@/lib/asset-url'
import { srcSet } from '@/lib/src-set'

export function ServicesOpen() {
  return (
    <section
      className="paper min-h-least small:min-h-0 small:grid-cols-[1fr] grid grid-cols-[5fr_7fr]"
      data-tone="light"
    >
      <div className="pl-side small:content-start small:gap-13 small:px-side small:pt-28 small:pb-10 grid content-between gap-[clamp(56px,10vh,120px)] pt-[clamp(112px,14.5vh,146px)] pr-[clamp(24px,4vw,76px)] pb-[clamp(30px,4.4vh,56px)]">
        <SectionHead
          level={1}
          eyebrow="Services"
          title="Ceilings, walls, insulation and&nbsp;floors."
          lead="Everything that stands between the bare shell and a finished room. Take one trade from us, or all of&nbsp;them."
        />
        <ol className="sv-index">
          <ServiceIndex />
        </ol>
      </div>
      <div className="sv-open-pic">
        <img
          src={publicUrl('assets/images/projects/crimson-1.webp')}
          srcSet={srcSet({
            1280: 'assets/images/projects/crimson-1-m.webp',
            2000: 'assets/images/projects/crimson-1.webp',
          })}
          sizes="(max-width: 900px) 100vw, 58vw"
          alt="Home theatre with red wall panels between lines of light, a dark tiled ceiling and four leather armchairs on a raised step"
          width={2000}
          height={2000}
          fetchPriority="high"
          decoding="async"
        />
      </div>
    </section>
  )
}
