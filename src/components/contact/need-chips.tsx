import { getServices } from '@/services/services'

/** one box to tick for each service */
export async function NeedChips() {
  return (await getServices()).map(({ id, name, short }) => (
    <label key={id}>
      <input type="checkbox" name="need" value={name} data-id={id} />
      <span>{short}</span>
    </label>
  ))
}
