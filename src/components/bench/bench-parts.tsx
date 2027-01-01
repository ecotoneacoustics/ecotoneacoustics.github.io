import parts from '@/data/model-parts.json'

interface Part {
  label?: string
  /** the faces of a wall panel take turns in one place */
  group?: string
}

/** the parts that have a name, with their number. The faces of a wall panel share one, because only one of them is seen */
function numbered(all: Part[]) {
  let count = 0
  let shared = 0
  return all.flatMap(({ label, group }, index) => {
    if (!label) return []
    const number = group && shared ? shared : ++count
    if (group) shared = number
    return { index, label, group, number }
  })
}

/** The numbered list of the parts of a model. A click shows the part in the model. src/data/model-parts.json is made from the models by scripts/model-parts.mjs */
export function BenchParts({ model, of, face = 'timber' }: { model: string; of: string; face?: string }) {
  const rows = numbered((parts as Record<string, Part[]>)[model])
  return (
    <ol className="bench-parts" data-for={of}>
      {rows.map(({ index, label, group, number }) => (
        <li key={index} hidden={!!group && group !== face}>
          <button type="button" data-part={index} aria-pressed="false">
            <b>{number}</b>
            {label}
          </button>
        </li>
      ))}
    </ol>
  )
}
