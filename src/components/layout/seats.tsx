import type { CSSProperties } from 'react'

const WIDTH = 1600
const HEIGHT = 590
/** all rows turn round this point above the middle, so everything stands exactly in the middle at every width */
const CENTER = { x: 800, y: -515 }
const ROWS = 7
/** three blocks of seats with two stairs between them, as parts of a row */
const BLOCKS: [number, number][] = [
  [-1, -0.38],
  [-0.335, 0.335],
  [0.38, 1],
]
const SEAT = 25
const GAP = 7

const point = (radius: number, angle: number) =>
  `${(CENTER.x + radius * Math.sin(angle)).toFixed(1)} ${(CENTER.y + radius * Math.cos(angle)).toFixed(1)}`
const arc = (radius: number, from: number, to: number) =>
  `M${point(radius, from)}A${radius} ${radius} 0 0 0 ${point(radius, to)}`

/** one path for each block of a row. Its dashes are the seats */
const SEATS = Array.from({ length: ROWS }, (_, row) => {
  const radius = 806 + row * 46
  const half = 0.8 - 0.012 * row
  return BLOCKS.map(([a, b]) => {
    const length = (b - a) * half * radius
    const count = Math.round((length + GAP) / (SEAT + GAP))
    const step = length / (count - GAP / (SEAT + GAP))
    const dash = [(step * SEAT) / (SEAT + GAP), (step * GAP) / (SEAT + GAP)].map((v) => v.toFixed(2)).join(' ')
    return { row, dash, path: arc(radius, a * half, b * half) }
  })
}).flat()

const Rows = ({ lit }: { lit?: boolean }) => (
  <g className={lit ? 'seats-rows seats-lit' : 'seats-rows'}>
    {SEATS.map(({ row, dash, path }) => (
      <path key={path} style={{ '--r': row } as CSSProperties} strokeDasharray={dash} d={path} />
    ))}
  </g>
)

/** A cinema seen from above, for the top of the footer: the screen, the edge of the stage below it, and the rows */
export function Seats() {
  return (
    <div className="seats" aria-hidden="true">
      <i className="seats-light" />
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="xMidYMin slice">
        <Rows />
        <Rows lit />
        <path className="seats-edge" d={arc(706, -0.5, 0.5)} />
        <path className="seats-screen" d={arc(640, -0.44, 0.44)} />
      </svg>
    </div>
  )
}
