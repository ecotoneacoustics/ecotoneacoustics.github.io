import { getProjectKinds } from '@/services/projects'

/** one button for each category */
export async function ProjectFilters() {
  return (await getProjectKinds()).map(({ kind, count }) => (
    <button key={kind} type="button" className="chip" data-kind={kind} aria-pressed="false">
      {kind}
      {count > 0 && (
        <>
          {' '}
          <small>{count}</small>
        </>
      )}
    </button>
  ))
}
