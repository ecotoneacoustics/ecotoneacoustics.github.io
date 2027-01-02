/* The numbers of the film. The page moves them (GSAP, src/features/film), the picture is drawn from them (stage.ts). */

/** every number the picture knows, as it is in the empty space */
const EMPTY = {
  t: 0,
  reel: 1,
  floor: 0,
  stage: 0,
  walls: 0,
  panels: 0,
  tiers: 0,
  seats: 0,
  shellCeiling: 0,
  fins: 0,
  doors: 0,
  open: 0,
  finLight: 0,
  house: 0,
  wallLamps: 0,
  ceilLamps: 0,
  stageLamps: 0,
  ceilFront: 0,
  draw: 0,
  lines: 0.0,
  fx: 14,
  fy: 2,
  fz: -6,
  fr: 100,
  outside: 1,
  spot: 0,
  sxx: 14,
  syy: 4,
  szz: -10,
  spotSize: 5,
  hallOn: 1,
  passage: 0,
  theatre: 0,
  ways: 0,
  office: 0,
  classroom: 0,
  passLamps: 0,
  theatreLamps: 0,
  officeLamps: 0,
  classLamps: 0, // the passage and the rooms (scene/rooms.ts): is it there, and its lamps
  layers: 0,
  divide: 0, // a wall panel of the home theatre taken apart, the movable wall of the office
  bay: 0,
  lid: 0,
  slits: 0, // components taken apart in their stories: a wall panel of the hall, the ceiling of the home theatre, the slatted wall of the office
  strip: 0,
  shell: 0, // finish taken away, bare concrete
  sound: 0,
  reach: 0,
  calm: 0,
  echoes: 1,
  paths: 0,
  place: 0,
  g1: 1,
  g2: 1,
  g3: 1,
  gap: 1, // sound: how visible, metres travelled, through a bare (0) or finished (1) room, how much comes back, thin lines, 0 the hall or 1 the home theatre, groups of loudspeakers, distance of the fronts (scene/acoustics.ts)
  peel: 0,
  hang: 0,
  disc: 0,
  pull: 0,
  soak: 0, // the same for the floors, a felt baffle of the office, a round panel and a wall panel of the classroom. soak: sound on its way through a wall panel (scene/soak.ts)
  near: 0,
  nearOf: 0,
  part: -1,
  deep: 0,
  legend: 0,
  turn: 0,
  hx: 0,
  hy: 0,
  hz: 0,
  hsx: 1,
  hsy: 1,
  hsz: 1,
  held: 0, // a component that is looked at (features/film/legend.ts): how far the camera is with it, which beat, which part of it (-1 = all of it), how far its inside is open. legend: the small numbers on the whole room are there. turn: counts on whenever something of this changes. hx to held: the box around the component, its middle and half its size, and how dark everything outside is
  dots: 1,
  run: 1,
  low: 1,
  row: 1,
  screen: 1,
  seam: 0, // lamps that come on one after the other: in the passage the points of light, the long lines and those near the floor, in the mini theatre the lines behind the panels and the picture. seam: light in the joint of the double door
  split: 1,
  B: null, // the line between two halves (part of the width), and the numbers that are different in the second half
  model: 0,
  dive: 0,
  into: 1,
  table: 0,
  names: 0,
  cutaway: 0, // the model of all rooms between two reels (scene/model.ts): is it drawn, the way from it (0) into a room (1), which room, the ground, the names of the rooms, the near walls of the hall taken away
  lit0: 1,
  lit1: 1,
  lit2: 1,
  lit3: 1, // the light on auditorium, office, classroom, mini theatre
  roof1: 1,
  roof2: 1,
  roof3: 1,
  up0: 0,
  up1: 0,
  up2: 0,
  up3: 0, // the ceilings of home theatre, office and classroom, and how far the ceilings hover above their rooms
  planGrid: 0,
  planWalls: 0,
  planCeiling: 0,
  planSeats: 0,
  planFine: 0,
  planLight: 0, // the blueprint of the opening, moved by its own timeline below
}

type Numbers = { [K in keyof typeof EMPTY]: number }

/** the numbers that are different in the second half, while two halves of the picture are compared */
export type Half = Partial<Numbers>

export interface FilmState extends Omit<Numbers, 'B'> {
  B: Half | null
}

export const createFilmState = (more?: Partial<FilmState>): FilmState => ({ ...EMPTY, ...more }) as FilmState

/** the numbers of the picture on the screen right now */
export const filmStore: { state: FilmState } = { state: createFilmState() }

/** what decides whether there is something new to draw */
export const signature = (s: FilmState): string =>
  [
    s.t,
    s.reel,
    s.split,
    s.draw,
    s.planGrid + s.planWalls + s.planCeiling + s.planSeats + s.planFine + s.planLight,
    s.dive,
    s.model,
    s.house,
    s.lit0,
    s.lit1,
    s.lit2,
    s.lit3,
    s.up0,
    s.up1,
    s.up2,
    s.up3,
    s.roof1,
    s.roof2,
    s.roof3,
    s.cutaway,
    s.table,
    s.near,
    s.nearOf,
    s.part,
    s.legend,
    s.turn,
    s.screen + s.row + s.passLamps,
    s.sound > 0.002 ? 1 : 0,
    s.peel + s.bay + s.layers + s.lid + s.slits + s.hang + s.disc + s.pull,
  ].join()
