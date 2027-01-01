import { ButtonLink } from '@/components/ui/button-link'
import { SectionHead } from '@/components/ui/section-head'
import { publicUrl } from '@/lib/asset-url'

/** For an address that does not exist */
export function LostPage() {
  return (
    <section className="slate bg-hall grid min-h-[100svh] items-end overflow-hidden" data-tone="dark">
      <img
        className="phone:w-full phone:opacity-55 absolute inset-y-0 right-0 h-full w-[62%] object-cover"
        src={publicUrl('assets/images/bench/portal-closed.webp')}
        alt=""
        width={1200}
        height={1500}
        decoding="async"
      />
      <div className="wrap relative grid gap-6 pt-35 pb-[clamp(40px,6vw,90px)]">
        <SectionHead
          level={1}
          eyebrow="Page not found"
          title="There is no room behind this&nbsp;door."
          lead="The page you are looking for does not exist, or it has moved."
        />
        <div className="actions">
          <ButtonLink href="/">
            <span>Go to the home page</span>
          </ButtonLink>
          <ButtonLink href="/projects/" look="line">
            See our projects
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
