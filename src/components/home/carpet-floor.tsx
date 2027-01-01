import { ButtonLink } from '@/components/ui/button-link'
import { SectionHead } from '@/components/ui/section-head'
import { publicUrl } from '@/lib/asset-url'
import { getLanding } from '@/services/company'

/** A carpet over the whole floor. The buttons roll out another one (features/home/carpet-section) */
export async function CarpetFloor() {
  const { carpets } = await getLanding()
  const [first] = carpets

  return (
    <section className="carpet slate" id="carpet" data-tone="dark">
      <div className="carpet-stay">
        <div className="carpet-floor">
          <picture data-room={publicUrl('assets/images/carpets/floor/')}>
            <source
              media="(max-aspect-ratio: 1/1)"
              srcSet={publicUrl(`assets/images/carpets/floor/${first.look}-tall.webp`)}
            />
            <img
              src={publicUrl(`assets/images/carpets/floor/${first.look}-wide.webp`)}
              alt={first.alt}
              width={2240}
              height={1260}
              loading="lazy"
              decoding="async"
            />
          </picture>
        </div>
        <div className="wrap upright:pt-[clamp(84px,11vh,120px)] pointer-events-none absolute inset-x-0 top-0 z-2 pt-[clamp(104px,13.5vh,148px)]">
          <SectionHead
            eyebrow="Carpet"
            title="Quiet starts at your&nbsp;feet."
            lead="Choose a design and see it rolled out across the whole&nbsp;floor."
          />
        </div>
        <div className="wrap carpet-bar">
          <div className="carpet-names" role="group" aria-label="Carpet designs">
            {carpets.map(({ look, name, alt }) => (
              <button key={look} type="button" aria-pressed="false" data-look={look} data-alt={alt}>
                <i style={{ backgroundImage: `url(${publicUrl(`assets/images/carpets/swatch/${look}.webp`)})` }} />
                <span>{name}</span>
              </button>
            ))}
          </div>
          <ButtonLink href="/products/#carpets">
            <span>See all carpets</span>
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
