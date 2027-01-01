import { ButtonLink } from '@/components/ui/button-link'
import { RoomSlices } from '@/components/home/room-slices'
import { SectionHead } from '@/components/ui/section-head'

/** One room in several finishes, side by side (features/home/room-slices) */
export function VrTeaser() {
  return (
    <section className="cut slate" id="vr" data-tone="dark">
      <div className="cut-room">
        <RoomSlices />
      </div>
      <div className="wrap gap-x-gap pb-room upright:grid-cols-[1fr] relative mt-[clamp(-90px,-5vw,-20px)] grid grid-cols-[7fr_5fr] items-end gap-y-6.5">
        <SectionHead
          twoLines
          eyebrow="VR Visualisation"
          title={
            <>
              Stand in your&nbsp;room
              <br />
              before it&nbsp;exists.
            </>
          }
        />
        <div className="cut-side">
          <p className="lead">
            Change every surface in 3D, or point your camera at your own room and see our materials&nbsp;there.
          </p>
          <div className="actions">
            <ButtonLink href="/vr-visualisation/" look="prime" arrow>
              Explore VR Visualisation
            </ButtonLink>
            <ButtonLink href="/contact/" look="line">
              Contact Us
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
