import { Bench } from '@/components/bench/bench'
import { BenchFaces } from '@/components/bench/bench-faces'
import { BenchParts } from '@/components/bench/bench-parts'
import { ButtonLink } from '@/components/ui/button-link'
import { SectionHead } from '@/components/ui/section-head'

/** A wall of panels that comes apart */
export function ProjectsBehind() {
  return (
    <section className="mist p-behind" data-tone="mist">
      <div className="py-room pl-side stacked:pr-side stacked:pb-5 grid justify-items-start gap-6.5">
        <SectionHead
          eyebrow="Construction"
          title="What a picture does not&nbsp;show."
          lead="Behind a wall of panels stand battens, wool and fleece. Pull the wall apart, or give it another&nbsp;face."
          leadIn
        />
        <BenchFaces of="behind" face="fabric" /> <BenchParts model="panel" of="behind" face="fabric" />{' '}
        <ButtonLink href="/services/#panelling">More about panelling</ButtonLink>
      </div>
      <Bench
        model="panel"
        id="behind"
        face="fabric"
        className="stacked:mx-0 stacked:h-[92vw] h-[min(56vw,88vh)]"
        span=".3 .62"
        from="As you see it"
        to="What is behind it"
        does="Take the wall apart"
        alt="A wall with fabric panels taken apart: wall, battens, mineral wool, black fleece and panels"
      />
    </section>
  )
}
