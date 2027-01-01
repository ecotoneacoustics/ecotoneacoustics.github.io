import { PageLink } from '@/components/ui/page-link'
import { publicUrl } from '@/lib/asset-url'
import { getLanding } from '@/services/company'
import { ButtonLink } from '@/components/ui/button-link'
import { Icon } from '@/components/ui/icon'
import { SectionHead } from '@/components/ui/section-head'
import { arrowLeft, arrowRight } from '@/icons/paths'

/** Materials in a row that one pulls along (features/home/photo-strip) */
export async function MaterialStrip() {
  const { materials } = await getLanding()

  return (
    <section className="materials py-room paper" id="materials" data-tone="light">
      <div className="wrap">
        <SectionHead side eyebrow="Materials" title="The surfaces behind the&nbsp;sound.">
          <div className="strip-way">
            <span className="strip-count" aria-hidden="true">
              1 / {materials.length}
            </span>
            <button type="button" className="button line square" aria-label="Previous material">
              <Icon drawing={arrowLeft} />
            </button>
            <button type="button" className="button line square" aria-label="Next material">
              <Icon drawing={arrowRight} />
            </button>
          </div>
        </SectionHead>
      </div>
      <div className="strip-frame">
        <div className="strip" tabIndex={0} role="group" aria-label="Materials. Use the arrow keys to move along.">
          <ul>
            {materials.map(({ product, picture, alt, name, text }) => (
              <li key={product}>
                <PageLink href={`/products/#${product}`}>
                  <div className="bg-plate phone:h-[96vw] h-[clamp(360px,min(64vh,46vw),860px)] overflow-hidden">
                    <img
                      src={publicUrl(`assets/images/materials/${picture}.webp`)}
                      alt={alt}
                      width={1000}
                      height={1300}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />
                  </div>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </PageLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="wrap flex items-center justify-between gap-10 pt-[clamp(26px,3vw,48px)]">
          <p className="strip-line" aria-hidden="true">
            <i />
          </p>
          <ButtonLink href="/products/">All products</ButtonLink>
        </div>
      </div>
    </section>
  )
}
