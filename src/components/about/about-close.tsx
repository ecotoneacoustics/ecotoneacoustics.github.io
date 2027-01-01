import { ButtonLink } from '@/components/ui/button-link'
import { SectionHead } from '@/components/ui/section-head'
import { publicUrl } from '@/lib/asset-url'
import { srcSet } from '@/lib/src-set'

export function AboutClose() {
  return (
    <section className="slate py-room a-close" data-tone="dark">
      <div className="a-close-pic">
        <img
          src={publicUrl('assets/images/services/scene/photo-deco.webp')}
          srcSet={srcSet({
            1100: 'assets/images/services/scene/photo-deco-m.webp',
            2000: 'assets/images/services/scene/photo-deco.webp',
          })}
          sizes="100vw"
          alt="Cinema with rows of tan leather seats, lit panels in brass and black along the wall and a crystal light under a patterned ceiling"
          width={2000}
          height={1125}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="wrap">
        <SectionHead
          eyebrow="Your project"
          title="Tell us about your&nbsp;room."
          lead="What is it for, how large is it, and when do you want to&nbsp;open?"
        />
        <div className="actions">
          <ButtonLink href="/contact/" look="prime" arrow>
            Contact us
          </ButtonLink>
          <ButtonLink href="/projects/" look="line">
            See our projects
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
