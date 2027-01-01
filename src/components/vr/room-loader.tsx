import { ROOMS } from '@/engine/vr/room-list'

/** writes the name of the room from the address, before the first picture of the page */
function nameScript(): string {
  const names = Object.fromEntries(Object.entries(ROOMS).map(([id, room]) => [id, room.title]))
  return `(n=>{document.currentScript.previousElementSibling.textContent=n[new URLSearchParams(location.search).get('room')]||n.own})(${JSON.stringify(names)})`
}

/** in front of the page until the room is there, see features/vr/room-builder.ts */
export function RoomLoader() {
  return (
    <div className="vr-load" role="status">
      <p>
        <span>Preparing the room</span>
        <strong dangerouslySetInnerHTML={{ __html: '' }} suppressHydrationWarning />
        <script dangerouslySetInnerHTML={{ __html: nameScript() }} />
      </p>
      <i>
        <b></b>
      </i>
    </div>
  )
}
