/* The services of the company: what it offers. */

import type { Service } from '@/types/content'
import { readContent } from '@/services/source'

export const getServices = () => readContent('services') as Promise<Service[]>

export async function getService(id: string): Promise<Service | undefined> {
  return (await getServices()).find((s) => s.id === id)
}
/** names by id, for lists and buttons */
export async function getServiceNames(): Promise<Record<string, string>> {
  return Object.fromEntries((await getServices()).map((s) => [s.id, s.name]))
}
/** its place in the list, and the one that comes after it */
export async function getServicePlace(id: string): Promise<{ index: number; total: number; next: Service }> {
  const all = await getServices()
  const index = all.findIndex((s) => s.id === id)
  return { index, total: all.length, next: all[(index + 1) % all.length] }
}
