/** the strokes of the logo: three rings and the letter K. Their colours and the order in which they form are in the styles (.loader) */
const GROUPS: { name: string; strokes: [color: string, path: string][] }[] = [
  {
    name: 'ring r1',
    strokes: [
      ['c2', 'M502.7 182.6A282.5 282.5 0 0 1 705.4 618.3'],
      ['c2', 'M594.0 716.5A282.2 282.2 0 0 1 334.2 215.5'],
    ],
  },
  {
    name: 'ring r2',
    strokes: [
      ['c4', 'M751.9 240.2A362.4 362.4 0 0 1 540.7 819.2'],
      ['c3', 'M350.6 807.3A362.0 362.0 0 0 1 569.3 117.3'],
    ],
  },
  {
    name: 'ring r3',
    strokes: [
      ['c3', 'M914.5 484.9A450.5 450.5 0 0 1 244.8 856.9'],
      ['c1', 'M76.0 691.0A449.9 449.9 0 0 1 842.8 220.5'],
    ],
  },
  {
    name: 'kay',
    strokes: [
      ['c5', 'M395.9 230.7V598L600.9 393.2'],
      ['c5', 'M515.5 478.7L643.9 667.7'],
      ['c5', 'M457.4 345.1V451.7L517.1 392'],
      ['c5', 'M507.3 569.4L550 636.2'],
    ],
  },
]

/** The black screen on which the logo forms, once in a visit (features/opening) */
export function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <svg viewBox="0 0 929 929">
        {GROUPS.map(({ name, strokes }) => (
          <g key={name} className={name}>
            {strokes.map(([color, path]) => (
              <path key={path} pathLength="1" className={color} d={path} />
            ))}
          </g>
        ))}
      </svg>
    </div>
  )
}
