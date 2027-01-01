import { SectionHead } from '@/components/ui/section-head'
import { publicUrl } from '@/lib/asset-url'

/** One corner of a room, from the bare walls to the finished surface */
export function AboutSteps() {
  return (
    <section className="mist py-room a-way" data-tone="mist">
      <div className="wrap">
        <SectionHead
          side
          eyebrow="Construction"
          title="How a room comes&nbsp;together."
          lead="What you see at the end is only the last layer. This is one corner, from the bare walls to the finished&nbsp;surface."
          leadIn
        />
        <ol className="a-steps">
          <li data-in="">
            <img
              src={publicUrl('assets/images/bench/way-1.webp')}
              alt="Bare corner of a room in concrete"
              width={900}
              height={720}
              loading="lazy"
              decoding="async"
            />
            <h3>The bare room</h3>
            <p>Walls and slab, as the masons leave&nbsp;them.</p>
          </li>
          <li data-in="">
            <img
              src={publicUrl('assets/images/bench/way-2.webp')}
              alt="The same corner with steel studs, battens and wool"
              width={900}
              height={720}
              loading="lazy"
              decoding="async"
            />
            <h3>Frame and wool</h3>
            <p>Steel studs and battens, with insulation between&nbsp;them.</p>
          </li>
          <li data-in="">
            <img
              src={publicUrl('assets/images/bench/way-3.webp')}
              alt="The same corner with boards on the walls and the floor laid"
              width={900}
              height={720}
              loading="lazy"
              decoding="async"
            />
            <h3>Boards and floor</h3>
            <p>The walls are closed, the joints filled, the floor&nbsp;laid.</p>
          </li>
          <li data-in="">
            <img
              src={publicUrl('assets/images/bench/way-4.webp')}
              alt="The finished corner with slats, fabric panels, baffles and a sofa"
              width={900}
              height={720}
              loading="lazy"
              decoding="async"
            />
            <h3>The finish</h3>
            <p>Slats, panels and baffles. Now the room looks and sounds the way it&nbsp;should.</p>
          </li>
        </ol>
      </div>
    </section>
  )
}
