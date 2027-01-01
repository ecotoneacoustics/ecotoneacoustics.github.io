import { getServices } from '@/services/services'

/** links to all services on the page */
export async function ServiceIndex() {
  return (await getServices()).map(({ id, name }) => (
    <li key={id}>
      <a href={`#${id}`}>{name}</a>
    </li>
  ))
}
