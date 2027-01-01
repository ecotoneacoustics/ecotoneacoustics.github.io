import { getCinemas } from '@/services/projects'

/** the cinemas from the Company Profile, with towns and screens */
export async function CinemaList() {
  return (await getCinemas()).map(([name, towns, screens]) => (
    <li key={name}>
      <b>{name}</b>
      <span>{towns}</span>
      <i>{screens ? `${screens} screens` : ''}</i>
    </li>
  ))
}
