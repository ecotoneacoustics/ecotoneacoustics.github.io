const FACES = [
  ['timber', 'Grooved timber'],
  ['holes', 'Perforated timber'],
  ['fabric', 'Fabric'],
  ['woodwool', 'Woodwool'],
  ['felt', 'Felt'],
]

/** Buttons that give the wall panel another face */
export function BenchFaces({ of, face = 'timber' }: { of: string; face?: string }) {
  return (
    <div className="bench-faces" data-for={of} role="group" aria-label="Face of the wall panel">
      {FACES.map(([id, name]) => (
        <button key={id} type="button" data-face={id} aria-pressed={id === face}>
          <i className={`face-${id}`} />
          {name}
        </button>
      ))}
    </div>
  )
}
