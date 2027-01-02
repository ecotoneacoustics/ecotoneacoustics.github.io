/* The components of the rooms, and the clocks of the reels: 1 auditorium, 2 office, 3 classroom, 4 mini theatre.
   Every room is told in two scenes (SCENES), one after the other, by scrolling alone. In a scene the camera stands where one sees two or three components at once. Each of them has its name and one line of words at the left,
   and a thin line leads from there to the component. Pressed, the camera goes to this one component and its words open (features/film/legend.ts).

   A component: id, reel = its room
     eye, to, fov   where the camera stands and what it looks at (metres). The words stand on the left, so the picture is moved to the right by itself
     point          where the thin line from the words ends (else it is "to"), spot = the same while one sees the whole scene
     box            the component: everything outside this box gets darker. dim = how much of that (0 to 1)
     num            numbers of the picture while it is told (features/film/reels), for example the lamps
     tall           other values for upright screens
   inside: what opens when somebody wants to know more. num = numbers of the picture then, parts = one for each line of the list:
     eye, to, fov, tall   where the camera goes; without them it stays where the part before it was
     box (of inside)   the piece that opens: everything around it gets darker
     mark   where the small number stands, num = numbers of the picture that are different for this part
   A scene: tell = its components from top to bottom, span = from when to when it is there. Only the hall has that, it is scrolled; in the rooms each turn of the wheel leads to the next scene (features/film/film-page.ts).
   A note of the walk (walk: true, from and to in walk time) belongs to the clock, like the movable wall of the office.
   The words are in src/components/home (Story, Focus), the drawing on the page is in features/film/annotation.ts, what moves in the building is in features/film/reels/. */

import type { Point } from '@/engine/types'

interface Lens {
  /** where the small number stands */
  mark?: Point
  eye?: Point
  to?: Point
  fov?: number
  sx?: number
  sy?: number
}
interface Part extends Lens {
  num?: Record<string, number>
  tall?: Lens
  view?: { wide: number[]; tall: number[] } | null
}
/** a component, a scene of several components, or a note of the walk */
export interface Beat extends Lens {
  id: string
  reel: number
  point?: Point
  spot?: Point
  box?: Point[]
  dim?: number
  num?: Record<string, number>
  tall?: any
  inside?: { num?: Record<string, number>; box?: Point[]; parts: Part[] }
  tell?: string[]
  span?: [from: number, to: number]
  walk?: boolean
  from?: number
  to?: any
  /** filled in below: its number, its camera, and for a note of the walk the time in which its words are there */
  i?: any
  view?: { wide: number[]; tall: number[] } | null
  first?: any
  last?: any
}

const P = (s, y, h): Point => [28.36 + s, h, -8.58 - y],
  T = (x, y, z): Point => [44.66 + x, z - 0.3, -11.48 - y],
  O = (x, y, z): Point => [53.38 + y, z - 0.3, -28.08 + x],
  C = (x, y, z): Point => [75.375 - x, z - 0.3, -19.3 + y]
export const PLACES = { passage: P, theatre: T, office: O, classroom: C }
const box = (a: Point, b: Point): Point[] => [
  [0, 1, 2].map((i) => (a[i] + b[i]) / 2) as Point,
  [0, 1, 2].map((i) => Math.abs(a[i] - b[i]) / 2) as Point,
]
const ARRAY = box([5.1, 4.9, -10.1], [6.2, 7.1, -9]),
  CEILING = box([-3, 5.6, -13], [28, 12, 9]),
  WALL = box([27.2, 0, -7.4], [28.2, 12, 9]),
  ROWS = box([-2, 0, -6.5], [27.4, 6.2, 9])
const T_WALL = box(T(3.1, 7.9, -0.1), T(3.4, 0, 3)),
  T_CEILING = box(T(-2.4, 7, 2.6), T(2.4, 0.6, 3.2)),
  T_SEATS = box(T(-2.6, 5.4, -0.1), T(2.6, 0.6, 1.45))
const O_GLASS = box(O(-0.2, 7.2, 0), O(5.4, 9.7, 3)),
  O_CEILING = box(O(0.3, 0.2, 2.85), O(10.6, 7.3, 3.5)),
  O_FELT = box(O(10.7, 0.3, 0.1), O(11.1, 7.5, 2.9)),
  O_SLATS = box(O(5.1, 7.3, 0.2), O(11, 7.6, 3))
