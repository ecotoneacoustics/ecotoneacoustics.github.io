import { Arrow } from '@/components/ui/arrow'
import { PageLink } from '@/components/ui/page-link'
import { publicUrl } from '@/lib/asset-url'
import { getLanding } from '@/services/company'
import { ButtonLink } from '@/components/ui/button-link'
import { SectionHead } from '@/components/ui/section-head'

/** The services in large letters, each with a strip of its picture */
export async function WhatWeDo() {
  const { offers } = await getLanding()

  return (
    <section className="services py-room paper" id="services" data-tone="light">
      <div className="wrap">
        <SectionHead side eyebrow="What we do" title="For a single wall, or for a whole&nbsp;building.">
          <ButtonLink href="/services/">All services</ButtonLink>
        </SectionHead>
        <ul className="offer">
          {offers.map(({ service, name }) => (
            <li key={service}>
              <PageLink href={`/services/#${service}`}>
                <span>{name}</span>
                <Arrow />
                <i>
                  <img
                    src={publicUrl(`assets/images/services/row/${service}.webp`)}
                    alt=""
                    width={960}
                    height={320}
                    loading="lazy"
                    decoding="async"
                  />
                </i>
              </PageLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
