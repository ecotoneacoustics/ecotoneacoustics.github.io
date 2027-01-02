/** The 3D picture. It stands still behind the page: reels let it show, pages cover it */
export function FilmPicture() {
  return (
    <div className="hall" aria-hidden="true">
      <canvas id="scene" />
      <div className="veil-opening">
        <div className="shade shade-top" />
        <div className="shade shade-left" />
        <div className="shade shade-right" />
        <div className="shade shade-foot" />
        <div className="shade shade-corner" />
        <div className="shade shade-halves" />
      </div>
      <div className="veil-office">
        <div className="shade shade-top" />
        <div className="shade shade-left" />
        <div className="shade shade-right" />
        <div className="shade shade-foot" />
        <div className="shade shade-corner" />
      </div>
      <div className="veil-classroom">
        <div className="shade shade-top" />
        <div className="shade shade-left" />
        <div className="shade shade-right" />
        <div className="shade shade-foot" />
        <div className="shade shade-corner" />
      </div>
      <div className="veil-theatre">
        <div className="shade shade-top" />
        <div className="shade shade-left" />
        <div className="shade shade-right" />
        <div className="shade shade-foot" />
        <div className="shade shade-corner" />
      </div>
      <div className="told">
        <div className="told-left" />
        <svg>
          <polyline className="told-under" />
          <polyline />
          {/* one line for each component of a scene, and the dark below it */}
          <g className="told-scene">
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <polyline className="told-under" />
                <polyline />
              </g>
            ))}
          </g>
        </svg>
        <i className="told-end" />
        <b className="told-number">1</b>
        <b className="told-number">2</b>
        <b className="told-number">3</b>
      </div>
    </div>
  )
}
