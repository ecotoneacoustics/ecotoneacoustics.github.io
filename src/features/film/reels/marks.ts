/* Places the menu, links and the back button can jump to, and the chapters for the list at the lower right. */

import { BEATS, filmTime } from '@/engine/film/stories'

const A = (t) => filmTime(t, 1)
/** where on the clock of the scrolled film */
export const marks: Record<string, number> = {
  home: 0,
  auditorium: 0, // the hall begins with the first picture of the page
  hall: 8.55,
  untreated: A(10.55),
  compare: A(11.75),
  passage: A(17.0),
}
// the names these places had in earlier versions, for links from elsewhere
Object.entries({ beyond: 'hall', echo: 'untreated', calm: 'compare', acoustics: 'hall' }).forEach(([was, is]) => {
  marks[was] = marks[is]
})
/** links to a component or a scene: its room opens, and the camera goes there */
export const told: Record<string, string> = {
  ...Object.fromEntries(BEATS.filter((b) => !b.walk).map((b) => [b.id, b.id])),
  speakers: 'hall-speakers',
  paneling: 'hall-walls',
  wood: 'hall-walls',
  ceiling: 'hall-ceiling',
}
/** links to a room, and names it had before. The number of its reel */
export const rooms: Record<string, number> = {
  office: 2,
  classroom: 3,
  theatre: 4,
  'home-theatre': 4,
  'mini-theatre': 4,
  'theatre-parts': 4,
  'office-parts': 2,
  partition: 2,
  'class-parts': 3,
  'last-row': 3,
}
/** the chapters of the scrolled film for the list at the lower right: where each one begins */
export const chapters: [at: number, id: string][] = [
  [0.75, 'auditorium'],
  [7.6, 'hall'],
  [A(8.9), 'untreated'],
  [A(10.9), 'compare'],
  [A(14.6), 'passage'],
]
