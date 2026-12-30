/* Look of the blueprint in the opening, for every visitor.
   Tune it on the page with the small settings button, press "Save for everyone" and put the downloaded file here in place of this one.
   100 always means "as designed". */
self.ECO_BLUEPRINT = {
  button: true,             // false hides the settings button from visitors; it still opens with ?tune at the end of the address

  // visibility: all lines, main structure, construction lines (%)
  visible: true,
  opacity: 100,
  mainOpacity: 100,
  secondaryOpacity: 100,

  // lines: thickness in pixels, soft light around the lines (%), ivory in the head of a light trail (%)
  thickness: 1.1,
  mainColor: '#EBA863',
  secondaryColor: '#BC9E7E',
  glow: 100,
  highlight: 100,

  // movement: speeds and brightness in %, trails at the same time, their length in metres of the hall
  trails: true,
  speed: 100,
  count: 9,
  length: 9,
  brightness: 100,
  drawSpeed: 100,
  pointer: true,
  drift: true,

  // parts of the hall (%)
  ceiling: 100,
  seating: 100,
  stage: 100,
  walls: 100,
  stairs: 100,
  grid: 100,

  // place in the picture: right and up in % of the picture, size and strength of the perspective in %
  x: 0,
  y: 0,
  scale: 100,
  depth: 100
}
