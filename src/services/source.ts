/* Where the content comes from. Without API_URL it is read from the files in src/data, with it from the same names on a server:
   API_URL/projects, API_URL/products and so on, in the same shape (src/types/content.ts). Pages and components never know the difference. */

import 'server-only'
import { cache } from 'react'
import { env } from '@/config/env'
import { getJson } from '@/services/http'

const FILES = {
  company: () => import('@/data/company.json'),
  services: () => import('@/data/services.json'),
  projects: () => import('@/data/projects.json'),
  products: () => import('@/data/products.json'),
  photos: () => import('@/data/photos.json'),
  landing: () => import('@/data/landing.json'),
}
export type ContentName = keyof typeof FILES

/** reads one part of the content, once for each page that is made */
export const readContent = cache(async (name: ContentName): Promise<unknown> => {
  if (env.apiUrl) return getJson(`${env.apiUrl}/${name}`, { tags: [name] })
  return (await FILES[name]()).default
})
