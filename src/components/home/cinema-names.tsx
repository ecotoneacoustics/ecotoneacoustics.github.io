import { getCinemas } from '@/services/projects'

export async function CinemaNames() {
  return (await getCinemas()).map(([name]) => <li key={name}>{name}</li>)
}