const C_DISCS = box(C(0.8, 1.2, 3.1), C(10, 9.4, 3.7)),
  C_FELT = box(C(-0.2, 0.2, 0.7), C(0.15, 9.6, 3)),
  C_FLOOR = box(C(0, 0, -0.1), C(10.4, 10.6, 0.06)),
  C_SLATS = box(C(0.2, 10.4, 0), C(10.4, 10.7, 3.6))
const PARTS: Beat[] = [
  // ---- the hall. The sound starts at the loudspeakers and is on its way while the other parts are told
  {
    id: 'hall-speakers',
    reel: 1,
    eye: [9.6, 3.9, -3.4],
    to: [6.2, 5.3, -9.2],
    fov: 46,
    point: [5.75, 6.0, -9.3],
    box: ARRAY,
    dim: 0.75,
    num: {
      house: 0.46,
      wallLamps: 0.72,
      ceilLamps: 0.72,
      stageLamps: 0.8,
      spot: 1.5,
      sxx: 6.0,
      syy: 4.5,
      szz: -6.7,
      spotSize: 2.4,
      sound: 1,
      reach: 4,
      gap: 0.3,
      calm: 1,
      echoes: 0,
      paths: 0,
      g1: 1,
      g2: 0,
      g3: 0,
    },
    inside: {
      num: {
        hold: 0.4,
        spot: 1.5,
        sxx: 6.0,
        syy: 4.5,
        szz: -6.7,
        spotSize: 2.4,
        sound: 1,
        reach: 3.4,
        gap: 0.3,
        calm: 1,
        echoes: 0,
        paths: 0,
        g1: 1,
        g2: 0,
        g3: 0,
      },
      parts: [
        { eye: [7.7, 5.5, -7.0], to: [5.7, 5.95, -9.5], fov: 42, mark: [5.86, 5.6, -9.26] },
        {
          eye: [8.3, 6.7, -10.4],
          to: [15.8, 2.3, 0.4],
          fov: 60,
          mark: [13.6, 3.25, 2.6],
          num: { hold: 0, spot: 0, gap: 1, reach: 38, paths: 1, g2: 1 },
          tall: { to: [13.2, 2.6, 0.4] },
        },
        {
          eye: [20.6, 5.9, 4.7],
          to: [11.2, 4.6, -9],
          fov: 60,
          mark: [7.34, 7.3, -7.07],
          num: { hold: 0, spot: 0, gap: 1, reach: 90, paths: 0.8, g2: 1, g3: 1, echoes: 1 },
        },
      ],
    },
  },
  {
    id: 'hall-ceiling',
    reel: 1,
    eye: [8.5, 2.6, -9.0],
    to: [15.5, 7.2, -1.5],
    fov: 56,
    point: [14.6, 7.0, -2.6],
    tall: { spot: [9, 7, -4] },
    box: CEILING,
    num: {
      house: 0.34,
      wallLamps: 0.72,
      ceilLamps: 1,
      stageLamps: 0.8,
      sound: 0.7,
      reach: 90,
      gap: 1,
      calm: 1,
      echoes: 1,
      paths: 0,
      g1: 1,
      g2: 1,
      g3: 0,
    },
    inside: {
      num: {
        hold: 0.5,
        house: 0.34,
        ceilLamps: 1,
        sound: 0,
        reach: 90,
        gap: 1,
        calm: 1,
        echoes: 0,
        paths: 0,
        g1: 1,
        g2: 0.4,
        g3: 0,
        open: 0,
        finLight: 0,
      },
      parts: [
        {
          eye: [10.2, 3.6, -7.0],
          to: [16.0, 7.1, -1.4],
          fov: 58,
          mark: [14.6, 7.0, -2.6],
          num: { sound: 1, echoes: 1, paths: 0.7 },
        },
        {
          eye: [14.0, 5.3, -3.6],
          to: [16.2, 7.15, -1.3],
          fov: 48,
          mark: [16.0, 6.55, -1.5],
          num: { open: 1, finLight: 0.3 },
        },
        { mark: [17.4, 7.35, -1.0], num: { open: 1, finLight: 0.3 } },
      ],
    },
  },
  {
    id: 'hall-walls',
    reel: 1,
    eye: [17.5, 3.6, -7.6],
    to: [27.4, 3.9, -2.6],
    fov: 50,
    point: [27.8, 3.5, -4.0],
    tall: { spot: [27.8, 4.3, -12.6] },
    box: WALL,
    num: { house: 0.42, wallLamps: 1, ceilLamps: 0.7, stageLamps: 0.8 },
    inside: {
      box: box([26.5, 0, -4.62], [28, 5.2, -3.45]),
      num: {
        hold: 1,
        bay: 1,
        soak: 1,
        sound: 0,
        spot: 0.6,
        sxx: 24.4,
        syy: 4.6,
        szz: -7.2,
        spotSize: 3.6,
        wallLamps: 0.9,
        house: 0.42,
      },
      parts: [
        { eye: [24.6, 4.2, -7.9], to: [27.2, 2.4, -4.0], fov: 40, mark: [26.84, 2.95, -4.3], tall: { fov: 58 } },
        { mark: [27.36, 3.42, -4.25] },
        { mark: [27.94, 3.0, -4.5] },
      ],
    },
  },
  {
    id: 'hall-seats',
    reel: 1,
    eye: [3.6, 3.0, -6.4],
    to: [9.5, 1.8, 1.5],
    fov: 50,
    tall: { spot: [19, 1.7, -1.6] },
    spot: [11, 2.2, -2],
    point: [9.0, 2.2, 0.2],
    box: ROWS,
    num: { house: 0.62, wallLamps: 0.8, ceilLamps: 0.8, stageLamps: 0.8 },
    inside: {
      num: { hold: 0.6, sound: 0, house: 0.7 },
      parts: [
        { eye: [2.6, 1.9, -3.4], to: [3.6, 1.25, -1.4], fov: 40, mark: [3.35, 1.42, -1.55] },
        { mark: [3.55, 0.98, -1.95] },
        { eye: [4.4, 3.5, -7.4], to: [9.9, 2.0, 1.5], fov: 52, mark: [9.0, 2.2, 0.2] },
      ],
    },
  },
  {
    id: 'hall-floor',
    reel: 1,
    eye: [1.5, 1.6, -5.9],
    to: [2.7, 0.1, -4.5],
    fov: 44,
    spot: [12, 0, -7.6],
    point: [2.9, 0, -5.0],
    tall: { spot: [13, 0, -7.2], point: [2.75, 0, -4.6] },
    num: { house: 0.62, wallLamps: 0.8, ceilLamps: 0.8, stageLamps: 0.8 },
    inside: {
      num: { peel: 1, sound: 0, spot: 0.7, sxx: 2.7, syy: 3.4, szz: -5.9, spotSize: 2.6 },
      parts: [
        {
          eye: [1.35, 1.35, -6.6],
          to: [2.95, 0.22, -5.0],
          fov: 44,
          mark: [2.7, 0.24, -5.2],
          tall: { sy: -0.31, fov: 60 },
        },
        { mark: [2.75, 0.1, -5.6] },
        { mark: [3.1, 0, -5.84], tall: { mark: [2.44, 0, -5.72] } },
      ],
    },
  },
  // ---- the mini theatre
  {
    id: 'theatre-walls',
    reel: 4,
    eye: T(-2.3, 1.2, 1.75),
    to: T(3.2, 4.8, 1.45),
    fov: 52,
    point: T(3.24, 4.2, 1.6),
    tall: { spot: T(3.24, 5, 1.8) },
    box: T_WALL,
    inside: {
      box: box(T(2.35, 4.3, 0), T(3.45, 5.85, 3)),
      num: { layers: 1, hold: 0.9, soak: 1 },
      parts: [
        { eye: T(0.64, 7.5, 2.5), to: T(2.84, 5.12, 1.25), fov: 42, mark: T(2.62, 5.0, 1.55) },
        { mark: T(2.95, 5.4, 2.0), tall: { mark: T(2.95, 5.4, 1.75) } },
        { mark: T(3.26, 5.71, 2.2), tall: { mark: T(3.26, 5.71, 1.95) } },
      ],
    },
  },
  {
    id: 'theatre-ceiling',
    reel: 4,
    eye: T(-2.6, 0.7, 1.75),
    to: T(0.3, 4.6, 2.62),
    fov: 58,
    point: T(0.45, 4.4, 2.8),
    box: T_CEILING,
    inside: {
      num: { lid: 1, hold: 0.8 },
      parts: [
        {
          eye: T(-1.9, 1.5, 1.55),
          to: T(0.1, 3.5, 2.8),
          fov: 52,
          mark: T(0.46, 4.4, 2.66),
          tall: { mark: T(0.2, 4.4, 2.66) },
        },
        { mark: T(0.5, 3.4, 2.82), tall: { mark: T(0.25, 3.3, 2.82) } },
        { mark: T(0.5, 2.5, 2.9), tall: { mark: T(-0.1, 2.7, 2.9) } },
      ],
    },
  },
  {
    id: 'theatre-seats',
    reel: 4,
    eye: T(1.9, 3.0, 1.6),
    to: T(-0.2, 1.5, 0.75),
    fov: 46,
    spot: T(0, 3, 1),
    tall: { spot: T(-0.55, 4, 1.05) },
    box: T_SEATS,
    inside: {
      num: { hold: 0.7 },
      parts: [
        { eye: T(2.34, 4.12, 2.0), to: T(-0.56, 2.12, 0.6), fov: 40, mark: T(-0.5, 1.75, 0.98) },
        { mark: T(-0.5, 2.2, 0.52) },
        { eye: T(2.2, 6.2, 1.75), to: T(-0.6, 2.2, 0.6), fov: 52, mark: T(-0.2, 3.0, 0.22) },
      ],
    },
  },
  {
    id: 'theatre-floor',
    reel: 4,
    eye: T(1.5, 5.95, 0.95),
    to: T(0.75, 5.25, 0.02),
    fov: 46,
    spot: T(-0.4, 5.65, 0),
    point: T(0.6, 5.5, 0),
    tall: { spot: T(-0.15, 4.9, 0), point: T(0.78, 5.36, 0) },
    inside: {
      num: { peel: 1 },
      parts: [
        {
          eye: T(1.9, 6.55, 1.35),
          to: T(0.55, 5.45, 0.2),
          fov: 44,
          mark: T(0.6, 5.5, 0.22),
          tall: { sy: -0.31, fov: 62 },
        },
        { mark: T(0.72, 5.8, 0.1) },
        { mark: T(0.42, 6.03, 0), tall: { mark: [45.68, -0.3, -17.4] } },
      ],
    },
  },
  // ---- the office
  {
    id: 'office-ceiling',
    reel: 2,
    eye: O(6.6, 2.4, 1.6),
    to: O(4.0, 6.0, 3.0),
    fov: 54,
    point: O(4.6, 4.9, 3.1),
    tall: { spot: O(6, 6, 3) },
    box: O_CEILING,
    inside: {
      num: { hang: 1, hold: 0.7 },
      parts: [
        { eye: O(6.0, 3.3, 2.0), to: O(4.9, 5.0, 3.0), fov: 50, mark: O(5.1, 4.7, 2.85) },
        { mark: O(5.9, 5.0, 2.86), tall: { mark: [58.34, 2.56, -23.28] } },
        { mark: O(5.75, 4.5, 3.35), tall: { mark: [57.95, 3.05, -23.5] } },
      ],
    },
  },
  {
    id: 'office-glass',
    reel: 2,
    eye: O(7.6, 2.6, 1.6),
    to: O(3.0, 7.5, 1.55),
    fov: 52,
    point: O(2.8, 7.48, 1.8),
    tall: { spot: O(4.5, 7.48, 1.8) },
    box: O_GLASS,
  },
  {
    id: 'office-panels',
    reel: 2,
    eye: O(7.4, 2.8, 1.6),
    to: O(10.9, 4.4, 1.5),
    fov: 50,
    spot: O(10.9, 7, 1.8),
    point: O(10.9, 4.0, 1.7),
    tall: { spot: O(10.9, 6.6, 2.35) },
    box: O_FELT,
  },
  {
    id: 'office-slats',
    reel: 2,
    eye: O(6.8, 4.2, 1.6),
    to: O(8.4, 7.4, 1.5),
    fov: 50,
    point: O(8.2, 7.44, 1.8),
    tall: { spot: O(8.2, 7.44, 1.35) },
    box: O_SLATS,
    inside: {
      num: { slits: 1, hold: 0.8 },
      parts: [
        { eye: O(6.9, 6.2, 1.6), to: O(8.0, 7.4, 1.72), fov: 44, mark: O(7.86, 7.44, 1.52) },
        { mark: O(8.42, 7.47, 2.05) },
      ],
    },
  },
  // ---- the classroom
  {
    id: 'class-ceiling',
    reel: 3,
    eye: C(8.4, 1.2, 1.7),
    to: C(3.8, 6.4, 2.75),
    fov: 56,
    point: C(3.4, 5.35, 3.27),
    tall: { spot: C(3.6, 5.5, 3.2) },
    box: C_DISCS,
    inside: {
      num: { disc: 1, hold: 0.7 },
      parts: [
        { eye: C(5.6, 3.5, 1.9), to: C(3.4, 5.4, 3.0), fov: 48, mark: C(3.7, 4.75, 2.86) },
        { mark: C(4.13, 4.7, 3.13) },
        {
          eye: C(5.6, 3.5, 1.9),
          to: C(3.4, 5.4, 3.0),
          fov: 48,
          mark: C(4.2, 6.3, 3.68),
          tall: { to: C(3.5, 5.3, 3.75), mark: [71.0, 3.38, -14.2] },
        },
      ],
    },
  },
  {
    id: 'class-walls',
    reel: 3,
    eye: C(3.4, 3.4, 1.65),
    to: C(0.05, 5.0, 1.7),
    fov: 50,
    point: C(0.05, 4.6, 1.9),
    tall: { spot: C(0.05, 8.2, 2) },
    box: C_FELT,
    inside: {
      num: { pull: 1, hold: 0.8 },
      parts: [
        { eye: [73.4, 2.0, -16.9], to: [75.0, 1.65, -14.5], fov: 44, mark: C(0.52, 4.72, 2.2) },
        { mark: C(0.245, 4.27, 2.25) },
        { mark: C(0.02, 4.36, 2.1) },
      ],
    },
  },
  {
    id: 'class-floor',
    reel: 3,
    eye: C(7.4, 5.4, 1.75),
    to: C(5.6, 8.6, 0),
    fov: 50,
    spot: C(7, 9.6, 0),
    point: C(5.6, 8.6, 0),
    tall: { spot: C(3, 9.6, 0) },
    box: C_FLOOR,
    inside: {
      num: { peel: 1, hold: 0.5 },
      parts: [
        { eye: C(6.9, 7.2, 1.3), to: C(5.6, 8.65, 0.15), fov: 44, mark: C(5.7, 8.78, 0.24) },
        { mark: C(5.4, 8.43, 0.1) },
        { mark: C(5.8, 8.2, 0) },
      ],
    },
  },
  {
    id: 'class-slats',
    reel: 3,
    eye: C(5.2, 6.6, 1.55),
    to: C(2.1, 10.5, 1.6),
    fov: 50,
    spot: C(2.1, 10.5, 1.5),
    point: C(1.7, 10.5, 1.7),
    box: C_SLATS,
    inside: {
      num: { slits: 1, hold: 0.8 },
      parts: [
        { eye: C(2.7, 9.3, 1.65), to: C(1.65, 10.5, 1.75), fov: 44, mark: C(1.9, 10.55, 1.45) },
        { mark: C(1.5, 10.58, 2.1) },
      ],
    },
  },
  // ---- the movable wall of the office, after the others
  { id: 'office-divider', reel: 2, walk: true, from: 5.15, to: 6.3, point: O(5.33, 3.7, 1.9) },
]
export interface Scene extends Beat {
  tell: string[]
}
/** the two scenes of every room, in the order in which they are seen */
export const SCENES: Scene[] = [
  {
    id: 'hall-sound',
    reel: 1,
    tell: ['hall-speakers', 'hall-ceiling', 'hall-walls'],
    span: [8.95, 10.45],
    eye: [0, 3.5, 0.2],
    to: [14, 4.7, -10],
    fov: 52,
    tall: { to: [14, 4.9, -12.5], fov: 80 },
  },
  {
    id: 'hall-rows',
    reel: 1,
    tell: ['hall-seats', 'hall-floor'],
    span: [10.45, 11.95],
    eye: [3.4, 4.2, -9.4],
    to: [14, 1.6, -1],
    fov: 52,
    tall: { to: [14, 1.2, -4.5] },
  },
  {
    id: 'office-air',
    reel: 2,
    tell: ['office-ceiling', 'office-glass'],
    eye: O(8.6, 1.0, 1.6),
    to: O(3.6, 7.2, 2.0),
    fov: 60,
  },
  {
    id: 'office-wall',
    reel: 2,
    tell: ['office-panels', 'office-slats'],
    eye: O(4.8, 1.6, 1.6),
    to: O(9.8, 6.6, 1.6),
    fov: 58,
  },
  {
    id: 'class-air',
    reel: 3,
    tell: ['class-ceiling', 'class-walls'],
    eye: C(8.6, 2.0, 1.7),
    to: C(1.8, 6.4, 2.3),
    fov: 58,
  },
  {
    id: 'class-base',
    reel: 3,
    tell: ['class-slats', 'class-floor'],
    eye: C(8.6, 4.2, 1.75),
    to: C(3.6, 10.2, 1.1),
    fov: 58,
  },
  {
    id: 'theatre-shell',
    reel: 4,
    tell: ['theatre-ceiling', 'theatre-walls'],
    eye: T(-2.5, 0.7, 1.75),
    to: T(1.7, 5.2, 2.0),
    fov: 60,
  },
  {
    id: 'theatre-rows',
    reel: 4,
    tell: ['theatre-seats', 'theatre-floor'],
    eye: T(2.3, 6.9, 1.9),
    to: T(-0.4, 2.6, 0.2),
    fov: 58,
  },
]
export const BEATS: Beat[] = [...PARTS, ...SCENES]
// ---- the clock
/** In the finished hall the walk rests while its two scenes are told: at walk time REST it stops for PAUSE steps */
export const REST = 8.6
export const PAUSE = 3.4
/** walk time of a room to film time. The time where the walk rests means the moment before that */
export const filmTime = (t: number, reel: number): number => t + (reel === 1 && t > REST + 1e-6 ? PAUSE : 0)

