'use client'

import { mountCarpet } from '@/features/home/carpet-section'
import { mountPhotoStrip } from '@/features/home/photo-strip'
import { mountRoomSlices } from '@/features/home/room-slices'
import { mountPageMotion } from '@/features/motion/page-motion'
import { canPlayFilm } from '@/features/opening/first-paint'
import { usePage } from '@/hooks/use-page'

/** The scripts of the landing page. The film is large, so it comes in a file of its own, behind the black screen with the logo */
export function HomeControls() {
  usePage((scope) => {
    mountPageMotion(scope)
    // far below the first screen
    scope.soon(mountPhotoStrip, mountCarpet, mountRoomSlices)
    // on the first page of a visit the script in the head has done this already
    if (canPlayFilm()) document.documentElement.classList.add('film', 'forming')
    scope.end(() => document.documentElement.classList.remove('film', 'forming'))
    scope.after(import('@/features/film/film-page'), ({ mountFilm }) => mountFilm(scope))
  })
  return null
}
