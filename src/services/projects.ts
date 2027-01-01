/* The projects of the company, and the list of cinemas it has built. */

import type { Figures, Photo, Portfolio, Project, Service } from '@/types/content'
import { getPhotoBook } from '@/services/photos'
import { getMakers } from '@/services/products'
import { getServices } from '@/services/services'
import { readContent } from '@/services/source'

const getPortfolio = () => readContent('projects') as Promise<Portfolio>

export async function getProjects(): Promise<Project[]> {
  return (await getPortfolio()).projects.filter((p) => !p.hidden)
}
export async function getProject(slug: string): Promise<Project | undefined> {
  return (await getProjects()).find((p) => p.slug === slug)
}
export async function getCinemas() {
  return (await getPortfolio()).cinemas
}
/** the projects on the landing page, in their order */
export async function getLandingProjects(): Promise<Project[]> {
  const projects = await getProjects()
  return (await getPortfolio()).landing.flatMap((slug) => projects.find((p) => p.slug === slug) ?? [])
}

/** its own category and the further ones */
export const kindsOf = (p: Project): string[] => [p.kind, ...(p.also ?? [])]

/** the categories with the number of projects in each of them */
export async function getProjectKinds(): Promise<{ kind: string; count: number }[]> {
  const [{ categories }, projects] = [await getPortfolio(), await getProjects()]
  const kinds = new Set([...categories, ...projects.flatMap(kindsOf)])
  return [...kinds].map((kind) => ({ kind, count: projects.filter((p) => kindsOf(p).includes(kind)).length }))
}
/** the projects before and after one, and two others that are like it */
export async function getNeighbours(p: Project): Promise<{ before: Project; after: Project; like: Project[] }> {
  const all = await getProjects()
  const i = all.findIndex((q) => q.slug === p.slug)
  const before = all.at(i - 1)!
  const after = all[(i + 1) % all.length]
  const shared = (q: Project) => q.services.filter((s) => p.services.includes(s)).length
  const others = all.filter((q) => q !== p)
  const near = others.filter((q) => q.kind === p.kind)
  const rest = others.filter((q) => q.kind !== p.kind).sort((a, b) => shared(b) - shared(a))
  return { before, after, like: [...near, ...rest].filter((q) => q !== before && q !== after).slice(0, 2) }
}
/** two projects in which a service can be seen */
export async function getProjectsOf(service: Service): Promise<Project[]> {
  const all = await getProjects()
  const chosen = (service.seenIn ?? []).flatMap((slug) => all.find((p) => p.slug === slug) ?? [])
  const rest = all.filter((p) => p.services.includes(service.id) && !chosen.includes(p))
  return [...chosen, ...rest].slice(0, 2)
}
/** a photo by its name, with the project it belongs to */
export async function getPhoto(name: string): Promise<{ photo: Photo; project: Project } | undefined> {
  for (const project of await getProjects()) {
    const photo = project.photos.find((q) => q.n === name)
    if (photo) return { photo, project }
  }
}
/** photos for the wall of slats on About Us: each with its project, and the part that always stays in view */
export async function getHeroShots(names: string[]) {
  const { focus } = await getPhotoBook()
  const found = await Promise.all(names.map(getPhoto))
  return names.flatMap((n, i) => {
    const project = found[i]?.project
    const at = (focus[n] ?? '50% 50%').split(' ').map((v) => parseFloat(v) / 100)
    return project ? { n, title: project.title, slug: project.slug, at } : []
  })
}
export async function getFigures(): Promise<Figures> {
  const [cinemas, services, projects, makers] = await Promise.all([
    getCinemas(),
    getServices(),
    getProjects(),
    getMakers(),
  ])
  const towns = new Set(cinemas.flatMap(([, where]) => where.split(',').map((t) => t.trim())).filter(Boolean))
  return {
    screens: cinemas.reduce((sum, [, , screens]) => sum + (screens ?? 0), 0),
    cinemas: cinemas.length,
    towns: towns.size,
    services: services.length,
    projects: projects.length,
    makers: makers.length,
  }
}