const LEFT = -0.15
BEATS.forEach((b, i) => {
  b.i = i
  b.tall = b.tall || {}
  if (b.walk) {
    b.first = filmTime(b.from!, b.reel)
    b.last = filmTime(b.to, b.reel)
    return
  }
  const view = (k: any, sy: number) => ({
    wide: [...k.eye, ...k.to, k.fov, k.sx ?? LEFT, k.sy || 0],
    tall: [
      ...((k.tall || {}).eye || k.eye),
      ...((k.tall || {}).to || k.to),
      (k.tall || {}).fov || Math.min(80, k.fov * 1.32),
      0,
      (k.tall || {}).sy ?? sy,
    ],
  })
  b.view = view(b, -0.2)
  b.point = b.point || b.to
  // the camera of each part: its own, or that of the part before
  let k: Part['view'] = null
  for (const p of b.inside ? b.inside.parts : []) {
    if (p.eye && p.to && p.fov) k = view(p, -0.22)
    p.view = k
  }
})
export const beat = (id: string): Beat => BEATS.find((b) => b.id === id)!
/** the camera of a component: part -1 = all of it, 0 and more = a part of what is inside */
export const viewOf = (b: Beat, part: number) => (part < 0 || !b.inside ? b.view : b.inside.parts[part].view)!
/** the note of the walk that is on at a moment, if there is one */
export const noteAt = (reel: number, t: number): Beat | null =>
  BEATS.find((b) => b.walk && b.reel === reel && t >= b.first - 0.1 && t < b.last) || null
/** the scenes of a room */
export const scenesIn = (reel: number): Scene[] => SCENES.filter((c) => c.reel === reel)
/** the scene a component is told in, or the scene itself */
export const sceneOf = (b: Beat): Scene => SCENES.find((c) => c.id === b.id || c.tell.includes(b.id))!
/** the scene that is there at a moment of the scrolled film */
export const sceneAt = (t: number): Scene | null =>
  SCENES.find((c) => c.span && t >= c.span[0] && t < c.span[1]) ?? null
/** the middle of its time */
export const middleOf = ({ span }: Scene): number => (span ? (span[0] + span[1]) / 2 : 0)
